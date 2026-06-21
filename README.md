# Engineering Calculator Suite

A full-stack web application for common engineering calculations, simulations, visualizations, and PDF report generation — built with a Python/FastAPI backend and a React frontend.

## What it does

The suite covers ten calculation modules spanning mechanics, thermodynamics, fluid mechanics, and general math, plus a material property database and a PDF report builder so results from any module can be collected into a single exportable document.

## Features

- **Unit Converter** — length, force, pressure, temperature, and energy
- **Beam Deflection Calculator** — simply supported, cantilever, and fixed-fixed beams, with point or distributed loads; generates shear force, bending moment, and deflection diagrams
- **Stress & Strain Calculator** — σ=F/A, ε=ΔL/L, Hooke's law, elongation
- **Shaft Design Calculator** — torsion (shear stress, angle of twist, factor of safety) with a torsion distribution plot
- **Thermodynamics Calculator** — ideal gas law (solves for whichever variable is omitted) and heat transfer (Q=mcΔT)
- **Fluid Mechanics** — Reynolds number with flow regime classification, and the Bernoulli equation
- **Projectile Motion Simulator** — range, max height, time of flight, and trajectory plot
- **Gear Ratio Calculator** — gear ratio, output RPM, mechanical advantage
- **Material Database** — Steel, Aluminum, Copper, Brass, Titanium properties, auto-fillable into other modules
- **Graph Plotter** — plot arbitrary math expressions (`sin(x)`, `x**3 - 4*x + 2`, etc.) evaluated safely server-side
- **Report Generator** — collect inputs/outputs/charts from any module and export a PDF
- **Calculation History** — recent calculations logged automatically, viewable and clearable
- **Save/Load Projects** — name and persist report drafts across sessions
- **Engineering Constants reference** — gravity, gas constant, atmospheric pressure, water density
- **Dark / Light mode** — toggle saved between sessions

## Technologies Used

**Backend**
- Python 3.12, FastAPI, Pydantic
- NumPy / SciPy for calculations
- ReportLab for PDF generation, Matplotlib (server-side only) for embedding static charts in PDFs
- pytest for the test suite

**Frontend**
- React 19 + Vite
- Tailwind CSS 4
- React Router
- Recharts for interactive charts

## File Structure

```
engineering-calculator-suite/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app, CORS, router registration
│   │   ├── materials.py         # Material property database
│   │   ├── constants.py         # Engineering constants
│   │   ├── safe_eval.py         # AST-whitelist expression evaluator (Graph Plotter)
│   │   ├── routers/             # One thin router per module
│   │   ├── calculations/        # Pure calculation functions (no FastAPI/Pydantic)
│   │   ├── schemas/             # Pydantic request/response models
│   │   └── reporting/           # PDF builder + matplotlib chart renderer
│   ├── tests/                   # pytest suite (84 tests)
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── pages/                # One page per module
    │   ├── components/           # Shared UI (ChartPanel, ResultsCard, MaterialPicker, ...)
    │   ├── context/               # Dark mode, calculation history, report project state
    │   └── api/                   # Backend API client wrappers
    └── package.json
```

## How to Run Locally

**Backend**
```
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows
pip install -r requirements-dev.txt
uvicorn app.main:app --reload --port 8000
```
API docs available at `http://localhost:8000/docs`.

**Frontend**
```
cd frontend
npm install
npm run dev
```
Runs at `http://localhost:5173` by default. Set `VITE_API_URL` in `.env.local` if the backend isn't at `http://localhost:8000`.

## Testing

- **Backend**: `cd backend && .venv\Scripts\python.exe -m pytest` — 84 tests covering every calculation module against known closed-form/textbook values, API contract tests via FastAPI's `TestClient`, and an adversarial-input suite for the Graph Plotter's expression evaluator (rejects `__import__`, attribute access, comprehensions, lambdas, etc.).
- **Frontend**: `npm run lint` (ESLint flat config); manual verification pass across all modules, dark mode, and a production build (`npm run build && npm run preview`) confirming client-side routing survives a hard refresh.

## Deployment

- **Frontend**: deploy to Vercel (SPA rewrite already configured in `frontend/vercel.json`); set `VITE_API_URL` to the deployed backend URL.
- **Backend**: deploy to Render or Railway (Vercel's Python serverless functions are a poor fit here due to the NumPy/SciPy/Matplotlib dependency size and cold starts). Add the deployed frontend's domain to `cors_origins` in `backend/app/config.py`.

## Notes on Engineering Assumptions

- Beam deflection's max stress requires a cross-section fiber distance not present in the original spec's inputs — an optional `section_height` field was added; stress is omitted if not provided.
- Shaft factor of safety uses the Tresca approximation (`τ_yield ≈ 0.5 · σ_yield`) since the material database only stores tensile yield strength.
