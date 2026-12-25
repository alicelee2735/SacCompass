# Launch kit

Nothing here is published on the site, sent or posted.

- `PLAN.md`: the 30-day plan and 20 organizations to contact.
- `EMAILS.md`: emails for providers, librarians and reporters.
- `SOCIAL-POSTS.md`: eight posts.
- `DOMAIN.md`: keep the free web address, or buy one.
- `flyer/flyer.pdf`: three pages to print: English, Spanish, Chinese. Each page has two flyers. Print at 100% on letter paper and cut along the dashed line.

## If the web address changes

The flyer needs new QR codes. Do not print many before the address is settled.

1. Make three QR codes as SVG files, for `https://NEW-ADDRESS/?hl=en`, `?hl=es` and `?hl=zh-Hans`. Use a QR maker that puts your address directly in the code, not its own short link. You can also ask Claude.
2. Save them over `qr-en.svg`, `qr-es.svg` and `qr-zh.svg` in `flyer/`.
3. In `flyer/flyer.html`, replace `saccompass.vercel.app` everywhere.
4. Open `flyer.html` in Chrome and print it to PDF, with margins set to None.
5. Scan all three codes with your phone.

Then replace `saccompass.vercel.app` in the emails and posts.
