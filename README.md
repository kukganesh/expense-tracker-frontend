# Expense Tracker Frontend

A small React page for the [Expense Tracker API](https://github.com/kukganesh/expense-tracker-api). It lists expenses and lets you add, edit and delete them.

- **Live site:** https://expense-tracker-frontend-lime-chi.vercel.app/
- **API it talks to:** https://expense-tracker-api-c9bu.onrender.com (docs at `/docs`)

> The API runs on a free Render instance. It sleeps after about 15 minutes without requests, so the first load can take around 50 seconds. The demo data can also reset when the API restarts.

![Screenshot of the expense tracker](screenshot.png)

## What it does

- Shows all expenses in a table
- Adds an expense (item and amount) and shows an error if the API refuses it
- Edits an expense with an Edit button (sends a PATCH request)
- Deletes the selected expense

## Tech stack

- React (with Vite)
- `fetch` for GET, POST, PATCH and DELETE calls
- `useState` and `useEffect` for state and loading data
- Deployed on Vercel

## Run it locally

You need Node.js and the API running on port 8000 (see the API repo).

```powershell
npm install
npm run dev
```

Open http://localhost:5173.

By default the page talks to `http://127.0.0.1:8000`. To point it at another API, set `VITE_API_URL` before you start it, or in your host's environment variables:

```powershell
$env:VITE_API_URL = "https://expense-tracker-api-c9bu.onrender.com"
npm run dev
```

## How it talks to the API

| Action | Request |
|---|---|
| Load the table | `GET /expenses` |
| Add | `POST /expenses` with a JSON body `{ "item": "...", "amount": 0 }` |
| Edit | `PATCH /expenses/{id}?item=...&amount=...` (query parameters) |
| Delete | `DELETE /expenses/{id}` |

The API has to allow this page's address in its CORS settings, or the browser blocks the calls.

## How this was built

- I wrote the React logic myself: the state, the data loading with `useEffect`, and the add, edit and delete calls, including the debugging.
- The styling in `src/App.css` was written with AI (Claude), because design is not my strength yet. I attached the class names in the JSX myself. I use AI to explain errors and concepts, and for the visual styling.

## What I learned

- `useEffect` with `[]` runs once. Putting the data itself in the array made an endless fetch loop.
- `fetch` does not fail on 400 or 422, so I check `res.ok`.
- A browser blocks calls to another address unless the API allows it (CORS).
- Environment variables that start with `VITE_` are available in the page, so the same code runs locally and when deployed.

## Next

- Learn CSS properly and restyle the page myself
- Edit a row in place instead of using separate boxes
- Send PATCH as a JSON body once the API supports it
- Loading and "waking up" messages for the free-tier delay