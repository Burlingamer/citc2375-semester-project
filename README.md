# InfraClicker

This is my CITC 2375 semester project. InfraClicker is an incremental clicker game where players earn units by clicking generators, buying automated generators, and using temporary consumables.

## Features
- Loads starter generators and consumables from the Express REST API
- Working manual clickers, auto-generators (`setInterval` loop), and temporary boost consumables
- Search bar and category filter (`all`, `generator`, `consumable`, `upgrade`)
- Favorite items saved in browser `localStorage`
- Navigation between Home, Store, About, and Add Item using React Router
- Add Item form that sends a `POST /api/items` request and updates the page right away

## Technology
- React, TypeScript, Vite, React Router
- Node.js, Express
- GitHub and Render (Static Site + Web Service)

## Local Setup

### Backend (`server`)
```bash
cd server
npm install
npm start
```
Runs on `http://localhost:3000`.

### Frontend (`client`)
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

## API Endpoints

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| GET | `/api/health` | Returns `{"status":"ok"}` with status 200 |
| GET | `/api/items` | Returns all InfraClicker items as JSON |
| GET | `/api/items/:id` | Returns one item by ID, or 404 if not found |
| POST | `/api/items` | Creates a new item with a server-generated ID (status 201) |
| PUT | `/api/items/:id` | Updates an existing item by ID (status 200, or 404 if not found) |
| DELETE | `/api/items/:id` | Deletes an item by ID (status 200, or 404 if not found) |

Sample requests are in `server/api-tests.http`.

## Deployment
- **React Frontend (Render Static Site):** `https://dashboard.render.com/static/srv-da5nfnek1f9s7395r5ag`
- **Express API (Render Web Service):** `https://infraclicker-api.onrender.com`

In Render, `VITE_API_URL` is set on the Static Site to point to the deployed express API URL. Locally it defaults to `http://localhost:3000`.

## Known Limitation
The Express server stores items in an in-memory array instead of a database. Any items added, updated, or deleted through the API will reset back to the 6 starter items if the server restart
