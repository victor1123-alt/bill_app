## Purpose

This file tells an AI coding agent how this repository is structured, how to run and test it locally, and where to make changes for common tasks (auth, services, UI). Keep guidance precise and actionable — reference the files below when making changes.

## Big picture

- Backend: Node.js + Express app in [backend/index.js](backend/index.js). Small API with placeholder routes: `/login`, `/signup`, `/services`.
- Frontend: Expo (React Native) app in [frontend/](frontend). Entry is [frontend/index.js](frontend/index.js) and app routes are file-based under [frontend/app/](frontend/app/).
- Data layer: Sequelize + MySQL declared in [backend/package.json](backend/package.json) but no `models/` folder or DB connection code present yet — DB integration is TODO.

## How to run (local dev)

Backend (dev):
```bash
cd backend
npm install
npm run dev   # uses nodemon, runs index.js
```

Frontend (Expo):
```bash
cd frontend
npm install
npm start     # expo start
```

## Key patterns & conventions (project-specific)

- Frontend uses `expo-router` file-based routing. Screens live in [frontend/app/](frontend/app/) (example: [frontend/app/_layout.js](frontend/app/_layout.js) wraps UI in PaperProvider; [frontend/app/home.js](frontend/app/home.js) is a screen).
- UI uses `react-native-paper` components across screens — prefer those components for consistent styling.
- Backend uses minimal Express routes and returns JSON directly (placeholders use static responses). Search for `res.json({` to find API examples.
- No CORS middleware is present in the backend. When integrating the mobile/web client with the API, add `cors` and configure allowed origins in [backend/index.js](backend/index.js).
- Environment variables: backend reads `process.env.PORT`. Expect DB credentials and secrets to be added via `.env` and `dotenv` when implementing persistence.

## Integration points

- Frontend -> Backend: expected endpoints are `/login`, `/signup`, `/services` (see [backend/index.js](backend/index.js)). Frontend calls should handle network failures and token absence because auth is not implemented.
- Database: Sequelize is listed in [backend/package.json](backend/package.json) but models and connection code are not in the repo — add `backend/models/` and a `db.js` connection module.

## Typical tasks and where to change

- Implement auth: modify [backend/index.js](backend/index.js) or add `routes/auth.js`; replace fake token logic in `/login` with real JWT flow and persist users in `backend/models/User.js`.
- Add services/transactions: create `backend/routes/services.js` and DB models; update frontend screens under [frontend/app/](frontend/app/) to call new endpoints.
- Styling/layout: update [frontend/app/_layout.js](frontend/app/_layout.js) and global theme in a new `theme.js` if needed.

## Quick code-search tips

- Find API placeholders: search for `app.post('/login'` or `res.json({ token`.
- Find UI entry points: open [frontend/App.js](frontend/App.js) and routes under [frontend/app/](frontend/app/).

## Running & testing notes

- There are no automated tests present. When adding tests, prefer Jest for backend and React Native Testing Library for frontend.
- Before running integration tests, add CORS and a local MySQL or use `mysql2` with a Docker container; the repo currently has no DB migration scripts.

---
If anything here is unclear or you want a stricter checklist for a particular task (implement auth, add DB models, wire payments), tell me which task to expand and I'll update this file.