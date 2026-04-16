# Link Tracker

Logs visitor IP, device info, and approximate geolocation when someone opens your link.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Put your image in `public/preview.jpg`
   - This is the image shown in link previews on Instagram, Facebook, WhatsApp, Messenger
   - Replace the placeholder with any JPG image you want

3. Edit `page.html` to customize:
   - `og:title` — the title shown in link preview
   - `og:description` — the description shown in link preview
   - `og:image` — must be a full URL when deployed (e.g. `https://yourdomain.com/public/preview.jpg`)

4. Run locally:
   ```
   npm start
   ```
   Server runs on `http://localhost:3000`

## Deploy (to make it public)

For the link to work on social media, you need a public URL. Options:

### Option A: Render (free)
1. Push to GitHub
2. Go to [render.com](https://render.com), create a Web Service
3. Connect your repo, set start command to `npm start`
4. Update `og:image` in `page.html` to your Render URL

### Option B: Vercel
1. Push to GitHub
2. Import on [vercel.com](https://vercel.com)
3. Update `og:image` URL

### Option C: VPS (DigitalOcean, Linode, etc.)
1. SSH into your server
2. Clone repo, run `npm install && npm start`
3. Use nginx as reverse proxy + Let's Encrypt for HTTPS

## IMPORTANT: Update OG Image URL

After deploying, change the `og:image` meta tags in `page.html` to use the **full public URL**:
```html
<meta property="og:image" content="https://YOUR-DOMAIN.com/public/preview.jpg" />
```
Without this, social media previews won't show the image.

## Logs

All visitor data is saved to `visitors.log` in the project folder. Each entry includes:
- IP address
- Country, city (approximate)
- Device / browser
- Language
- Referer (where they came from)
- Timestamp

## What this captures vs. what it doesn't

| Captured | NOT captured |
|----------|-------------|
| IP address | Exact GPS |
| Approximate city | Personal identity |
| Device/browser | App data |
| OS | Anything if VPN is used |
