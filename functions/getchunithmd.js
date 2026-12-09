import { downloadBuild } from "../lib/ci-download.js"

export function onRequest({ request }) {
  return downloadBuild(request, { appName: "chunithmd", namespace: "/chunithmd" })
}
