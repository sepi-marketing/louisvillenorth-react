# louisvillenorthcampground.com — site audit & migration notes

Crawled 2026-12-03. The live WordPress site, crawled in full, is the source of every heading, paragraph, image and
URL in this rebuild.

## 1. Platform found

| | |
|---|---|
| CMS | WordPress **6.6.2** (outdated; `readme.html` is publicly readable and shows the version) |
| Theme | Hello Elementor + child theme |
| Page builder | Elementor + Elementor Pro, Essential Addons for Elementor |
| Plugins seen in page source | Rank Math SEO, WPForms Lite (contact form + reCAPTCHA), Complianz GDPR (cookie banner), One Click Accessibility, Astra Sites (a starter-template importer that is no longer needed) |
| CDN / proxy | Cloudflare (e-mail addresses obfuscated with Cloudflare's script) |
| Analytics | Google tag `GT-5NGCHJX` |
| Booking | BookMySites — `https://lnc.bookmysites.com/reservations/checkout-availability` |
| Security spot-check | `/wp-json/wp/v2/users` is protected (401). `/?author=1` returns a **500 server error**. |

## 2. Inventory

**Pages (7, all kept at the same URL):** `/`, `/activities/`, `/amenities/`, `/gallery/`, `/campground-map/`,
`/local-attractions/`, `/contact-us/`. There are no blog posts.

**Media:** the WordPress media library holds 65 items. With the size variants and Elementor crops that the pages
use, 120 files (26.4 MB) were downloaded. Every one is archived unchanged in `_migration/originals/`, in the same
folder layout as `wp-content/`. Web-optimized WebP copies are in `public/media/`. The site has **no video**.

**Content check:** `npm run verify:content` checks 133 items from the original pages against the new pages: every
H1–H6 at its original level, every paragraph, list item, button label, form label and image, and the site-wide
header and footer. Result: **133 / 133 present**. Wording changes the owner has approved are listed in the
script's `APPROVED_EDITS` list, so it checks for the new wording instead of the old.

## 3. Broken or wrong on the live site (handled in the rebuild — owner to confirm)

1. **The home page's three "stay" photos are broken.** The RV sites, Cabins and Tent Sites images point to
   `camp-on-the-kentucky-amenities-pic.jpg`, `-pri.jpg` and `-location.jpg`, which return HTTP 404. They were left
   over from another website ("Camp on the Kentucky"). The rebuild uses photos from this site's own library
   instead: `Gallery-3.jpeg` (RV sites), `DSC_1118-scaled-1.jpg` (cabins) and `Gallery-8.jpeg` (tent sites).
   *Please send real tent-site and cabin photos if you have them.*
2. **Every Local Attractions card links to an unrelated website.** All 12 point to Lexington-area businesses copied
   from the same template: irishacresgallery.com, kybourbontrail.com, wildsidewinery.com, airdriestud.com,
   coolmore.com, lanesend.com, pinoakstud.com, threechimneys.com, winstarfarm.com, keeneland.com, kyhorsepark.com
   and jouetthouse.org. For example, "Churchill Downs" links to an art gallery.
   **Fixed (approved 2026-12-03):** each card now links to the attraction's own official site, opening in a new tab.
   Every link was checked to load:

   | Card | Links to |
   |---|---|
   | CHURCHILL DOWNS, INC. | churchilldowns.com |
   | DERBY DINNER PLAYHOUSE | derbydinner.com |
   | BIG 4 BRIDGE | ourwaterfront.org/feature/big-four-bridge/ (Waterfront Park, which runs the bridge) |
   | FALLS OF THE OHIO | in.gov — Falls of the Ohio State Park |
   | FALLS OF THE OHIO INTERPRETIVE CENTER | fallsoftheohio.org (Falls of the Ohio Foundation) |
   | KENTUCKY DERBY MUSEUM | derbymuseum.org |
   | LOUISVILLE ZOO | louisvillezoo.org |
   | LOUISVILLE MEGA CAVERN | louisvillemegacavern.com |
   | HUBER ORCHARD AND WINERY | huberwinery.com |
   | MUHAMMAD ALI CENTER | alicenter.org |
   | KFC YUM CENTER | kfcyumcenter.com |
   | THE FOREST DISCOVERY CENTER | *not linked*: no working official website was found; it may have closed. *Please confirm whether it is still open, or replace it.* |
3. **The footer newsletter said "information from Our Camp on the Kentucky!"**, which is the other site's name.
   **Fixed (approved 2026-12-03):** it now reads "…information from Louisville North Campground!"
4. **The footer has Facebook and Twitter icons with no links.** They are left out of the rebuild until the real
   profile URLs are provided.
5. **"Click here for Cancellation Policy"** on the home page is plain text: there is no link and no policy page. The
   text is kept. *Send the policy and a page will be added.*
6. **Unused leftovers from the other site in the media library:** 13 Lexington horse-farm and attraction photos,
   five "seasonal events" photos, and two Lottie animations (`weather.json`, `working-hours.json`). They are
   archived in `_migration/originals/` but not shown anywhere.
7. **Facts that disagree with each other:**
   - The GPS line says "Use 540 Marriott Drive", but the address everywhere else is "900 Marriott Drive".
   - The home page says "Max pull thru: 70 feet", but the Amenities page says "Max Length 69′".
8. **Five pages have no H1.** Amenities, Gallery, Local Attractions and Contact open with an H2, and Campground Map
   has no heading at the top at all. The rebuild keeps the original heading levels exactly. *For SEO, consider
   letting each page's title become an H1.*
9. **`uoflsports.com`**, named on the Activities page, has a broken security certificate. It is kept as plain text
   and not linked. The other web addresses in the Activities lists are now clickable links.
10. **The copyright line says © 2024.** It is kept as is.
11. **The Activities meta description** contains a hidden zero-width character ("reservation​or call"). It is cleaned
    in the new page's `<meta>`; the page text is unchanged.

## 4. Additions in the rebuild (no original content removed)

- The **General Information** sheet on the Campground Map page exists only as an image. It now also has a text
  version, transcribed from that image, behind a "Read the General Information as text" button. This helps
  screen readers and search engines.
- The site map, the area map and the information sheet open full-screen in a zoom viewer.
- Amenities and Activities show decorative icons and figures (50 amp, 69′, 30 channels; "4 mi" distance tags) taken
  from the existing text.
- The contact map loads only when the visitor clicks it, so Google gets no data until then. Because the site loads
  no tracking by default, the cookie banner (Complianz) is no longer needed.
- Built-in accessibility tools replace the One Click Accessibility plugin: text size, grayscale, contrast modes,
  link underline and readable font.

## 5. Typos — fixed (approved 2026-12-03)

| Where | Live text | Now |
|---|---|---|
| Home H1 | "Welcome to **Welcome to** Louisville North Campground…" | "Welcome to Louisville North Campground RV, Tent, and Cabin Camping" |
| Home H2 | "Rv sites" | "RV Sites" |
| Activities H2 | "Dinning" | "Dining" |
| Activities | "King fish", "Sams", "Krogers", "Meijer’s" | "Kingfish", "Sam’s Club", "Kroger", "Meijer" |
| Amenities (and its meta description) | "Propane, Gas and Diesel for Sell on Site" | "for Sale on Site" |
| Campground Map (two routes) | "about 20 feet pass that light" | "past that light" |
| Footer H2 | "LOUSVILLE NORTH CAMPGROUND" | "LOUISVILLE NORTH CAMPGROUND" |

Heading levels are unchanged. The content check knows each correction (`APPROVED_EDITS` in
`scripts/verify-content.mjs`) and requires the corrected wording on the new pages.

## 6. Open items

- [ ] Contact and newsletter form endpoint (`VITE_CONTACT_FORM_ENDPOINT`, optional `VITE_NEWSLETTER_ENDPOINT`). Until
      it is set, both forms open the visitor's email app, addressed to louisvillenorthcamp@gmail.com.
- [ ] `VITE_GTAG_ID=GT-5NGCHJX` for the production build only.
- [x] Template leftovers (§3.2, §3.3) and typos (§5) — fixed 2026-12-03.
- [ ] Owner decisions still open in §3: Forest Discovery Center, stay photos, social links, cancellation policy,
      540 vs 900 Marriott Drive, 69′ vs 70 ft.
- [ ] Point the domain at the new host when approved.
