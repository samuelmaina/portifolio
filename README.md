# Interactive Portfolio Website

A modern, responsive single-page portfolio built to present software engineering work clearly and convert visitors into conversations. It combines a Three.js animated hero, smooth section transitions, an image-rich project showcase, and a validated contact form in a fast React and TypeScript application.

This is not a static page. It is a small front-end product built with the same care as a production client app: typed components, reusable styles, accessible interactions, automated tests, and a repeatable build and deploy flow.

## Why this project stands out

- **Interactive 3D hero.** A custom Three.js particle field with constellation lines and wireframe shapes runs behind the hero and adapts to the active light or dark theme.
- **Responsive by design.** The layout, navigation, hero, project showcase, timeline, and contact form work across mobile, tablet, and desktop widths.
- **Accessible project carousel.** The featured project gallery supports mouse, keyboard arrows, touch swipe, dots, thumbnails, a slide counter, and screen-reader labels.
- **Real contact workflow.** The form validates name, email, optional international phone number, and message length before sending. It includes loading, success, failure, and reset states through EmailJS.
- **Tested behavior.** 22 automated tests across 6 suites cover app rendering, navigation, responsive rules, the project slider, experience timeline, and contact form validation.
- **Clean build pipeline.** TypeScript strict checks, ESLint, Jest, React Testing Library, and a production build script are included. The app also supports SPA rewrites for static hosting.

## Core features

- Full-width hero with animated Three.js background and theme support.
- Sticky navigation with section links and light/dark mode toggle.
- Professional summary with grouped technical skills.
- Career timeline with structured roles, dates, and measurable achievements.
- Featured project section with multiple screenshots and image slider controls.
- Education section.
- Contact section with direct email, phone, location, social links, and a validated message form.
- Footer with quick links.

## Technology stack

- React 18
- TypeScript 4.9
- Create React App with react-scripts 5
- Three.js
- SCSS
- Material UI 5
- Framer Motion
- EmailJS browser SDK
- react-vertical-timeline-component
- Jest and React Testing Library

## Getting started

Requires Node.js 20 or newer.

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run the test suite once
CI=true npm test -- --watchAll=false

# Type check
npx tsc --noEmit

# Create a production build
npm run build
```

The production build is written to `build/`. The `predeploy` and `deploy` scripts support publishing that build with `gh-pages`.

## Project structure

```text
src/
  components/        UI sections, Three.js particle field, timeline, slider, contact form
  constants/         Profile, experience, education, projects, and skills content
  assets/styles/     SCSS styles per section and global theme variables
  assets/images/     Project screenshots and profile images
  *.test.tsx         Component and responsive behavior tests
public/
  _redirects         SPA fallback rule for static hosting
  index.html         App shell and metadata
```

## Engineering notes

- **Type safety:** All components and shared data models are written in TypeScript. Three.js types are pinned to match the project's TypeScript version.
- **Styling:** Section styles live in dedicated SCSS files, with shared design tokens for colors, spacing, radius, and shadows.
- **Animation:** The particle field is isolated in its own component and cleans up its Three.js resources on unmount.
- **Testability:** Interactive controls use accessible roles and labels, which makes them easier to test and use with assistive technology.
- **Maintainability:** Content is separated from presentation in `src/constants/constants.ts`, so experience, projects, and skills can be updated without touching layout code.

## Author

Samuel Maina - Software Engineer, Nairobi, Kenya

- GitHub: https://github.com/samuelmaina
- LinkedIn: https://www.linkedin.com/in/samuel-maina-ke/
- LeetCode: https://leetcode.com/u/samuelmayna/
- Email: samuelmainaswe@gmail.com

## Copyright and usage

Copyright (c) 2026 Samuel Maina. All rights reserved.

The MIT License covers the source code in this repository only. It does not cover the personal content or images. Personal content includes:

- Profile, biography, contact details, and social links
- Career history, achievements, skills, and education details
- Project descriptions and project screenshots
- Profile photos and other images in `src/assets/images`
- The content of `src/constants/constants.ts`

Do not copy, republish, or reuse this personal content or these images without written permission from Samuel Maina. You may link to this repository or to the live portfolio.

For permission requests, contact samuelmainaswe@gmail.com.

## License

MIT License for the source code. See `LICENSE`.
