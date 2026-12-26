# CropSense — Smart Agriculture Assistant (স্মার্ট কৃষি সহায়ক)

**CSE 3422 • Software Engineering Lab**  
Team **CropSense**: Afifa Sultana Arobi (`0112410203`), Tasfia Tahmid (`0112330612`), Nonima Hoque Ridi (`0112410019`)

A responsive, bilingual (**বাংলা / English**), dark-mode-ready web application upgraded from the original 3-page HTML demo to reflect the full **CropSense** MVP architecture.

---

## Run Locally

- **Option 1 (Direct):** Open `index.html` in any modern browser.
- **Option 2 (Laragon / Local Server):** Visit `http://localhost/smart-agri/` (works seamlessly inside `c:\laragon\www\smart-agri`).
- **Demo Credentials:** Click **Fill Demo Credentials** on `index.html`, or enter any valid Bangladesh mobile (`01712345678`) + any 4-digit PIN (`1234`). Choose a role (**Farmer**, **Expert**, or **Admin**) to jump straight into the corresponding workflow.

---

## Pages & Features

| Page | Purpose | Key Features |
| :--- | :--- | :--- |
| `index.html` | Auth Portal | Split-screen hero, **Login & Register tabs**, role selector (Farmer / Expert / Admin), PIN visibility toggle, inline validation, demo autofill, Web Speech read-aloud |
| `crop.html` | Crop Advisor | **Simple Farmer Mode** (Season + Land Elevation + Soil) & **ML Parameters Mode** (N, P, K, pH, Temp, Humidity, Rainfall sliders), live Open-Meteo weather widget, ranked crop suitability bars, saved history, print/PDF report |
| `disease.html` | Disease Scan | Drag-and-drop & mobile camera upload (`capture="environment"`), quick-test sample leaves, animated scan beam, client-side RGB lesion-area preview estimator, organic/care treatment plan, scan logging |
| `weather.html` | Live Weather | **Open-Meteo API** (`api.open-meteo.com/v1/forecast`) with 15-min caching & offline fallback, all 8 Bangladesh divisions, 24h inline SVG temperature chart, 7-day forecast, smart spraying/irrigation/disease advisories |
| `expert.html` | Experts & Profile | Editable farmer profile (`localStorage`), agricultural experts directory, consultation request form, interactive reply workflow for experts |
| `admin.html` | Admin Dashboard | Dynamic KPI cards, scan severity bar chart, searchable scan log, live **Crop Knowledge Base CRUD** (added crops appear immediately on `crop.html`), API health overview |

---

## Project Structure

```text
smart-agri/
├── index.html          # Login & Registration
├── crop.html           # Crop Recommendation Engine
├── disease.html        # Plant Disease Detection & Care
├── weather.html        # Open-Meteo Weather & Advisories
├── expert.html         # Farmer Profile & Expert Connect
├── admin.html          # Admin Dashboard & Knowledge Base
├── css/
│   └── style.css       # CropSense design system + dark mode + print styles
├── js/
│   ├── data.js         # Divisions, crops (with NPK/climate), diseases, experts
│   ├── i18n.js         # Complete Bangla (bn) & English (en) dictionary
│   └── app.js          # Shared navbar/footer, theme, i18n, toast, voice, weather API
└── images/
    ├── login.jpg       # Photorealistic Bangladeshi farmer hero photo
    ├── land.jpg        # Sunlit Bangladesh farmland rows
    ├── leaf.jpg        # Early blight macro leaf photo
    └── leaf-healthy.jpg# Healthy dew-covered leaf macro photo
```

---

## Backend Integration Points (`TODO`)

When connecting your Node.js/Express + Python ML/CNN backend, replace the client-side handlers marked with `// TODO:` in:
1. `index.html` → `POST /api/auth/login` and `POST /api/auth/register`
2. `crop.html` → `POST /api/predict/crop` (Scikit-learn model)
3. `disease.html` → `POST /api/predict/disease` (multipart `FormData` → TensorFlow CNN)
4. `weather.html` / `js/app.js` → proxy Open-Meteo through your Node.js server for caching and rate-limiting

> **Note:** Crop rankings and disease area estimates in this front-end build are **demo previews**. Always advise farmers to confirm critical decisions with their Upazila Agriculture Officer or call **16123** (Bangladesh Krishi Call Center).
