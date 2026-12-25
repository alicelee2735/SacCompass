# Progress on finishing SacCompass

A new session can start here. Branch: `finish-saccompass`. **Nothing is pushed, merged or deployed.**

## Done

- Git check: the folder matched GitHub (`main` at 914853d) before work started.
- **Phase 1, listings.** All 21 published providers rechecked. Phone numbers added. 27 new listings added. See `REVIEW.md`.

- **Phase 2, usability.** Call, directions and website buttons first on each provider page. Call link on every result. Search is always visible on phones and understands everyday words and small typos (edit the words in `site/js/search-words.js`). All seven counties are listed, with an honest note where there is no legal office. When nothing matches, the page offers a looser search. Print button and print layout. The phone menu is gone: the three main links are always visible.
- **Phase 3, Visa Bulletin.** January 2027 is entered and matched against the official PDF (30 rows, 0 differences, on top of two earlier readings). The page shows an "out of date" message by itself when the month is over. Steps for each month: `MONTHLY-UPDATE.md`.
- **Phase 4, necessary pages.** New: `privacy.html`, `terms.html`, `accessibility.html`, `for-providers.html`, linked in every footer. Questions for an attorney are in `LEGAL-REVIEW.md`.

What the site stores and contacts, from reading the code:

| What | Where |
|---|---|
| Language choice (`sacLanguage`) | browser localStorage, stays |
| Last directory search (`sacDirectoryQuery`) | browser sessionStorage, gone when the tab closes |
| Visitor IP address and page addresses | Vercel, our web host |
| Map images | tile.openstreetmap.org, only in Map view |
| Directions | google.com/maps, only when tapped |
| Reports | an email the visitor sends to cli@immimap.org |
- **Phase 5, Spanish and Chinese.** All 440 texts exist in English, Spanish ("usted") and Simplified Chinese. Review lists: `tools/translations/es-review.csv` and `zh-Hans-review.csv` (with two empty columns for the reviewer).
- **Phase 6, get ready to be found.** Every page has its own title, description and share picture. Provider pages set their own title and description. `launch/DOMAIN.md` compares the web addresses. The search engine switch is ready but **not turned on**.

### When to turn on search engines

Turn them on after these three are settled: the listings in `REVIEW.md`, the legal pages, and the web address. Then run `node tools/go-public.js https://YOUR-ADDRESS`. It shows the changes first and only makes them with `--write`. It removes `noindex`, restores the sitemap line in `robots.txt`, and lists every page and published provider in the sitemap.

- **Phase 7, tests and launch kit.** Everything in `launch/` is a draft. Nothing was sent or posted.

### What was tested (December 25, 2026, in Chrome, with all 48 listings switched on)

- All 11 page views in the three languages: every inside link opens, no JavaScript errors, no problems found by the axe accessibility checker (which includes contrast).
- Keyboard: Tab reaches every link and button, and each one shows a focus ring. The calendar button in the date box lost its ring; that is fixed.
- 200% zoom, 360 px and 320 px wide: nothing runs off the side.
- Slow connection (about 400 kbit/s, files not compressed): first text after 3 to 4 seconds. If the data does not load, the page says so. Without JavaScript, the directory asks for it in three languages.
- All five test pages in `tools/tests/` pass. `page-tests.html` is new: it opens every page in three languages, checks links, and uses the search, filters, map, and date check.

### What was not tested

- Real phones, Safari, Firefox and real screen readers.
- The street map picture. The test computer cannot reach OpenStreetMap. The pins do show.
- Links to other websites were read one by one during research, but some sites block automatic checks. Click the State Bar, DOJ and travel.state.gov links once yourself.

### After her review (December 24, 2026)

- She approved all 27 new listings. 47 are switched on.
- World Relief: Pashto, Dari, Russian and Ukrainian are back, found on another page of its site. El Dorado Adult Education: "free" confirmed on its class page.
- Latino Leadership Council shows its website but no phone. Its site has none, and two other pages give two different numbers. The test now asks for a phone or a website.
- Mendoza Immigration is hidden, her decision: no California license found. To bring it back, change `"reviewed"` to `true`.
- Still open: licenses for Wilner and Yasrebi (`REVIEW.md`, part 3).

## Next

- Alessandra reviews. Then publish only when she says so.

## Decisions

- New listings stay hidden until Alessandra approves them.
- Rows she deleted from her review sheet were not brought back.
- Unknown languages, cost and phone are `null`. The page then says it is not listed.
- Legal aid offices that do not mention immigration (LSNC Woodland and Auburn) are listed as community help.
- Map pins for new listings, and six corrected pins, come from the open Overture Maps address file (December 2026). Providers with no public street address have no pin.
- More community listings than the 15 asked for (25), so that every county has something and she can leave some unticked.

- "Lawyer" in the search box shows all legal help (lawyers and DOJ-recognized organizations). Each row still says which one it is.
- "Get directions" opens Google Maps, only when someone taps it. Phones know this link. Nothing is sent before the tap.
- The label "Nonprofit organization" became "Nonprofit or public agency", because adult schools are public.
- `visa-bulletin.json` can hold more than one month. The page shows December until December 31 and switches to January on January 1 by itself. A button shows the next month early.
- The USCIS page about which chart to use could not be opened. January says so, based on news reports.
- Search words used to reach the web host in the page address (`?q=asylum`). They now sit after a `#`, which browsers never send. Filters you click, such as `?service=Asylum`, still reach the host, and the privacy page says so.
- The "Unreviewed" paragraph on About was removed, because hidden listings are not shown.
- Until a native speaker approves a language, its pages show one small line in the footer that says so. To remove it, change `false` to `true` in `TRANSLATIONS_CHECKED` in `site/js/config.js`.
- Provider descriptions stay in English in all languages, and the page says so. County names are translated in Spanish ("Condado de Yolo"); in Chinese only Sacramento County is, as she asked.
- When someone shares a provider link in a chat, the preview shows the general SacCompass text, because chat apps do not run JavaScript. The tab title and Google are fine. Fixing this needs one HTML file per provider, which felt like too much for now.

## What needs Alessandra

- Say yes before anything is published. The branch is on GitHub for a preview only.
- Check lawyer licenses on the State Bar site (list in `REVIEW.md`, part 3).
- Open https://www.uscis.gov/visabulletininfo and confirm the January 2027 chart (step 5 in `MONTHLY-UPDATE.md`).
- Show `LEGAL-REVIEW.md` to an attorney. Change the effective date on Privacy and Terms (key `legal.effective` in `i18n.js`) to the day you publish.
- Find a native Spanish speaker and a native Chinese speaker to read the two review lists.
- Decide on the web address (`launch/DOMAIN.md`).
- **Send a test message to cli@immimap.org.** It stops working if the immimap.org domain lapses.
- Open the site on your own phone, and look at the map there.
