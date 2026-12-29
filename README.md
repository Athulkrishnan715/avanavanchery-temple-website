# Avanavanchery Sri Indilayappan Temple website

A traditional Kerala temple website built with React, JavaScript, CSS, React Router and Lucide icons. It has no backend, database, API or login.

## Install and run

Needs Node.js 20.19 or newer.

```bash
npm install
npm run dev      # development site, usually http://localhost:5173
npm run build    # production files in dist/
npm run preview  # check the production build locally
```

## Before you publish

The temple’s name, location, history, deities and main festivals come from its Wikipedia article, and the pooja rates from the temple’s list. Still sample content: phone number, email, opening hours, daily schedule, announcements, customs, administration and event dates. Replace them in `src/data/`:

| File | Holds |
| --- | --- |
| `templeData.js` | Name, contact details, hours, history, customs, announcements |
| `deitiesData.js` | Deities |
| `poojaData.js` | Pooja rate list, featured poojas, booking notes |
| `festivalsData.js` | Annual festivals and dated events |
| `galleryData.js` | Gallery photographs and captions |
| `navigationData.js` | Menu and home page links |
| `creditsData.js` | Photo sources and licences, kept as a record and not shown on the site |
| `uiText.js` | Page headings, buttons and labels |

Events hide themselves once their date has passed, so add new dates each year.

## Languages

The button in the header switches between English and Malayalam, and the browser remembers the choice. Text is stored as pairs, so edit both together:

```js
{ en: 'Temple pond', ml: 'ക്ഷേത്രക്കുളം' }
```

Plain text without a pair appears unchanged in both languages.

## Photographs

Images are in `src/assets/images` and are used by file name, without `.jpg`. Those starting with `gallery-` or `festival-`, and `deity-indilayappan` and `deity-lord-shiva`, were supplied by the temple. The rest come from Wikimedia Commons and show real temples, so replace them with your own where you can. The licences of the Commons photographs require visible credit, and the site no longer shows any: replace them, or show the list in `creditsData.js`, before publishing.

## Hosting

Upload `dist/` to any static host. Set the host to serve `index.html` for unknown paths, so that links such as `/about` open directly. A `_redirects` file for Netlify is included.

## Structure

```
src/
  components/   navigation, footer, cards, lamps, lightbox
  pages/        one file per page
  data/         all content
  assets/       photographs and fonts
  styles/       base, components, pages
  App.jsx       routes
  main.jsx      entry point
```

The Kurale and Manjari fonts are included under the SIL Open Font License.
