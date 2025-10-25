# Campus Life Prototype

This repository contains a lightweight Next.js + Mongoose prototype for a campus-life platform (events, notices, complaints, clubs, attendance, feedback).

Quick start

1. Install dependencies

```powershell
npm install
```

2. Create `.env.local` in the project root (do NOT commit it). Copy the example file and add your connection string:

```text
MONGODB_URI=your-production-or-development-mongodb-uri
```

3. Run development server

```powershell
npm run dev
```

4. Test the database connection

Open `http://localhost:3000/api/test-db` (GET). It returns a small JSON with `ok: true` if the connection succeeded.

Security note

- The project includes an `.env.local.example`. Never commit real credentials.
- If the database credentials were exposed publicly, rotate them immediately in your MongoDB Atlas console.

What's included

- Mongoose models in `src/models` for User, Event, Notice, Complaint, Attendance, Club and Feedback.
- A simple `/api/test-db` route that uses the existing `src/lib/mongoose.ts` connector.

Next steps (suggested)

- Add API routes to create/list events, notices, complaints, etc.
- Add simple frontend pages to view and create records.
- Add authentication (next-auth or a simple mock) and role-based access.
- Add input validation and rate-limiting for security.

If you want, I can scaffold the next pieces (API CRUD routes for events & notices and minimal frontend pages). Tell me to proceed and I'll implement the next batch.
# Next.js + MongoDB (Mongoose) Starter

A minimal Next.js 14 (App Router + TypeScript) app with MongoDB using Mongoose, featuring:

- Cached MongoDB connection helper (safe for hot reload in dev)
- Todo model and RESTful CRUD API routes
- Simple UI to list/add/toggle todos
- Strict TypeScript, ESLint, Prettier

## Prerequisites
- Node.js 18.17+ or 20+
- A MongoDB connection string (local or Atlas)

## Quick start (Windows PowerShell)

1. Create your env file:

```powershell
Copy-Item .env.example .env.local
# Edit the file and set MONGODB_URI to your MongoDB connection string
```

2. Install dependencies:

```powershell
npm install
```

3. Run the dev server:

```powershell
npm run dev
```

4. Open http://localhost:3000

## API

- Health check:
  - GET `/api/health` → `{ ok: true }`

- Todos:
  - GET `/api/todos` → list todos
  - POST `/api/todos` → create todo
    - body JSON: `{ "title": string, "completed"?: boolean }
  - PUT `/api/todos/:id` → update by id
    - body JSON: `{ "title"?: string, "completed"?: boolean }`
  - DELETE `/api/todos/:id` → delete by id

### Curl examples

```powershell
# List
curl http://localhost:3000/api/todos

# Create
curl -X POST http://localhost:3000/api/todos -H "Content-Type: application/json" -d '{"title":"Test task"}'

# Update
curl -X PUT http://localhost:3000/api/todos/REPLACE_ID -H "Content-Type: application/json" -d '{"completed":true}'

# Delete
curl -X DELETE http://localhost:3000/api/todos/REPLACE_ID
```

## Notes
- Source lives under `src/` with App Router in `src/app`.
- Path alias `@/*` maps to `src/*`.
- Strict TypeScript enabled.

## Firebase authentication (optional)

This project can use Firebase Email/Password authentication for login.

1) Firebase project & config

- Create a Firebase project at https://console.firebase.google.com/ and enable Email/Password sign-in under Authentication -> Sign-in method.
- Add a web app in Firebase and copy the config values. Put them into your `.env.local` using the `NEXT_PUBLIC_FIREBASE_...` keys from `.env.local.example`.

2) Login page

- A simple login page is available at `/login` which uses Firebase client SDK to sign in users with email & password. After sign-in it stores the ID token in `localStorage` for demo purposes.

3) Seeding users (optional)

To create admin & demo user accounts programmatically you can use the included `scripts/createFirebaseUsers.ts` script which uses the Firebase Admin SDK. This script expects:

- `FIREBASE_SERVICE_ACCOUNT_PATH` - path to your service account JSON file (from Firebase console -> Project Settings -> Service Accounts).
- `FIREBASE_SEED_ADMIN_EMAIL` / `FIREBASE_SEED_ADMIN_PASS` - admin seed credentials.
- `FIREBASE_SEED_USER_EMAIL` / `FIREBASE_SEED_USER_PASS` - demo user seed credentials.

Example env entries (do NOT commit):

```text
# Firebase client config (from Firebase console)
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...

# path to service account json used by seeding script
FIREBASE_SERVICE_ACCOUNT_PATH=./secrets/firebase-service-account.json

# seed accounts (used by the script only)
FIREBASE_SEED_ADMIN_EMAIL=admin123@gmail.com
FIREBASE_SEED_ADMIN_PASS=12312323
FIREBASE_SEED_USER_EMAIL=rehansuman41008@gmail.com
FIREBASE_SEED_USER_PASS=gpvl ilre wuez bzid
```

Run seed script (requires `firebase-admin` package):

```powershell
npm install firebase-admin ts-node --save-dev
npx ts-node scripts/createFirebaseUsers.ts
```

Notes:
- The seed script reads credentials from env vars and the service account file. Do not commit service account files or credentials to source control.
- If you prefer, create the users manually in the Firebase Console.

4) Client packages

Install Firebase client SDK to enable the login UI and auth flows:

```powershell
npm install firebase
```

After adding the Firebase config to `.env.local`, restart the dev server so `NEXT_PUBLIC_` env vars are picked up.

Seeding demo MongoDB content (events, notices, complaints, attendance, clubs, feedback)

You can populate demo content for the prototype using the included script. This creates sample users (admin & demo student) and a set of events, notices, etc.

```powershell
npm install -D ts-node
npx ts-node scripts/seedDemoData.ts
```

The script uses `MONGODB_URI` from your `.env.local`. Run it after you have set that value.

Demo sign-in UI (quick testing)

If you want to test role-specific UI quickly without Firebase, use the Demo sign-in buttons in the header ("Demo Admin" / "Demo Student"). They store a demo-user in `localStorage` and refresh the UI to show admin/student views.

