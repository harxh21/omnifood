# Omnifood: Responsive Food Delivery Landing Page

## Project Overview

A responsive, single-page landing website for a fictional food delivery brand, built with HTML, CSS and a little jQuery. No frameworks and no backend.

Page sections:

1. Header and hero with a dark image overlay, sticky navigation and two call-to-action buttons
2. Features with four icon columns
3. Favorite meals with an eight-image grid and hover zoom
4. How it works with a phone mockup, three numbered steps and app store buttons
5. Our cities with a four-card grid (Lisbon, London, Berlin, San-Francisco)
6. Testimonials with three quotes over a dark image background
7. Pricing plans with three cards (Premium, Pro, Starter)
8. Contact form with client-side validation (no backend)
9. Footer with links, social icons and a copyright line

## jQuery Features

- Sticky navigation bar that appears after scrolling past the top of the hero
- Smooth scrolling for all in-page links
- Scroll-triggered fade-in animations (sections animate as they enter the viewport)
- Contact form validation with a thank-you message
- Mobile menu closes after a link is tapped

jQuery 3.7.1 is included locally in `assets/js/`, so no internet connection is needed for it.

All images and icons were created for this project and live in the `assets/` folder.

## Project Structure

```
omnifood/
├── index.html
├── style.css
├── README.md
└── assets/
    ├── images/
    ├── icons/
    └── js/
        ├── jquery.min.js
        └── script.js
```

## How to Run

Open `index.html` in any modern browser. No build step or server is required. An internet connection is only needed to load the Lato font from Google Fonts; a system sans-serif font is used as a fallback.

## Responsive Breakpoints

| Breakpoint | Target | Main changes |
| --- | --- | --- |
| Above 1024px | Desktop | Full layout, 4-column features, meals and cities grids, 3-column testimonials and pricing |
| 1024px and below | Tablet landscape | Smaller hero title, features and cities grids become 2 columns |
| 768px and below | Tablet portrait | Hamburger menu, meals grid becomes 2 columns, How it works, testimonials, pricing and contact form stacked |
| 480px and below | Mobile | Smaller hero title, features and cities grids become 1 column |

## Notes

- The mobile menu uses a CSS-only checkbox toggle. jQuery only closes it after a link is tapped.
- Animations are disabled automatically for users who prefer reduced motion.
- Colors, fonts and container width are defined as CSS variables at the top of `style.css`.
