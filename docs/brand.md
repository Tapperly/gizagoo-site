# Gizagoo brand (v1)

Gizagoo should feel like a **games brand**: bouncy, gooey, a bit of a gizmo. Every shape is round, every
shadow is hard and grape-coloured like a sticker, and things squash and stretch when you touch them.

## Marks

| File | Use |
|---|---|
| `public/brand/gizagoo-lockup.svg` | Primary: icon + wordmark, on cream/light backgrounds |
| `public/brand/gizagoo-lockup-cream.svg` | Same, on grape/dark backgrounds |
| `public/brand/gizagoo-wordmark.svg` / `-cream.svg` | Wordmark only |
| `public/brand/gizagoo-icon.svg` | "Goo", the mascot/icon |
| `public/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Browser icons |
| `public/og.png` | 1200×630 social share image |

- **Wordmark**: lowercase `gizagoo` set in Fredoka Bold and outlined to paths, so it never depends on a loaded font. The two
  `o`s are googly eyes looking up and right, and the tittle of the `i` is a tangerine goo drop.
- **Icon ("Goo")**: a tangerine goo blob with a drip, googly eyes and a small smile, with a grape outline and a hard offset shadow.
  On the site it bobs (squash and stretch) and blinks. Both animations stop under `prefers-reduced-motion`.
- Leave clear space around the marks of at least the height of the `o`. Don't recolour the eyes, and don't add gradients or
  blurred shadows.

## Palette

| Token | Hex | Role |
|---|---|---|
| `goo-grape` | `#2A0E4A` | Ink: text, outlines, hard shadows, dark sections |
| `goo-plum` | `#5B4A73` | Secondary text on light backgrounds |
| `goo-cream` | `#FFF6E6` | Page background |
| `goo-tangerine` | `#FF6A13` | Primary brand colour and primary CTA (always with grape text) |
| `goo-yolk` | `#FFC93C` | Highlights, secondary CTA, highlighter swipes |
| `goo-mint` | `#2EC4A0` | Accent ("ready to play", positive states) |
| `goo-lilac` | `#B9A4FF` | Accent |
| `goo-bubble` | `#FF8FC7` | Accent, used sparingly |

Text on tangerine, yolk, mint and lilac is always grape, never white, so it stays readable. Tokens live in `tailwind.config.js`
and as CSS variables in `src/styles/globals.css`.

## Type

- **Display: [Fredoka](https://fonts.google.com/specimen/Fredoka)** (500–700). Rounded and chunky, the "goo" voice. Used for headings, buttons and labels, in sentence case.
- **Body: [Nunito](https://fonts.google.com/specimen/Nunito)** (400–800). Rounded terminals that match Fredoka while staying readable at small sizes.

Both are free (OFL) and self-hosted at build time with `next/font/google`, so the site makes no runtime requests to Google.

## Shape and motion

- Radii are large (`rounded-blob` = 2rem) and pills are fully round. There are no sharp corners.
- Shadows are hard offsets in grape (`shadow-goo`, `shadow-goo-lg`) and never blurred.
- Buttons lift on hover and squash on press (`ease-bounce`). Cards tilt slightly.
- Backgrounds use a soft dot grid (`goo-dots`).
- All motion is decorative and switches off under `prefers-reduced-motion`.

## Voice

Warm, cheeky and plain-spoken. Talk about the room, the noise and the rematch, not "engagement solutions". Make the joke,
then get to the point. Never promise numbers we can't back up.
