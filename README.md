# Agency Website Starter

Project structure:

- `frontend/`: React app with `components/`, `sections/`, `pages/`, `hooks/`, `utils/`, and `styles/`
- `backend/`: FastAPI app with `routes/`, `models/`, `schemas/`, `services/`, and `config/`
- `docs/`: planning and prompt notes
- `.gitignore` at project root

## 1) Frontend

```powershell
Set-Location frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## 2) Backend

```powershell
Set-Location backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload --port 8000
```

Backend runs at `http://localhost:8000`.

## API Quick Checks

- `GET http://localhost:8000/`
- `GET http://localhost:8000/api/health`
- `GET http://localhost:8000/api/stack`
- `POST http://localhost:8000/api/contact/`

## Database Switch

In `backend/.env`, set `DATABASE_URL`:

- SQLite: `sqlite:///./agency.db`
- PostgreSQL: `postgresql+psycopg2://postgres:postgres@localhost:5432/portfolio`
