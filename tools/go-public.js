// Turns on search engines. DO NOT RUN until the listings, legal pages and web address are settled.
//
//   node tools/go-public.js https://saccompass.org          shows what would change, changes nothing
//   node tools/go-public.js https://saccompass.org --write  makes the change
//
// What it does:
//   1. vercel.json       removes the "X-Robots-Tag: noindex" header
//   2. site/robots.txt   adds the Sitemap line
//   3. site/sitemap.xml  lists every page and every published provider, in three languages
//   4. site/*.html       points the share picture at the web address you gave
// Afterwards, look at the changes with "git diff" before you commit.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const address = (process.argv[2] || "").replace(/\/+$/, "");
const write = process.argv.includes("--write");

if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/.test(address)) {
  console.log("Give the web address, for example: node tools/go-public.js https://saccompass.org");
  process.exit(1);
}

function save(file, text) {
  const full = path.join(root, file);
  const before = fs.readFileSync(full, "utf8");
  if (before === text) {
    console.log("no change     " + file);
    return;
  }
  console.log((write ? "changed       " : "would change  ") + file);
  if (write) {
    fs.writeFileSync(full, text);
  }
}

// 1. The noindex header.
const vercel = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
vercel.headers.forEach(function (rule) {
  rule.headers = rule.headers.filter(function (header) {
    return header.key !== "X-Robots-Tag";
  });
});
save("vercel.json", JSON.stringify(vercel, null, 2) + "\n");

// 2. robots.txt
save("site/robots.txt", "User-agent: *\nAllow: /\n\nSitemap: " + address + "/sitemap.xml\n");

// 3. sitemap.xml: English address, with links to the Spanish and Chinese versions.
const pages = ["", "directory.html", "visa-bulletin.html", "about.html", "for-providers.html",
  "privacy.html", "terms.html", "accessibility.html"];
const providers = JSON.parse(fs.readFileSync(path.join(root, "site/data/providers.json"), "utf8")).providers
  .filter(function (provider) { return provider.reviewed === true; })
  .map(function (provider) { return "provider.html?id=" + encodeURIComponent(provider.id); });
const urls = pages.concat(providers).map(function (page) {
  const inLanguage = function (code) {
    return address + "/" + page + (page.includes("?") ? "&amp;" : "?") + "hl=" + code;
  };
  return "  <url>\n    <loc>" + address + "/" + page + "</loc>\n" +
    '    <xhtml:link rel="alternate" hreflang="en" href="' + address + "/" + page + '"/>\n' +
    '    <xhtml:link rel="alternate" hreflang="es" href="' + inLanguage("es") + '"/>\n' +
    '    <xhtml:link rel="alternate" hreflang="zh-Hans" href="' + inLanguage("zh-Hans") + '"/>\n  </url>\n';
}).join("");
save("site/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  urls + "</urlset>\n");

// 4. The share picture needs a full web address in every page.
fs.readdirSync(path.join(root, "site")).filter(function (name) {
  return name.endsWith(".html");
}).forEach(function (name) {
  const text = fs.readFileSync(path.join(root, "site", name), "utf8");
  save("site/" + name, text.replace(/https:\/\/[^"/]+\/og-image\.png/g, address + "/og-image.png"));
});

console.log(write
  ? "Done. Check the changes with: git diff"
  : "Nothing was changed. Add --write to make these changes.");
