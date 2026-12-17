# Expense Tracker Frontend

A React page for the [Expense Tracker API](https://github.com/kukganesh/expense-tracker-api). You register, log in, and then add, edit and delete your own expenses.

- **Live site:** https://expense-tracker-frontend-lime-chi.vercel.app/
- **API it talks to:** https://expense-tracker-api-c9bu.onrender.com (docs at `/docs`)

> The API runs on a free Render instance. It sleeps after about 15 minutes without requests, so the first load or login can take around 50 seconds. The database can also reset when the API restarts, so you may have to register again.

![Screenshot of the expense tracker](screenshot.png)

## What it does

- Register an account and log in
- Shows your expenses in a table (each user only sees their own)
- Adds an expense (item and amount) and shows an error if the API refuses it
- Edits an expense with an Edit button
- Deletes the selected expense
- Keeps you logged in after a page refresh
- Logs you out automatically when the token has expired (it lasts 30 minutes)

Try it: click Register with any username and a password of at least 6 characters, then log in.

## Tech stack

- React (with Vite)
- `fetch` for GET, POST, PATCH and DELETE calls
- `useState` and `useEffect` for state and loading data
- `localStorage` to keep the login token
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

| Action | Request | Token header |
|---|---|---|
| Register | `POST /register` with `{ "username": "...", "password": "..." }` | No |
| Log in | `POST /login` with the same body, returns `access_token` | No |
| Load the table | `GET /expenses` | Yes |
| Add | `POST /expenses` with a JSON body `{ "item": "...", "amount": 0 }` | Yes |
| Edit | `PATCH /expenses/{id}?item=...&amount=...` (query parameters) | Yes |
| Delete | `DELETE /expenses/{id}` | Yes |

After login, the token is kept in React state and in `localStorage`. Every expense request sends it as `Authorization: Bearer <token>`. When the API answers 401 (invalid or expired token), the page clears the token and shows the login form again.

The API has to allow this page's address in its CORS settings, or the browser blocks the calls.

## How this was built

- I wrote the React logic myself: the state, the data loading with `useEffect`, the register and login calls, the token handling, and the add, edit and delete calls, including the debugging.
- The styling in `src/App.css` was written with AI (Claude), because design is not my strength yet. I attached the class names in the JSX myself. I use AI to explain errors and concepts, and for the visual styling.

## What I learned

- `useEffect` with `[]` runs once. Putting the data itself in the array made an endless fetch loop.
- `useEffect(..., [token])` runs after the token changes. Calling `loadExpenses()` right after `setToken(...)` would use the old, empty token, because state updates after the function finishes.
- `fetch` does not fail on 400 or 422, so I check `res.ok`. `res.status` tells apart a 409 (name taken) from a 422 (bad password).
- Sending a token means adding `Authorization: Bearer <token>` to the headers of every request.
- A locked API answers with an error object, and saving that as the expense list crashed the page with "map is not a function". Check `res.ok` before saving.
- `localStorage` keeps the token across refreshes, but any script on the page can read it. Real apps often use httpOnly cookies instead.
- A browser blocks calls to another address unless the API allows it (CORS).
- Environment variables that start with `VITE_` are available in the page, so the same code runs locally and when deployed.
- Keep a change on a branch (`jwt-login`) until the API it depends on is live.

## Next

- Learn CSS properly and restyle the page myself
- Edit a row in place instead of using separate boxes
- Send PATCH as a JSON body once the API supports it
- Loading and "waking up" messages for the free-tier delay
- Store the token in an httpOnly cookie instead of `localStorage`