# Homepage design

## Direction

An atmospheric, personal portfolio with the quiet focus of `daroon-app.ir`:
deep plum surfaces, a luminous soft-focus form, large Persian typography, and
few clear actions. The personal site uses the owner's portrait as its focal
image, with an original CSS glow and rings rather than reproducing the app's
artwork or screen layout.

## Visual system

- Background: near-black plum `#13111A` with a subtle violet wash at the top.
- Main copy: warm white `#F5F1FA`; supporting copy: muted lilac `#B8B0C2`.
- Accent: lavender `#B9A1E8`; pale lilac `#F0E7FF` for the main action.
- Portrait: large circular crop with restrained halo rings and soft glow.
- Type: Inter for English, Vazirmatn for Persian; both languages use the same
  hierarchy and work with the page's direction.
- Resume: calm text rows and light separators; skills use a restrained three
  column layout that stacks on smaller screens.
- Applications: the home page gives compact previews. A separate view carries
  Rhythmo's current official artwork, platform labels, features, and direct
  link, plus the Layeh 3D-print quoting MVP marked as in development.
- 3D prints: a separate view is reserved for the owner's sale items. Keep the
  starter state until real product names, images, and links are supplied; never
  invent a catalog entry or price.

## Interaction and accessibility

- Keep the language toggle, section navigation, email, and social links easy to
  reach by keyboard and touch.
- Keep bilingual content factual and consistent; do not add invented claims.
- Respect `prefers-reduced-motion` for the portrait glow and scroll reveals.
- Keep readable contrast and a visible focus ring on every interactive control.

## Responsive layout

The hero stays centered at every width. Reduce the portrait and name size on
small screens so the introduction and primary action remain visible together.
Resume rows wrap naturally; skill items stack vertically on narrow viewports.
