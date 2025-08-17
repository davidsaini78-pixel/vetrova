
# Vetrova (Fast Wikipedia Edition)

This fixes the "Send not working" issue and adds a ready backend API so queries return fast answers with sources.

## Quick Start

### 1) Run the API (Node.js)
```bash
cd vetrova-api
npm install
npm start
```
The API will run at `http://127.0.0.1:5000`.

### 2) Open the frontend
Open `vetrova.html` in your browser. Type a query and press **Enter** or click the **paper-plane** icon.

### What changed vs your file
- The paper‑plane icon now actually sends the query.
- Stronger error handling + disabled send while loading.
- Backend `/search` endpoint added (uses Wikipedia; no API key needed) and returns **full sources** (links).
- Demo auth endpoints so the header buttons work without a real DB.
- Easy config: change API URL via `localStorage.setItem('vetrova_api_url','https://api.yourdomain.com')`.

## Deploy tips
- Host the API on Render/Fly/Heroku/your VPS. Make sure CORS allows your domain.
- Serve `vetrova.html` from any static host (Netlify/Vercel/S3).
- Replace the demo Wikipedia logic with your own search/RAG pipeline when ready.
