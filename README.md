# Cineverse — Cinema, reimagined
A React portfolio redesign inspired by the original Astana IT University team cinema website. Separate from the original internship deliverable.

## Run locally
Install Node.js 22, then run `npm install`, `npm run dev` and open the local URL printed by Vite. `npm test` runs booking logic tests. `npm run build` produces `dist/`.

## Features
Responsive cinematic homepage, featured movie carousel, searchable local catalogue with genre/language/rating filters, show selection, standard/premium seats, snack cart, demo checkout, QR booking references and browser-local booking history. No API keys needed. Prices, availability and ratings are illustrative. QR encodes only a booking reference; it is not valid for admission. No real payments, backend, live inventory, TMDB API or authentication. Availability is not shared between devices. Trailers are not included.

## GitHub Pages
Create a separate repository (e.g. cineverse), upload this source with its folder structure preserved, set Settings > Pages > Source to GitHub Actions, and run the included workflow. The relative Vite base supports repository subpaths. Keep the original movie-theater repository unchanged.

## Credits
Original collaborative project: https://github.com/belyaikin/movie-theater — Dmitriy Belyaikin, Danial Myrzatayev and Archin Munjal. Poster/theatre images reused from supplied archive for review; confirm rights before publishing or substitute licensed artwork. This redesign uses React, Vite, CSS and qrcode. The original internship project used HTML, CSS, JavaScript, Bootstrap and jQuery. Do not describe the redesign as work completed during the internship.
