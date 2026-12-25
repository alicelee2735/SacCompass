# Monthly Visa Bulletin update

About 20 minutes, once a month. You only edit one file: `site/data/visa-bulletin.json`.

**When:** the State Department usually posts next month's bulletin around the middle of the month. You can enter it as soon as it is out. The page keeps showing the current month and switches to the new one by itself on the 1st.

**If you forget:** on the 1st, the page shows a yellow "This may be out of date" message with a link to the official bulletin. Nothing breaks.

## 1. Get the official bulletin

1. Open https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html
2. Open the bulletin for next month, then its PDF. Copy the web address of the PDF.

## 2. Copy last month's block

1. Open `site/data/visa-bulletin.json`. Inside `"bulletins": [ ... ]` there is one block `{ ... }` for each month.
2. Copy the whole last block and paste it after itself. Put a comma between the two blocks.
3. Delete blocks older than the current month, so the file stays short. Always keep the current month.

## 3. Change the top of the new block

| Name | Write |
|---|---|
| `month` | the year and month, for example `"2027-02"` |
| `title` | `"Visa Bulletin for February 2027"` |
| `sourceUrl` | the PDF address |
| `enteredOn` | today, for example `"2027-01-15"` |
| `checkNote` | leave it as it is, if you did check twice |

## 4. Type the dates

The bulletin has four tables. Two go in `finalAction` (the "Final Action Dates" tables) and two go in `datesForFiling` (the "Dates for Filing" tables).

- Write dates backwards: `22JAN21` becomes `"2021-01-22"` (year, month, day).
- `C` stays `"C"` (current). `U` stays `"U"` (unavailable).
- The countries are always in this order: `all`, `china`, `india`, `mexico`, `philippines`.

| In the bulletin | In the file |
|---|---|
| F1, F2A, F2B, F3, F4 | the same |
| 1st, 2nd, 3rd | `EB1`, `EB2`, `EB3` |
| Other Workers | `EB3-OW` |
| 4th | `EB4` |
| Certain Religious Workers | `EB4-RW` |
| 5th Unreserved | `EB5-U` |
| 5th Set Aside: Rural | `EB5-RURAL` |
| 5th Set Aside: High Unemployment | `EB5-HU` |
| 5th Set Aside: Infrastructure | `EB5-INFRA` |

## 5. Which chart does USCIS accept?

1. Open https://www.uscis.gov/visabulletininfo
2. In `uscisFilingChart`, write `"datesForFiling"` or `"finalAction"` for `family` and for `employment`.
3. Set `checkedOn` to today and `confirmedOnUscis` to `true`.
4. If USCIS has not posted it yet, set `checkedOn` to `null` and `confirmedOnUscis` to `false`. The page then asks people to confirm it themselves. Come back in a few days.

**To do now for January 2027:** I could not open the USCIS page, so January is set to `false`. News reports say "Dates for Filing" for both. Please check it and change it to `true`.

## 6. Check twice

1. Read the first table across, row by row, against the PDF. Do this for all four tables.
2. Read them again, this time down each country column.
3. Open the test page and look for "0 failed". It catches missing rows, impossible dates and some typing mistakes. It cannot know the right date, so do not skip steps 1 and 2.
   - In a terminal, in the project folder, run `python3 -m http.server 8000`.
   - Open http://localhost:8000/tools/tests/visa-bulletin-tests.html
4. Open http://localhost:8000/site/visa-bulletin.html, press "See" next month, and compare two or three dates.

## 7. Save and publish

Commit the change and merge it the way you usually do. Then open the live page and check the month in the heading.
