# Homepage

Personal portfolio — [mhdolatabadi.ir](https://mhdolatabadi.ir), in English and Persian.

The page uses a calm, dark violet palette, a softly glowing portrait, confident
type, and a compact resume layout. It keeps the existing factual education,
work, student-project, skills, and contact content. The Applications view
features Rhythmo. The 3D Prints view combines a simple STL price estimate module
with a starter showcase for items offered for sale; the module uses the Layeh
pricing and slicer API.
The home page links to separate Applications and 3D Prints views using hash
routes, so direct navigation works on static hosting too.

## Run

```bash
npm install
npm start        # http://localhost:3000
npm run dev      # port 3001
npm run build
```

## Structure

```text
src/
  Homepage.jsx   bilingual content, layout, and styles
  App.js         renders <Homepage />
  index.js       React entry
  index.css      global reset and page background
public/          portrait, organization/project images, and Rhythmo artwork
```

Content lives in `src/Homepage.jsx`. The `DICT.en` and `DICT.fa` entries keep
the two languages together; the language control also updates page direction
for RTL. `IMG` maps images from `public/`, and `SOCIALS` plus `EMAIL` define
contact links.

The hero's glow is CSS only. Motion respects `prefers-reduced-motion` and the
resume reveals as visitors scroll.
