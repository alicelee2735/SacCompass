// Shared header and footer markup keeps every page consistent.
// The words come from i18n.js (keys starting with "site."), in the reader's language.
const SITE_TEXT = SacI18n.group("site");

// Each language is named in its own script (endonyms). The links add ?hl= (not "lang",
// which the directory uses for its language filter); i18n.js reads it and remembers the choice.
const SITE_LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "zh-Hans", name: "简体中文" }
];

(function () {
  const header = document.getElementById("site-header");
  const pageName = window.location.pathname.split("/").pop() || "index.html";

  function current(page) {
    return pageName === page ? ' aria-current="page"' : "";
  }

  // Link to the same page in another language, keeping other query values (such as a provider id
  // or directory filters). English also gets ?hl=en, so it replaces a saved Spanish or Chinese choice.
  // The full path is used (not just the file name) so the 404 page, which has <base href="/">,
  // links back to the same missing address instead of a different one.
  function languageHref(code) {
    const params = new URLSearchParams(window.location.search);
    params.set("hl", code);
    return window.location.pathname + "?" + params.toString().replace(/\+/g, "%20") + window.location.hash;
  }

  // Internal link in the reader's language (adds ?hl=es or ?hl=zh-Hans when needed).
  const link = SacI18n.href;
  const activeLanguage = SacI18n.lang;
  const languageLinks = SITE_LANGUAGES.map(function (language) {
    const isCurrent = language.code === activeLanguage ? ' aria-current="true"' : "";
    return '<li><a href="' + languageHref(language.code) + '" lang="' + language.code +
      '" hreflang="' + language.code + '"' + isCurrent + ">" + language.name + "</a></li>";
  }).join("");

  header.innerHTML = `
    <div class="site-header">
      <div class="container header-inner">
        <a class="wordmark" href="${link("index.html")}"${current("index.html")}>${SITE_TEXT.wordmark}</a>
        <nav class="language-switch" aria-label="${SITE_TEXT.languageNavigation}">
          <ul>${languageLinks}</ul>
        </nav>
        <nav class="site-nav" id="primary-navigation" aria-label="${SITE_TEXT.mainNavigation}">
          <ul>
            <li><a href="${link("directory.html")}"${current("directory.html")}>${SITE_TEXT.findHelp}</a></li>
            <li><a href="${link("visa-bulletin.html")}"${current("visa-bulletin.html")}>${SITE_TEXT.visaBulletin}</a></li>
            <li><a href="${link("about.html")}"${current("about.html")}>${SITE_TEXT.about}</a></li>
          </ul>
        </nav>
      </div>
    </div>
  `;

  // Spanish and Chinese pages say when their translation has not been checked yet.
  const needsCheck = activeLanguage !== "en" && SAC_CONFIG.TRANSLATIONS_CHECKED[activeLanguage] !== true;
  const translationNote = needsCheck
    ? '<p class="footer-disclaimer muted">' + SITE_TEXT.translationNote.replace("{email}",
      '<a href="mailto:' + SAC_CONFIG.CONTACT_EMAIL + '">' + SAC_CONFIG.CONTACT_EMAIL + "</a>") + "</p>"
    : "";

  const footer = document.getElementById("site-footer");
  footer.innerHTML = `
    <div class="site-footer">
      <div class="container footer-inner">
        <p class="footer-disclaimer">${SITE_TEXT.disclaimer}</p>
        ${translationNote}
        <nav aria-label="${SITE_TEXT.footerNavigation}">
          <ul class="footer-links">
            <li><a href="${link("index.html")}">${SITE_TEXT.home}</a></li>
            <li><a href="${link("directory.html")}">${SITE_TEXT.findHelp}</a></li>
            <li><a href="${link("visa-bulletin.html")}">${SITE_TEXT.visaBulletin}</a></li>
            <li><a href="${link("about.html")}">${SITE_TEXT.about}</a></li>
            <li><a href="${link("for-providers.html")}">${SITE_TEXT.forProviders}</a></li>
            <li><a href="${link("privacy.html")}">${SITE_TEXT.privacy}</a></li>
            <li><a href="${link("terms.html")}">${SITE_TEXT.terms}</a></li>
            <li><a href="${link("accessibility.html")}">${SITE_TEXT.accessibility}</a></li>
          </ul>
        </nav>
      </div>
    </div>
  `;

  // Contact links in the page text use the address from config.js, so it only has to change in one place.
  document.querySelectorAll("a.contact-email").forEach(function (contactLink) {
    contactLink.href = "mailto:" + SAC_CONFIG.CONTACT_EMAIL;
    contactLink.textContent = SAC_CONFIG.CONTACT_EMAIL;
  });

  // The directory changes its URL as filters change, so build the language link when it is clicked.
  header.querySelectorAll(".language-switch a").forEach(function (languageLink) {
    languageLink.addEventListener("click", function () {
      languageLink.href = languageHref(languageLink.getAttribute("hreflang"));
    });
  });

  const skipLink = document.querySelector(".skip-link");
  if (skipLink) {
    skipLink.textContent = SITE_TEXT.skipTo;
  }
})();
