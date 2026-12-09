const assetsOrigin = "https://assets.rhythmeta.org"
const androidDefault = "arm64-v8a"
const androidAbis = new Set([androidDefault, "armeabi-v7a", "x86_64", "x86"])
const hintedAbis = new Map([
  ["arm:64", "arm64-v8a"],
  ["arm:32", "armeabi-v7a"],
  ["x86:64", "x86_64"],
  ["x86:32", "x86"],
])

function clientHint(headers, name) {
  return headers.get(name)?.match(/^"([a-zA-Z0-9]+)"$/)?.[1].toLowerCase()
}

function androidAbi(headers, userAgent) {
  const arch = clientHint(headers, "Sec-CH-UA-Arch")
  const bitness = clientHint(headers, "Sec-CH-UA-Bitness")
  const hintedAbi = hintedAbis.get(`${arch}:${bitness}`)
  if (hintedAbi) return hintedAbi

  if (/\b(?:arm64|aarch64)\b/i.test(userAgent)) return "arm64-v8a"
  if (/\b(?:armeabi-v7a|armv7l)\b/i.test(userAgent)) return "armeabi-v7a"
  if (/\b(?:x86[_-]64|amd64)\b/i.test(userAgent)) return "x86_64"
  if (/\b(?:x86|i[3-6]86)\b/i.test(userAgent)) return "x86"
  return androidDefault
}

function selectArtifact(request) {
  const params = new URL(request.url).searchParams
  const platforms = params.getAll("platform")
  const abis = params.getAll("abi")
  if (platforms.length > 1 || abis.length > 1) return null

  const [platform] = platforms
  const [abi] = abis
  if (platform === "android" && (abi === undefined || androidAbis.has(abi))) {
    return { platform, abi: abi ?? androidDefault }
  }
  if (platform === "ios" && abi === undefined) return { platform }
  if (platform !== undefined || abi !== undefined) return null

  const userAgent = request.headers.get("User-Agent") ?? ""
  const platformHint = clientHint(request.headers, "Sec-CH-UA-Platform")
  if (platformHint === "android" || /\bAndroid\b/i.test(userAgent)) {
    return { platform: "android", abi: androidAbi(request.headers, userAgent) }
  }
  if (["ios", "ipados", "macos"].includes(platformHint) || /\b(?:iPhone|iPad|iPod|Macintosh)\b/i.test(userAgent)) {
    return { platform: "ios" }
  }
  return { platform: "android", abi: androidDefault }
}

function getLocation(manifest, { platform, abi }, base, appName) {
  if (manifest?.schemaVersion !== 1 || manifest.branch !== "main") return null

  const isAndroid = platform === "android"
  if (isAndroid && (manifest.packageName !== `org.rhythmeta.${appName}` || !Array.isArray(manifest.artifacts))) return null
  const artifact = isAndroid ? manifest.artifacts.find((item) => item?.abi === abi) : manifest.artifact
  const filename = isAndroid ? `${appName}-${abi}.apk` : `${appName}.ipa`
  const target = artifact?.url
  if (typeof target !== "string") return null

  const buildPrefix = `${base}/builds/`
  if (!target.startsWith(buildPrefix)) return null
  const [build, file, ...remaining] = target.slice(buildPrefix.length).split("/")
  if (!/^\d+-\d+$/.test(build) || file !== filename || remaining.length > 0) return null
  return target
}

function errorResponse(request, status, message, headers = {}) {
  return new Response(request.method === "HEAD" ? null : message, {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", ...headers },
  })
}

export async function downloadBuild(request, { appName, namespace = "" }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return errorResponse(request, 405, "Method not allowed.", { Allow: "GET, HEAD" })
  }

  const selection = selectArtifact(request)
  if (!selection) return errorResponse(request, 400, "Invalid platform or ABI.")
  const base = `${assetsOrigin}/${selection.platform}${namespace}/ci`

  try {
    const response = await fetch(`${base}/main/latest.json`, {
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(4000),
    })
    if (response.ok) {
      const location = getLocation(await response.json(), selection, base, appName)
      if (location) {
        return new Response(null, { status: 302, headers: { Location: location, "Cache-Control": "no-store" } })
      }
    }
  } catch (error) {
    console.warn(`Unable to resolve the latest ${appName} ${selection.platform} download`, error)
  }

  return errorResponse(request, 503, "Latest build temporarily unavailable. Try again shortly.", { "Retry-After": "30" })
}
