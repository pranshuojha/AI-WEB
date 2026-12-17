# Dream Drafter — Interior Architecture & Design Studio

Multi-page React + TypeScript + Vite website for **Dream Drafter**.

## View Locally Anytime

Run inside `/Users/pranshuojha/AI WEB`:

```bash
npm run dev
```

Then open `http://localhost:5173/` in your browser.

To preview the production build locally:

```bash
npm run build
npm run preview
```

## Share With Others

- **Instant Drag-and-Drop Hosting:** Run `npm run build` and upload the generated `dist/` folder to **Netlify Drop** (`https://app.netlify.com/drop`) or **Cloudflare Pages** to get a shareable HTTPS link.
- **Vercel / GitHub:** Push this repository to GitHub and import it into Vercel (SPA routing is preconfigured in `vercel.json` and `public/_redirects`).
- **Quick Live Tunnel (Temporary Share):** While `npm run dev` is running, you can expose port `5173` temporarily using `cloudflared tunnel --url http://localhost:5173` or `ngrok http 5173`.

## Saved Version

This baseline is saved in Git as tag `v1.0.0`. To restore this exact version later:

```bash
git checkout v1.0.0
```
