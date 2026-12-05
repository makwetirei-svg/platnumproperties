# Platinum Properties Limited — website

Rental homes for people moving to Kalumbila, North-Western Province, Zambia.

Plain HTML, CSS and JavaScript — no build step.

- `index.html` — page content
- `styles.css` — colours and layout
- `script.js` — areas, rental listings, search/filters, animations and the contact form

## Editing listings and areas

Open `script.js` and edit the `areas` and `properties` lists at the top.

## Contact form

Enquiries are emailed via [Web3Forms](https://web3forms.com). The access key is set in
`WEB3FORMS_ACCESS_KEY` in `script.js`.

## Deploying

Hosted on Vercel. Every push to the `main` branch deploys automatically.
Vercel settings: Framework Preset **Other**, no build command, output directory = root.
