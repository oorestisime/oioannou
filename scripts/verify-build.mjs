import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const dist = path.join(root, "dist")
const contentDirectory = path.join(root, "src/content/blog")
const baseUrl = process.argv.find((argument) => argument.startsWith("http"))

function fail(message) {
  throw new Error(message)
}

function parseFrontmatter(file) {
  const source = fs.readFileSync(file, "utf8")
  const match = source.match(/^---\n([\s\S]*?)\n---/)
  if (!match) fail(`Missing frontmatter: ${file}`)

  const get = (key) => match[1].match(new RegExp(`^${key}:\\s*["']?([^\\n"']+)["']?\\s*$`, "m"))?.[1]
  const tagsLine = match[1].match(/^tags:\s*(\[.*\])\s*$/m)?.[1]
  const tags = tagsLine ? JSON.parse(tagsLine.replaceAll("'", '"')) : []

  return {
    path: get("path"),
    title: get("title"),
    tags,
  }
}

function outputFile(urlPath) {
  const pathname = decodeURIComponent(new URL(urlPath, "https://oioannou.com").pathname)
  if (pathname === "/") return path.join(dist, "index.html")

  const direct = path.join(dist, pathname.replace(/^\//, ""))
  if (path.extname(direct)) return direct
  return path.join(direct, "index.html")
}

function assertOutput(urlPath, context = urlPath) {
  if (!fs.existsSync(outputFile(urlPath))) {
    fail(`Missing output for ${context}: ${urlPath}`)
  }
}

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name)
    return entry.isDirectory() ? walk(fullPath) : [fullPath]
  })
}

if (!fs.existsSync(dist)) fail("Run the Astro build before verifying output")

const posts = fs
  .readdirSync(contentDirectory)
  .filter((file) => file.endsWith(".md"))
  .map((file) => parseFrontmatter(path.join(contentDirectory, file)))

if (posts.length < 26) fail(`Expected at least 26 articles, found ${posts.length}`)

const articlePaths = posts.map((post) => `/blog/${post.path.replace(/^\/+|\/+$/g, "")}/`)
const uniqueArticlePaths = new Set(articlePaths.map((url) => new URL(url, "https://oioannou.com").pathname))
if (uniqueArticlePaths.size !== posts.length) fail("Article path collision detected")

const tagPaths = new Set(
  posts.flatMap((post) => post.tags.map((tag) => `/tags/${encodeURIComponent(tag.toLowerCase())}/`))
)
if (tagPaths.size < 50) fail(`Expected at least 50 effective tag paths, found ${tagPaths.size}`)

const greekPaths = fs.readdirSync(path.join(root, "src/content/el"))
  .filter((file) => file.endsWith(".md"))
  .map((file) => {
    const original = parseFrontmatter(path.join(contentDirectory, file))
    return `/el/${original.path.replace(/^\/+|\/+$/g, "")}/`
  })
const expectedPages = ["/", "/blog/", "/projects/", "/work-with-me/", ...articlePaths, ...greekPaths, ...tagPaths]
for (const page of expectedPages) assertOutput(page)

const blogIndex = fs.readFileSync(outputFile("/blog/"), "utf8")
const cards = blogIndex.match(/<article\b[\s\S]*?<\/article>/g) ?? []
if (cards.length !== posts.length) fail("Expected one card per English article")
for (const el of greekPaths) {
  const en = el.replace(/^\/el\//, "/blog/")
  const card = cards.find((html) => html.includes(`href="${en}"`))
  if (!card?.includes(`href="${el}"`)) fail(`Missing translation on ${en} card`)
  for (const [lang, page, other] of [["en", en, el], ["el", el, en]]) {
    const html = fs.readFileSync(outputFile(page), "utf8")
    if (!html.includes(`<html lang="${lang}"`)) fail(`Wrong language: ${page}`)
    if (!html.includes(`<a href="${other}"`)) fail(`Missing language link: ${page} -> ${other}`)
    if (!html.includes(`rel="canonical" href="https://oioannou.com${page}"`)) fail(`Wrong canonical: ${page}`)
    for (const [language, target] of Object.entries({ en, el })) {
      if (!html.includes(`rel="alternate" hreflang="${language}" href="https://oioannou.com${target}"`)) {
        fail(`Missing ${language} alternate: ${page}`)
      }
    }
  }
}

const netlify = fs.readFileSync(path.join(root, "netlify.toml"), "utf8")
const redirects = [...netlify.matchAll(/\[\[redirects\]\]\s+from = "([^"]+)"\s+to = "([^"]+)"\s+status = (\d+)/g)].map(
  ([, from, to, status]) => ({ from, to, status: Number(status) })
)
const redirectsBySource = new Map(
  redirects.map((redirect) => [redirect.from.replace(/\/$/, ""), redirect])
)

const htmlFiles = walk(dist).filter((file) => file.endsWith(".html"))
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8")
  const relative = path.relative(dist, file)

  if (!/<title>[^<]+<\/title>/.test(html)) fail(`Missing title: ${relative}`)
  if (!/<meta name="description" content="[^"]+">/.test(html)) fail(`Missing description: ${relative}`)
  if (!/<link rel="canonical" href="https:\/\/oioannou\.com\/[^"]*">/.test(html)) {
    fail(`Missing canonical URL: ${relative}`)
  }
  if (!/<meta property="og:image" content="https:\/\/oioannou\.com\/[^"]+">/.test(html)) {
    fail(`Missing OpenGraph image: ${relative}`)
  }

  const executableScripts = [...html.matchAll(/<script([^>]*)>/g)].filter(([, attributes]) => {
    if (attributes.includes('type="application/ld+json"')) return false
    return !attributes.includes('src="https://assets.onedollarstats.com/stonks.js"')
  })
  if (executableScripts.length > 0) fail(`Unexpected client JavaScript: ${relative}`)

  for (const [, attribute, target] of html.matchAll(/\b(href|src)="([^"]+)"/g)) {
    if (
      target.startsWith("http://") ||
      target.startsWith("https://") ||
      target.startsWith("mailto:") ||
      target.startsWith("#") ||
      target.startsWith("data:")
    ) {
      continue
    }

    const pathname = new URL(target, "https://oioannou.com").pathname
    if (attribute === "href" && pathname === new URL(`/${relative}`, "https://oioannou.com").pathname) continue
    if (redirectsBySource.has(pathname.replace(/\/$/, ""))) continue
    assertOutput(pathname, `${relative} -> ${target}`)
  }
}

const sitemapFile = path.join(dist, "sitemap.xml")
assertOutput("/sitemap.xml")
const sitemap = fs.readFileSync(sitemapFile, "utf8")
for (const page of expectedPages) {
  const canonical = new URL(page, "https://oioannou.com").href.replaceAll("&", "&amp;")
  if (!sitemap.includes(`<loc>${canonical}</loc>`)) fail(`Sitemap missing ${page}`)
}

assertOutput("/rss.xml")
const feed = fs.readFileSync(path.join(dist, "rss.xml"), "utf8")
const feedLinks = [...feed.matchAll(/<item>[\s\S]*?<link>([^<]+)<\/link>/g)].map(([, link]) => link)
if (feedLinks.length !== posts.length) fail(`RSS feed has ${feedLinks.length} items, expected ${posts.length}`)
for (const page of articlePaths) {
  if (!feedLinks.includes(new URL(page, "https://oioannou.com").href)) fail(`RSS feed missing ${page}`)
}

if (redirects.length !== 48) fail(`Expected 48 redirects, found ${redirects.length}`)
const redirectSources = new Set(redirects.map(({ from }) => from.replace(/\/$/, "")))
if (redirectSources.size !== redirects.length) fail("Duplicate redirect source detected")

for (const redirect of redirects) {
  if (redirect.status !== 301) fail(`Redirect is not permanent: ${redirect.from}`)
  assertOutput(redirect.to, `redirect ${redirect.from}`)
  if (redirectSources.has(redirect.to.replace(/\/$/, ""))) {
    fail(`Redirect chain detected: ${redirect.from} -> ${redirect.to}`)
  }
}

if (baseUrl) {
  for (const redirect of redirects) {
    const response = await fetch(new URL(redirect.from, baseUrl), {
      method: "HEAD",
      redirect: "manual",
    })
    if (response.status !== redirect.status) {
      fail(`Live redirect returned ${response.status}: ${redirect.from}`)
    }
    if (response.headers.get("location") !== redirect.to) {
      fail(
        `Live redirect target mismatch: ${redirect.from} -> ${response.headers.get("location")}`
      )
    }
  }
}

console.log(
  `Verified ${expectedPages.length} canonical pages, ${htmlFiles.length} HTML files, ${redirects.length} redirects${baseUrl ? " via Netlify" : ""}, internal links, metadata, sitemap, RSS feed, assets, and zero client JavaScript.`
)
