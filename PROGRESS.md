# Progress on finishing SacCompass

A new session can start here. Branch: `finish-saccompass`. **Nothing is pushed, merged or deployed.**

## Done

- Git check: the folder matched GitHub (`main` at 914853d) before work started.
- **Phase 1, listings.** All 21 published providers rechecked. Phone numbers added. 27 new listings added as hidden (`reviewed: false`). See `REVIEW.md`.

- **Phase 2, usability.** Call, directions and website buttons first on each provider page. Call link on every result. Search is always visible on phones and understands everyday words and small typos (edit the words in `site/js/search-words.js`). All seven counties are listed, with an honest note where there is no legal office. When nothing matches, the page offers a looser search. Print button and print layout. The phone menu is gone: the three main links are always visible.
- **Phase 3, Visa Bulletin.** January 2027 is entered and matched against the official PDF (30 rows, 0 differences, on top of two earlier readings). The page shows an "out of date" message by itself when the month is over. Steps for each month: `MONTHLY-UPDATE.md`.

## Next

- Phase 4, privacy, terms, accessibility and provider pages.

## Decisions

- New listings stay hidden until Alessandra ticks them in `REVIEW.md`.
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

## What needs Alessandra

- Tick `REVIEW.md`.
- Check lawyer licenses on the State Bar site (list in `REVIEW.md`, part 3).
- Open https://www.uscis.gov/visabulletininfo and confirm the January 2027 chart (step 5 in `MONTHLY-UPDATE.md`).
