# Web address: stay on saccompass.vercel.app, or buy a domain?

**My advice: buy one before you hand out flyers or email anyone.** A printed address cannot be changed later. `saccompass.org` fits a free community site best.

| | Stay on saccompass.vercel.app | Buy a domain |
|---|---|---|
| Price | Free | Usually about $11 to $25 a year for a .org. The registry charges sellers $11.00, so no fair price is much lower. |
| Trust | "vercel.app" means nothing to most people | Short, easy to say on the phone, looks like yours |
| Search engines | Works, but you start again if you move later | You keep what you build |
| Email | Not possible at vercel.app | You can have `hello@` your own domain, with a separate mail service |
| Risk | None if you forget it | If you forget to renew, the site and email stop, and someone else can buy the name |

Prices change, so check them on the day. Source for the $11.00: https://domainnamewire.com/2026/03/12/org-prices-to-increase-on-june-1/

I did not check whether `saccompass.org` is free to buy.

## Steps

1. Go to https://vercel.com/domains, sign in, and search for `saccompass.org`. Buying it at Vercel is the easiest way: it sets up the connection and renews by itself. Source: https://vercel.com/docs/domains/working-with-domains
2. Turn on automatic renewal. Confirm the email you get from the seller, or the domain can be paused.
3. In Vercel, open the SacCompass project, then **Settings > Domains**, and add the domain.
4. In the same place, make `saccompass.vercel.app` redirect to the new domain, so old links still work.
5. In the project folder, run the command below. It shows what would change. Add `--write` to do it.

   ```sh
   node tools/go-public.js https://saccompass.org
   ```

   **This command also turns search engines on.** Run it only when the listings, legal pages and web address are settled.
6. Change the QR code on the flyer. `launch/README.md` says how.
7. Check the live site: open the home page, one provider, and `/sitemap.xml`.

## The contact email

`cli@immimap.org` appears on the site. **It stops working if the immimap.org domain lapses.**

- Send a test message to it now, from another address, and check that it arrives.
- Look up when immimap.org renews, and turn on automatic renewal.
- To use another address, change `CONTACT_EMAIL` in `site/js/config.js`. Every page follows it. Also replace it in the HTML of the privacy, terms, accessibility and provider pages, for people without JavaScript.

I searched the whole project. Nothing else depends on immimap.org.
