// Writes one review list (CSV) for each translation in site/js/i18n.js: Spanish and Simplified Chinese.
// Run from the repository root:  node tools/translations/export-review-csv.js [output folder]
// Default output: tools/translations/es-review.csv and tools/translations/zh-Hans-review.csv.
// Open them in Excel, Numbers or Google Sheets. The reviewer writes in the last two columns.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const source = fs.readFileSync(path.join(__dirname, "../../site/js/i18n.js"), "utf8");
// Run i18n.js without a browser: only the dictionary is needed.
const sandbox = { window: {}, URLSearchParams: URLSearchParams, Intl: Intl, console: console };
vm.runInNewContext(source, sandbox);
const strings = sandbox.window.SacI18n.STRINGS;

// Where each group of keys appears on the site.
const PAGES = {
  site: "all pages (header and footer)",
  meta: "browser tab title / search result text",
  service: "home, directory, provider",
  serviceDescription: "home",
  helpType: "home, directory, provider, map (kind of help tag)",
  communityService: "home, directory, provider (community help)",
  communityServiceDescription: "home (community help)",
  cost: "directory, provider",
  type: "directory, provider, map",
  county: "directory, provider",
  credential: "directory, provider, map",
  language: "directory, provider (language names)",
  review: "home, directory, provider",
  ui: "home, directory, provider",
  home: "home (index.html)",
  directory: "directory.html",
  map: "directory.html (map view)",
  provider: "provider.html",
  visaBulletin: "visa-bulletin.html",
  about: "about.html",
  notFound: "404.html",
  legal: "privacy.html, terms.html",
  privacyPage: "privacy.html",
  termsPage: "terms.html",
  accessibilityPage: "accessibility.html",
  providersPage: "for-providers.html"
};

function cell(value) {
  const text = value === undefined || value === null ? "" : String(value);
  return /[",\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
}

const LANGUAGES = [
  { code: "es", column: "spanish" },
  { code: "zh-Hans", column: "chinese" }
];
const folder = process.argv[2] || __dirname;

LANGUAGES.forEach(function (language) {
  const rows = [["key", "page", "english", language.column, "notes", "ok? (yes or no)", "better wording"]];
  Object.keys(strings).forEach(function (key) {
    const prefix = key.split(".")[0];
    let page = PAGES[prefix] || "";
    if (key.indexOf("meta.") === 0) {
      page = key.split(".")[1] + " page: " + PAGES.meta;
    }
    // Most notes explain a Chinese word choice, so the Spanish list only keeps the ones about HTML and use.
    const note = strings[key].note || "";
    const shownNote = language.code === "zh-Hans" || !/[\u3400-\u9fff]|Chinese|in English/.test(note) ? note : "";
    rows.push([key, page, strings[key].en, strings[key][language.code], shownNote, "", ""]);
  });

  const output = path.join(folder, language.code + "-review.csv");
  // The byte order mark helps Excel open accents and Chinese text correctly.
  fs.writeFileSync(output, "\ufeff" + rows.map(function (row) { return row.map(cell).join(","); }).join("\r\n") + "\r\n");
  console.log("Wrote " + (rows.length - 1) + " strings to " + output);
});
