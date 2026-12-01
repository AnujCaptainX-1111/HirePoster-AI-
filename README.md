# 🚀 HirePoster AI — Professional Recruitment Poster Studio

**HirePoster AI** is a modern, Canva-inspired recruitment poster design studio built with **Vanilla HTML5, CSS3, JavaScript, Fabric.js, and Node.js/Express**. Designed for recruiters, HR teams, startups, and hiring managers, it transforms job details into export-ready recruitment posters across **Portrait (4:5)**, **Square (1:1)**, and **Story (9:16)** formats.

---

## ✨ Key Features

### 📊 6-Page SaaS Navigation
- **Dashboard**: Real-time statistics (Total Posters Created, Total Templates), Quick Actions, Popular Templates, Recent Designs with thumbnails, and 1-click Demo Loaders.
- **Create Poster (3-Step Wizard)**:
  1. **Company Details**: Company name, industry, logo upload, and automatic monogram initials logo generator.
  2. **Job Details**: Job title, job category, location, job type, work mode (`Hybrid` / `Remote` / `On-site`), salary range, experience, qualification, and openings.
  3. **Job Information**: Skills tags, job description with smart copy generator, responsibilities, benefits, email, phone, website, application instructions, and deadline.
- **Templates Gallery (30 Distinct Designs)**:
  - Searchable, category-filterable, and favoritable (`❤️`) gallery with live mini-poster previews populated from your entered job details.
  - Non-destructive **Live Preview Modal** and 1-click **Select Template**.
  - Includes **Corporate Executive**, **Modern Tech Dark**, **Creative Purple**, **Minimal White**, **Premium Gold**, **Startup Vibrant**, **Healthcare Emerald**, **Retail & Sales**, **Data Analyst**, **Cyber Security**, **Software Developer**, **Business Professional**, **Luxury Minimal**, **Glassmorphism**, **3D Creative**, **Marketing Specialist**, **Finance Executive**, **HR Professional**, **Education & Training**, **Hospitality & Hotel**, **Customer Support**, **Engineering**, **Remote Jobs**, **Freshers Hiring**, **Urgent Hiring**, and more.
- **Poster Studio (Canva-like 3-Pane Editor)**:
  - Drag-and-drop image upload, inline text editing, font family/size/color/bold/italic/underline/alignment, opacity sliders, layer ordering, duplicate (`Ctrl+D`), delete (`Del`), and undo/redo (`Ctrl+Z` / `Ctrl+Y`).
  - Switch between **Portrait 4:5 (`1080×1350`)**, **Square 1:1 (`1080×1080`)**, and **Story 9:16 (`1080×1920`)** with automatic layout adaptation.
  - Switch templates anytime in the studio without losing job information.
  - Export ultra-sharp high-resolution **PNG** posters.
- **My Designs (`localStorage` Persistence)**:
  - Unlimited local saves displaying thumbnail, company name, job title, template badge, format, and created date.
  - Search, **Edit**, **Duplicate**, **High-Res PNG Download**, and **Delete** with confirmation.
- **Settings**: Dark Navy & Purple / Corporate White & Blue theme switcher and secure backend AI provider setup instructions.

---

## 🖼️ Screenshots

> *Add screenshots of your running app in `docs/screenshots/` to showcase them on GitHub:*
> - **Dashboard & Quick Actions** (`docs/screenshots/dashboard.png`)
> - **Templates Gallery (30 Designs)** (`docs/screenshots/templates.png`)
> - **Poster Studio 3-Pane Editor** (`docs/screenshots/studio.png`)
> - **My Saved Designs** (`docs/screenshots/my-designs.png`)

---

## 📁 Project Structure

```text
HirePoster-AI/
├── public/
│   ├── css/
│   │   ├── main.css          # Variables, dual themes, page routing & mobile drawer
│   │   ├── components.css    # Buttons, forms, wizard steps, modals & toasts
│   │   ├── dashboard.css     # Sidebar, dashboard cards, template mini-previews & settings
│   │   └── editor.css        # 3-pane Canva-like Poster Studio layout
│   ├── js/
│   │   ├── app.js            # App router, modals, properties sync & gallery controller
│   │   ├── templates.js      # 30 visually distinct Fabric.js multi-format poster layouts
│   │   ├── canvas-editor.js  # Fabric.js canvas engine, history, bounds & PNG export
│   │   ├── form-sync.js      # 3-step wizard validation, live sync & initials logo maker
│   │   ├── storage.js        # Persistent localStorage save, duplicate, load & PNG download
│   │   ├── elements.js       # Hiring badges & geometric shapes library
│   │   └── ai-client.js      # Backend API integration & curated workspace backgrounds
│   ├── vendor/
│   │   └── fabric.min.js     # Local Fabric.js bundle
│   └── index.html            # SPA entry HTML
├── server/
│   ├── ai-service.js         # Secure backend AI copy & image providers (with local fallback)
│   └── templates-data.js     # Curated professional background assets
├── server.js                 # Express server & API routes
├── .env.example              # Environment template (no secrets committed)
├── .gitignore                # Ignores node_modules, .env, scratch & OS files
├── render.yaml               # Render deployment blueprint (Node.js Web Service)
└── package.json
```

---

## 🛠️ Installation & Running Locally

> **Important:** Always open the app through the Node.js server (`http://localhost:3000`). Do **not** open `public/index.html` directly from your file explorer (`file://`), because the backend API routes (`/api/...`) require the Express server to be running.

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or newer installed

### Steps
```bash
# 1. Clone the repository
git clone https://github.com/your-username/HirePoster-AI.git
cd HirePoster-AI

# 2. Install dependencies
npm install

# 3. Create your local .env file from the template
# On Mac/Linux: cp .env.example .env
# On Windows PowerShell: Copy-Item .env.example .env
cp .env.example .env

# 4. Start the server
npm start
```

Open your browser and visit **`http://localhost:3000`**.

---

## 🔐 OpenRouter AI & Optional Image Integration (`.env`)

HirePoster AI connects to **OpenRouter** (`openrouter/free` via the OpenAI-compatible Chat Completions API) on the backend to generate editable recruitment headlines, job descriptions, responsibilities, skills, qualifications, perks, and apply instructions.

API keys are read **exclusively on the server** from `.env` (never exposed in frontend JS, HTML, or Git):

1. Copy `.env.example` to `.env`.
2. Get a free API key from [https://openrouter.ai/keys](https://openrouter.ai/keys) and add it to `.env`:
   ```env
   PORT=3000
   OPENROUTER_API_KEY=sk-or-v1-your-openrouter-key-here

   # Optional AI Image Generation Providers
   AI_IMAGE_PROVIDER=openai # openai | huggingface | stability
   OPENAI_API_KEY=your_openai_api_key_here
   HUGGINGFACE_TOKEN=your_huggingface_token_here
   STABILITY_API_KEY=your_stability_api_key_here
   ```
3. Restart the server (`npm start`), open **Settings** in the app, and click **Test AI Connection** to verify `AI Connected`.

---

## 🌐 Deploying Online (Render)

> **Why Render instead of GitHub Pages?** GitHub Pages only hosts static HTML/CSS/JS files and cannot run a Node.js backend or keep your `OPENROUTER_API_KEY` secret. **Render** runs both the Node.js backend and frontend together from one Web Service.

### Steps to Deploy on Render
1. Push your project to a **GitHub** repository (make sure `.env` is **not** uploaded — `.gitignore` already excludes it).
2. Sign in to [Render](https://render.com/) and click **New +** → **Web Service**.
3. Connect your GitHub repository. Render will automatically detect `render.yaml`, or you can use these settings:
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/api/status`
4. Open the **Environment** tab in Render and add your secret environment variable:
   - **Key**: `OPENROUTER_API_KEY`
   - **Value**: *(paste your real OpenRouter key)*
5. Click **Deploy Web Service**. Once live, open your Render URL, go to **Settings**, and click **Test AI Connection**.

---

## 🔧 Troubleshooting

| Problem | Solution |
| :--- | :--- |
| **`AI Not Connected` or `MISSING_API_KEY`** | Make sure you created `.env` (locally) or added `OPENROUTER_API_KEY` in Render's **Environment** tab, then restart the server. |
| **`EADDRINUSE` (Port 3000 already in use)** | Another app is using port 3000. Change `PORT=3001` in `.env` and restart with `npm start`. |
| **Page loads, but AI buttons say `Server offline`** | You likely opened `public/index.html` directly. Start the server with `npm start` and visit `http://localhost:3000`. |
| **Rate limit (`HTTP 429`) or empty AI response** | Free OpenRouter models can be temporarily busy. Wait a few seconds and click **Retry** or **Generate with AI** again. |

---

## ⌨️ Keyboard Shortcuts in Poster Studio

| Shortcut | Action |
| :--- | :--- |
| `Ctrl + Z` | Undo last action |
| `Ctrl + Y` / `Ctrl + Shift + Z` | Redo action |
| `Ctrl + D` | Duplicate selected element |
| `Delete` / `Backspace` | Delete selected element |
| `Arrow Keys` | Nudge element position (2px) |
| `Shift + Arrow Keys` | Fast nudge position (10px) |

---

## 🛡️ License

MIT License — free for personal and commercial recruitment campaigns.
