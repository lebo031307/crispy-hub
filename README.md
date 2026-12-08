# Crispy Hub Website

**Module:** WEDE5020 Web Development (The Independent Institute of Education)
**Student name:** Mphahlele Lebogang Cynthia.
**Live site:** https://lebo031307.github.io/crispy-hub/

Crispy Hub is a **fictional** South African fried chicken restaurant, created for a student web development project. It is not connected to any real company.

## Project overview
A responsive, multi-page website built with HTML, CSS and JavaScript. Visitors can browse the menu, see promotions, find branches on an interactive map, send a message and ask for a price estimate.

## Website goals and objectives
- Present the menu and promotions clearly on phones, tablets and desktops.
- Help customers find a branch (interactive map, 13 branches in 9 provinces).
- Let customers contact the business and enquire about products.
- Be easy to find on search engines (SEO).

## Key features
- Responsive layout (breakpoints at 1024px and 768px) with a mobile menu button
- Menu search and sort by price (JavaScript)
- Lightbox photo gallery (Lightbox2)
- "Today's deal" loaded with `fetch` from `data/products.json`
- Interactive Leaflet map with branch markers and popups
- Contact form: validation, then builds an email the visitor can send
- Enquiry form: validation, then a price and availability estimate (reads `data/products.json`)
- SEO: titles, meta descriptions, headings, alt text, canonical links, `robots.txt`, `sitemap.xml`

## Pages
`index.html` (home), `menu.html`, `promotions.html`, `location.html`, `contactus.html`, `enquiries.html`

## Project structure
```
WEDE5020/
  index.html, menu.html, promotions.html,
  location.html, contactus.html, enquiries.html
  css/style.css
  js/script.js
  data/products.json
  images/
  docs/screenshots/   (desktop, tablet and mobile screenshots)
  robots.txt
  sitemap.xml
  README.md
```

## Timeline and milestones
- Part 1: proposal, content research, HTML structure and GitHub set-up
- Part 2: CSS styling and responsive design
- Part 3: JavaScript, SEO, forms and deployment
- December 2026: full clean-up based on feedback and testing

## Screenshots
Add screenshots (desktop, tablet and mobile) here, taken with the browser developer tools (F12, then the device toolbar):

| Page | Desktop | Tablet | Mobile |
|---|---|---|---|
| Home | <img src="docs/screenshots/home-desktop.png" width="260"> | <img src="docs/screenshots/home-tablet.png" width="180"> | <img src="docs/screenshots/home-mobile.png" width="120"> |
| Menu | <img src="docs/screenshots/menu-desktop.png" width="260"> | <img src="docs/screenshots/menu-tablet.png" width="180"> | <img src="docs/screenshots/menu-mobile.png" width="120"> |
| Location | <img src="docs/screenshots/location-desktop.png" width="260"> | <img src="docs/screenshots/location-tablet.png" width="180"> | <img src="docs/screenshots/location-mobile.png" width="120"> |

## Changelog
### [2.0.0] - 2026-12-06 (clean-up)
- **JavaScript:** fixed the script path (pages linked to `myjavascripts.js` but the file was `myjavascript.js`), so search, forms and validation now run. Rewrote the script into clear sections.
- **Folders:** renamed `css_assets` to `css` and `js_assets` to `js`; removed the duplicate stylesheet in `js_assets/css_assets`.
- **Content:** removed all copied KFC text, product names and the KFC storefront photo. Menu items renamed (for example "Spicy Crunch Burger Box"). Added a note that Crispy Hub is fictional. Removed the "hundreds of stores" claim.
- **HTML:** fixed the "Crispy Gub" title typo and the unclosed `<div>` on the contact page. Same header, navigation and footer on every page, with `aria-current` and a skip link. Added canonical and Open Graph tags.
- **CSS:** one clean stylesheet with variables. Removed aqua boxes, the green and yellow background colours, emojis and duplicated rules. Added the missing hero styles.
- **Menu:** one set of menu cards with search and sort. Removed the duplicate dynamic list. "Add to Cart" buttons (which did nothing) became "Enquire" links that pre-select the product.
- **Lightbox:** removed the custom lightbox that clashed with Lightbox2.
- **Forms:** contact form now builds an email; enquiry form now returns a price and availability estimate using `fetch`. Added South African phone validation, error messages and labels linked to inputs. Removed the ID number field (not needed, and a privacy risk).
- **Promotions:** price on the page now matches the price in the lightbox caption.
- **Images:** renamed misspelt files and compressed images from about 16 MB to about 1.2 MB. Removed `Thumbs.db`.
- **Icons:** removed Font Awesome (not needed).
- **SEO:** updated `sitemap.xml`; Port Elizabeth now shown as Gqeberha (Port Elizabeth).
- *Docs:* added screenshots (home, menu and location at desktop, tablet and mobile widths) in docs/screenshots.

### [1.2.0] - 2026-06-20 (Part 3)
- Added Lightbox2 gallery, Leaflet map, form validation, `robots.txt` and `sitemap.xml`, and meta tags.

### [1.1.0] - 2026-06-19 (Part 2 feedback)
- Added menu search, jQuery, responsive fixes and the first README.

### [1.0.0] - 2026-05-15 (Part 1)
- Built the core pages, stylesheet and navigation. Set up the GitHub repository.

## References
Agafonkin, V. (2023) *Leaflet: an open-source JavaScript library for interactive maps* (Version 1.9.4). Available at: https://leafletjs.com/ (Accessed: 6 December 2026).

Dhakar, L. (2018) *Lightbox2* (Version 2.11.4). Available at: https://lokeshdhakar.com/projects/lightbox2/ (Accessed: 6 December 2026).

Google (2026) *Poppins* [web font]. Available at: https://fonts.google.com/specimen/Poppins (Accessed: 6 December 2026).

OpenStreetMap contributors (2026) *OpenStreetMap* [map data and tiles]. Available at: https://www.openstreetmap.org/copyright (Accessed: 6 December 2026).

OpenJS Foundation (2023) *jQuery* (Version 3.7.1). Available at: https://jquery.com/ (Accessed: 6 December 2026).

The Independent Institute of Education (2026) *WEDE5020 Web Development study guide*. Johannesburg: IIE.

W3Schools (2026) *HTML, CSS and JavaScript tutorials*. Available at: https://www.w3schools.com/ (Accessed: 6 December 2026).

### Image credits
Food photos are from Pexels (https://www.pexels.com), used under the Pexels License (https://www.pexels.com/license/). Photographers: Alankrit Saini, Ali Dashti, Alleksana, Caleboquendo, Chicken Mackay, Cristian Arteaga, Enesfilm, Eric Moura, Gonzalo Ruiz, Mahmut Zeytin, Merkhat Amangeldinov, Mounir Salah, Nick Mayer and Peter Xie. The Crispy Hub logo was designed by me in Canva. This is a non-commercial student project.
