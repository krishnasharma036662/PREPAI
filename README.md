# AI Interview Preparation

Requires Node.js 22.12+ (prefer Node 22 LTS), npm, MongoDB (local or Atlas), and a Google Gemini API key.

## Backend

```sh
cd backend
cp .env.example .env
npm install
npm run dev
```

Before starting, edit `.env`: set your MongoDB connection URI, Gemini API key and a strong JWT secret (generate with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`). Start MongoDB if using a local instance. Set GEMINI_MODEL to a structured-output-capable model available to your key if the default is unavailable. npm install updates the backend lockfile for the added multer dependency. Puppeteer normally downloads Chrome during installation.

## Frontend (second terminal)

```sh
cd frontend/interview
npm ci
npm run dev
```

Open http://localhost:5173. Register, enter a job description and either a PDF resume (3 MB max) or a self-description, then generate a plan. Select a saved plan and try the resume PDF download. Resume/profile data is sent to Gemini for generation. Review AI output for accuracy.

Optional: set VITE_API_URL in frontend/interview/.env if the backend uses another URL. Keep FRONTEND_URL in backend/.env consistent with the frontend origin.

## Verification

Backend JavaScript syntax checked. Full dependency installation and live integration require network access, MongoDB and a Gemini key. No credentials are bundled. PDF-only upload is intentional to match the existing parser. Original Git metadata and node_modules are excluded.
