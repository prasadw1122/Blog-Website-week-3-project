# Responsive Blog Website (LocalStorage)

A clean, responsive blog website built with **HTML, CSS, and JavaScript**.  
No backend required — posts are saved in the browser using **LocalStorage**.

## Features
- Add, edit, and delete blog posts
- Optional cover image (stored as Base64)
- Instant search across titles and content
- Mobile-first, responsive UI (CSS Grid + media queries)

## How to Use
1. Open `index.html` in a browser.
2. Click **+ New Post** to create your first post.
3. Edit or delete any post from the homepage.

> Data is stored in your browser (LocalStorage). Clearing site data or switching browsers/devices will reset it.

## Files
- `index.html` — List all posts
- `add.html` — Create/Edit form
- `style.css` — Styling
- `script.js` — Logic for listing & searching
- `form.js` — Logic for create/edit/delete
- `assets/` — Static assets (optional)

## Notes
- Images are stored as Base64 in LocalStorage. Keep image sizes modest for performance.
- You can later replace LocalStorage with an API or a database-backed backend if needed.
