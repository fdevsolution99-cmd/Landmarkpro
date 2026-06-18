- [ ] Inspect backend JS files (app/server + controllers/routes/models) to determine TS migration surface
- [ ] Add TypeScript config for frontend if missing; convert App.jsx -> App.tsx and main.jsx -> main.tsx
- [ ] Convert frontend/api/api.js -> frontend/api/api.ts and update imports
- [ ] Add TypeScript config for backend (tsconfig + build/dev scripts)
- [ ] Convert backend/app.js -> app.ts and backend/server.js -> server.ts
- [ ] Convert remaining backend directories to .ts with appropriate Express typings
- [ ] Update any import paths broken by renames
- [ ] Run frontend typecheck/build and backend build/dev; fix TS errors iteratively
- [ ] Verify project starts successfully (frontend + backend)

