# Omnifood: Responsive Food Delivery Landing Page

## Project Overview

A responsive, single-page landing website for a fictional food delivery brand, built with plain HTML and CSS. No frameworks and no backend.

Page sections:

1. Header and hero with a dark image overlay, navigation and two call-to-action buttons
2. How it works with a phone mockup, three numbered steps and app store buttons
3. Our cities with a four-card grid (Lisbon, London, Berlin, San-Francisco)
4. Testimonials with three quotes over a dark image background
5. Pricing plans with three cards (Premium, Pro, Starter)
6. Footer with links, social icons and a copyright line

All images and icons were created for this project and live in the `assets/` folder.

## Project Structure

```
omnifood/
├── index.html
├── style.css
├── README.md
└── assets/
    ├── images/
    └── icons/
```

## How to Run

Open `index.html` in any modern browser. No build step or server is required. An internet connection is only needed to load the Lato font from Google Fonts; a system sans-serif font is used as a fallback.

## Responsive Breakpoints

| Breakpoint | Target | Main changes |
| --- | --- | --- |
| Above 1024px | Desktop | Full layout, 4-column cities grid, 3-column testimonials and pricing |
| 1024px and below | Tablet landscape | Smaller hero title, cities grid becomes 2 columns |
| 768px and below | Tablet portrait | Hamburger menu, single-column How it works, testimonials and pricing stacked |
| 480px and below | Mobile | Smaller hero title, cities grid becomes 1 column |

## Notes

- The mobile menu uses a CSS-only checkbox toggle, so no JavaScript is used.
- Colors, fonts and container width are defined as CSS variables at the top of `style.css`.
