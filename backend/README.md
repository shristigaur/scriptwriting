Backend scaffold for The Scriptorium

Quick start:

1. copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies:

```
cd backend
npm install
```

3. Run dev server:

```
npm run dev
```

API endpoints:
- POST /api/auth/register { name, email, password }
- POST /api/auth/login { email, password }
- POST /api/practice/submit (authenticated) { letter, caseMode, svg }
- GET /api/practice/history (authenticated)

Note: `handwritingAnalyzer.js` contains a lightweight heuristic analyzer and should be replaced with a more robust vector-matching service for production.
