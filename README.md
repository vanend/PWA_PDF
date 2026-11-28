# PDF Studio Pro

A lightweight, client-side **Progressive Web App (PWA)** for viewing, annotating, managing PDF pages, and exporting edited PDFs or high-resolution PNG images directly in the browser.

## Key Features

- **PDF Viewing & Navigation:** Open local PDF files, browse page thumbnails, switch between single-page and continuous scroll modes, and use pinch-to-zoom or toolbar zoom controls.
- **Annotations & Editing:** Add freehand ink drawings, highlights, rectangles, circles, text labels, and images/signatures, with undo, selection, moving, and deletion support.
- **Page Management:** Rotate pages clockwise (90° CW) or counter-clockwise (90° CCW), delete unwanted pages, and toggle full-screen reading mode.
- **Export Options:** Save modified documents as a new `.pdf` file or render pages into high-resolution `.png` images (single page or batch `.zip`).
- **PWA & Offline Support:** Installable on desktop and mobile browsers via HTTPS/localhost with service worker caching support.

## Project Structure

- `index.html` — Application layout, toolbars, modals, and UI structure
- `style.css` — Custom styling, drawer animations, and responsive layout rules
- `app.js` — PDF rendering, annotation canvas logic, page manipulation, and export handlers
- `manifest.json` — PWA metadata and installation configuration
- `sw.js` — Service worker for offline caching and asset support

## Running & Deploying

1. Serve the project files over `http://localhost` or `https://` (for example, via GitHub Pages, Vercel, Netlify, or a local static server).
2. Open the app in a modern browser such as Chrome, Edge, or Safari.
3. Click **Install App** (or use your browser's **Add to Home Screen** option) to install it as a standalone PWA.

## License

This project is available under the **MIT License**.
