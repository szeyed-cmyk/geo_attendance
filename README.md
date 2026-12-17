# GeoAttend Pro - clickable prototype

A static, clickable copy of the GeoAttend Pro screens, made from the real app with sample data (sample company, employees and New York offices). Nothing is saved or sent anywhere.

- `index.html` is the landing page. From there, **Employee app**, **Admin panel** and **How it works** open the prototype.
- Every page has a **Prototype menu** button (bottom right) that lists all screens. `screens.html` shows all screens as thumbnails.
- `how-it-works.html` explains how to configure the app and how it works.
- The maps use OpenStreetMap tiles, so they need an internet connection.
- This is a prototype: forms and buttons move between screens but do not save anything. The language picker works in the real app only.

## Open locally

Double-click `index.html`, or serve the folder, for example `py -m http.server 8000` on Windows, then open http://localhost:8000/.

## Deploy on Render (static site)

1. Push the contents of this folder (with `render.yaml` at the top) to a GitHub repository.
2. In Render, click **New** and choose **Static Site**, then pick the repository. Leave the build command empty and set the publish directory to `.` (or use **New > Blueprint**, which reads `render.yaml`).
3. Click **Create Static Site**. When it is live, the Render link opens the landing page.

`render.yaml` adds the headers `X-Content-Type-Options: nosniff` and `Referrer-Policy`, and a `Content-Security-Policy` with `frame-ancestors` that lets vibe96.com show the prototype in a frame.

