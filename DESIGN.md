# Design system: Sucharita Ghosh portfolio

Editorial, quiet and confident. A dark, full-bleed hero, alternating dark, paper and beige sections, one warm red accent, and a serif display face that carries the personality.

## Colour
| Token | Value | Use |
|---|---|---|
| `--ink` | #0b0b0c | Dark sections, text on light |
| `--ink-2` | #141416 | Image placeholders, raised dark surfaces |
| `--paper` | #f6f4ef | Light sections, text on dark |
| beige | #ece9e1 | Work section background |
| `--accent` / `--accent-d` | #cd4025 | Italic emphasis words, links, hero line, solid buttons, selection |
| `--mute-l` | #5d5d57 | Secondary text on light |
| `--mute-d` | rgba(246,244,239,.62) | Secondary text on dark |
| `--line-l` / `--line-d` | 16% ink / 18% paper | Hairlines |

Rules: one accent only. Sections alternate dark, light and beige. Cards on beige are white (#fff).

## Typography
- Display: Fraunces (serif), weight 500, italic 400 for the accent word. Headings use tight tracking (-0.025em) and line-height about 1.04.
- Body and UI: Inter, 17px / 1.65.
- Eyebrows: 0.78rem, uppercase, 0.14em tracking, weight 500.
- Headline size: `clamp(2.1rem, 5.6vw, 4.8rem)`, max width 18ch.
- Fallbacks: Iowan Old Style, Georgia; Helvetica Neue, Arial.

## Layout
- Gutter: `clamp(1.25rem, 5vw, 5rem)`.
- Section padding: `clamp(4.5rem, 11vw, 9rem)` top and bottom.
- Work grid: 2 x 2 cards; a fifth (odd last) card spans full width; one column under 860px.
- Hamburger "Menu" opens a full-screen ink overlay with large serif links.

## Shape
- Pills (buttons, tags, awards): radius 999px.
- Work cards: radius 20 to 3vw; inner image radius 16px.
- Case images: radius 6px; gallery images 8px; asides 8px; notice card 24px.
- Icon buttons: circle, 1.5px ink border.

## Components
- Primary hero CTA: paper pill on ink. `.btn`: outlined pill, inverts on hover. `.btn.solid`: accent fill, turns ink on hover.
- Work card: white, image on top, category label, serif title, subtitle, status tag and a circular arrow.
- Notice card (`.wnotice`): ink, Fraunces text, accent label.
- Stats row: large serif figures with short captions.
- Case pages: cover image, tags, gallery, aside notes. The Taj Palace case page keeps its own editorial maroon, ivory and gold palette on purpose.

## Motion
- Scroll reveal: fade and rise 24px over 0.8s. Image hover scale over 0.7s. Hero strand line animation.
- `prefers-reduced-motion` turns all of it off.

## Imagery
- Hero: dark, with a faint engraved natural-history illustration at 10% opacity (currently off; `turtle.svg` is kept).
- Real project imagery only; JLR and Taj images live in `/images`.

## Voice
Brief, plain, confident. No hype words. Status of each project is tagged honestly (shipped, concept, archive, coming soon).
