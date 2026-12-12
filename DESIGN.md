# Strumly design system (persisted)

**Direction:** warm, tactile, editorial. A well-used acoustic guitar on a wooden table, not a SaaS dashboard.
**Dials:** variance 6, motion 3, density 5.

## Tokens (live in app/globals.css)
| Token | Hex | Use |
| --- | --- | --- |
| paper | #F5EEDF | page surface |
| paper-deep | #E8DDC8 | panels, alternate sections |
| ink | #2B1E16 | text, primary buttons, video frames |
| ink-soft | #5A4637 | secondary text |
| wood | #8A5A33 | level tags, numerals, hover states |
| honey | #D99A2B | fills only (play button, primary accents on dark) |
| honey-ink | #8A5508 | amber text and links on paper |

## Type
- Display: Fraunces (headlines, prices, lesson titles)
- Body: Instrument Sans
- Sentence case everywhere. Body lines under 70 characters. No tracked all-caps labels.

## Shape and spacing
- Radii by role: rounded-full for buttons and tags, rounded-lg for panels, rounded-sm for media and code.
- Sections: py-20 on desktop. Content width: max-w-6xl, px-6.
- Course lists are hairline-separated rows, not identical boxed cards.

## Rules
- Honey is never body text on paper (contrast). Use honey-ink.
- No gradients, shaders or stock-photo placeholders. Use real lesson data, chord charts and tabs.
- One memorable element per page (the lesson preview on the landing page).
- Motion: hover and focus only, and everything off under prefers-reduced-motion.
- Visible keyboard focus on every interactive element.
