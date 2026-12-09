import assert from "node:assert/strict"
import test from "node:test"
import { onRequest as getMaimaid } from "../functions/getmaimaid.js"
import { onRequest as getChunithmd } from "../functions/getchunithmd.js"

const androidRoot = "https://assets.rhythmeta.org/android/ci/builds/100-1/"
const ipa = "https://assets.rhythmeta.org/ios/ci/builds/200-1/maimaid.ipa"
const androidManifest = {
  schemaVersion: 1,
  branch: "main",
  packageName: "org.rhythmeta.maimaid",
  artifacts: ["arm64-v8a", "armeabi-v7a", "x86_64", "x86"].map((abi) => ({ abi, url: `${androidRoot}maimaid-${abi}.apk` })),
}
const iosManifest = { schemaVersion: 1, branch: "main", artifact: { url: ipa } }

function request({ query = "", headers, method, app = "maimaid" } = {}) {
  const handler = app === "chunithmd" ? getChunithmd : getMaimaid
  return handler({ request: new Request(`https://rhythmeta.org/get${app}${query}`, { headers, method }) })
}

test("redirects directly to the requested or detected build", async (t) => {
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(options.cache, "no-store")
    assert.equal(options.redirect, "manual")
    if (url === "https://assets.rhythmeta.org/android/ci/main/latest.json") return Response.json(androidManifest)
    if (url === "https://assets.rhythmeta.org/ios/ci/main/latest.json") return Response.json(iosManifest)
    throw new Error(`Unexpected upstream URL ${url}`)
  })

  const cases = [
    [{ headers: { "User-Agent": "Linux; Android 10; K" } }, "arm64-v8a"],
    [{ headers: { "User-Agent": "Linux; Android 12; K; armv7l" } }, "armeabi-v7a"],
    [{ headers: { "User-Agent": "Linux; Android 13; x86_64" } }, "x86_64"],
    [{ headers: { "User-Agent": "Linux; Android 13; i686" } }, "x86"],
    [{ headers: { "Sec-CH-UA-Platform": '"Android"', "Sec-CH-UA-Arch": '"x86"', "Sec-CH-UA-Bitness": '"64"', "User-Agent": "Android; aarch64" } }, "x86_64"],
    [{ headers: { "Sec-CH-UA-Platform": '"Android"', "Sec-CH-UA-Arch": '"arm"', "Sec-CH-UA-Bitness": '"32"' } }, "armeabi-v7a"],
    [{ headers: { "User-Agent": "X11; Linux x86_64" } }, "arm64-v8a"],
    [{ headers: { "User-Agent": "Windows NT 10.0; Win64; x64" } }, "arm64-v8a"],
    [{}, "arm64-v8a"],
    [{ headers: { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X)" } }, "ios"],
    [{ headers: { "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)" } }, "ios"],
    [{ headers: { "Sec-CH-UA-Platform": '"macOS"' } }, "ios"],
    [{ query: "?platform=ios", headers: { "User-Agent": "Android" } }, "ios"],
    [{ query: "?platform=android&abi=x86_64", headers: { "User-Agent": "iPhone" } }, "x86_64"],
    [{ query: "?platform=android", headers: { "User-Agent": "Android; x86" }, method: "HEAD" }, "arm64-v8a"],
  ]

  for (const [options, target] of cases) {
    const response = await request(options)
    assert.equal(response.status, 302, JSON.stringify(options))
    assert.equal(response.headers.get("Location"), target === "ios" ? ipa : `${androidRoot}maimaid-${target}.apk`)
    assert.equal(response.headers.get("Cache-Control"), "no-store")
    assert.equal(response.body, null)
  }
})

test("invalid parameters and unsupported methods do not fetch a manifest", async (t) => {
  const upstream = t.mock.method(globalThis, "fetch")
  for (const query of ["?platform=other", "?abi=x86", "?platform=android&abi=riscv64", "?platform=ios&abi=x86", "?platform=ios&platform=android"]) {
    const response = await request({ query })
    assert.equal(response.status, 400)
    assert.match(response.headers.get("Content-Type"), /^text\/plain/)
  }
  assert.equal((await request({ method: "POST" })).status, 405)
  assert.equal(upstream.mock.callCount(), 0)
})

test("upstream errors and invalid locations return a plain 503", async (t) => {
  t.mock.method(console, "warn", () => {})
  const responses = [
    new Response(null, { status: 404 }),
    Response.redirect("https://example.org/manifest.json"),
    new Response("invalid JSON"),
    Response.json({ ...iosManifest, artifact: { url: ipa.replace("assets.rhythmeta.org", "example.org") } }),
    Response.json({ ...iosManifest, artifact: { url: ipa.replace("/builds/200-1", "/main") } }),
  ]
  t.mock.method(globalThis, "fetch", async () => {
    if (responses.length) return responses.shift()
    throw new Error("Network unavailable")
  })
  for (let index = 0; index < 6; index++) {
    const response = await request({ query: "?platform=ios" })
    assert.equal(response.status, 503)
    assert.equal(response.headers.get("Location"), null)
    assert.match(response.headers.get("Content-Type"), /^text\/plain/)
  }
})

test("the same redirect URL follows the next manifest without redeploying", async (t) => {
  let manifest = iosManifest
  t.mock.method(globalThis, "fetch", async () => Response.json(manifest))
  assert.equal((await request({ query: "?platform=ios" })).headers.get("Location"), ipa)
  const nextIpa = ipa.replace("/200-1/", "/201-1/")
  manifest = { ...iosManifest, artifact: { url: nextIpa } }
  assert.equal((await request({ query: "?platform=ios" })).headers.get("Location"), nextIpa)
})

test("chunithmd uses its own manifests and install packages", async (t) => {
  const chunithmdApk = "https://assets.rhythmeta.org/android/chunithmd/ci/builds/300-1/chunithmd-x86_64.apk"
  const chunithmdIpa = "https://assets.rhythmeta.org/ios/chunithmd/ci/builds/400-1/chunithmd.ipa"
  let iosBuild = { ...iosManifest, artifact: { url: chunithmdIpa } }
  t.mock.method(globalThis, "fetch", async (url) => {
    if (url === "https://assets.rhythmeta.org/android/chunithmd/ci/main/latest.json") {
      return Response.json({
        ...androidManifest,
        packageName: "org.rhythmeta.chunithmd",
        artifacts: [{ abi: "x86_64", url: chunithmdApk }],
      })
    }
    if (url === "https://assets.rhythmeta.org/ios/chunithmd/ci/main/latest.json") return Response.json(iosBuild)
    throw new Error(`Unexpected upstream URL ${url}`)
  })

  const android = await request({ app: "chunithmd", headers: { "User-Agent": "Android; x86_64" } })
  assert.equal(android.status, 302)
  assert.equal(android.headers.get("Location"), chunithmdApk)

  const appleDevice = { app: "chunithmd", headers: { "User-Agent": "Macintosh" } }
  const ios = await request(appleDevice)
  assert.equal(ios.status, 302)
  assert.equal(ios.body, null)
  assert.equal(ios.headers.get("Location"), chunithmdIpa)

  iosBuild = iosManifest
  const mismatched = await request(appleDevice)
  assert.equal(mismatched.status, 503)
  assert.equal(mismatched.headers.get("Location"), null)
})
