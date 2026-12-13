# CodeLingo Studio

CodeLingo Studio 4.0 is a visual frontend course: 60 guided lessons, 30 practice
challenges, 20 debugging exercises, 16 playground templates, three projects
and three assessments. No accounts; progress stays in the current browser.

## Production build

```sh
npm run build
python3 -m http.server 8080 --directory dist
```

Vercel serves the static build from `dist/`. The tracked HTML under `release/`
is the reviewed standalone 4.0 export, not an editable source checkout. The
build verifies its checksum and serves it byte-for-byte at the existing site
origin. Keeping that origin lets the app migrate recognized 3.0 lesson
completions from browser storage; opening the downloaded HTML is separate.

The 3.0 React source remains in the repository. To run it locally, install its
dependencies and use `npm run dev` (port 8080).
