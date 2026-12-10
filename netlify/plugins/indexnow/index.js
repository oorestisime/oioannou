import fs from "node:fs/promises"
import path from "node:path"

// Tells Bing, Yandex and other IndexNow engines about the site's URLs after
// each production deploy. Deploy previews and branch deploys skip it, and a
// failure only logs a warning: it must never fail a deploy.
const HOST = "oioannou.com"
const KEY = "b1ccf77f29574634e4fb98173f078294"

export const onSuccess = async ({ constants }) => {
  if (process.env.CONTEXT !== "production") {
    console.log(`IndexNow: skipping ${process.env.CONTEXT ?? "local"} build`)
    return
  }

  try {
    const sitemap = await fs.readFile(path.join(constants.PUBLISH_DIR, "sitemap.xml"), "utf8")
    const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) =>
      url.replaceAll("&amp;", "&")
    )

    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: HOST,
        key: KEY,
        keyLocation: `https://${HOST}/${KEY}.txt`,
        urlList,
      }),
      signal: AbortSignal.timeout(15_000),
    })

    if (response.ok) {
      console.log(`IndexNow: submitted ${urlList.length} URLs (${response.status})`)
    } else {
      console.warn(`IndexNow: submission returned ${response.status} ${await response.text()}`)
    }
  } catch (error) {
    console.warn(`IndexNow: submission failed: ${error.message}`)
  }
}
