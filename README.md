# Caversham Inventory

A full-stack inventory management system with a modern web interface and RESTful API backend.

## Overview

Caversham Inventory helps you track and manage household inventory items with expiration date monitoring, restock thresholds, and categorization. It's built with Next.js and Go, deployed on Vercel and Render.com, and stores its data in PostgreSQL hosted on Neon.

## Tech Stack

### Frontend (`inventory-ui/`)
- **Next.js 16** - React framework with App Router
- **React 19** with **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first styling
- **shadcn/ui** - Accessible component library
- **Zustand** - Global state management
- **@tanstack/react-table** - Sortable, paginated data tables
- **@tanstack/react-form** + **Zod** - Form handling and validation
- **Sonner** - Toast notifications

### Backend (`inventory-api/`)
- **Go 1.25+** - API server built on the standard `net/http` library
- **lib/pq** - PostgreSQL driver for Go

### Database (`inventory-db/`)
- **PostgreSQL** - Production-grade relational database
- **Neon** - Serverless PostgreSQL hosting

## Features

✨ **Inventory Management**
- Create, read, update, and delete inventory items
- Track quantities, units, and locations
- Set restock thresholds: a "Restock?" check appears when quantity falls to or below the threshold
- Add notes and categorize items

📅 **Expiration Tracking**
- Date-based expiration monitoring
- Visual indicators for expired items (red/bold)
- Timezone-agnostic date handling

🔍 **Data Organization**
- Sortable table columns
- Paginated results

⚡ **Modern UX**
- Modal dialogs for create/edit operations
- Real-time form validation
- Toast notifications for actions
- Loading message while the API wakes up from idle, and an error panel with a "Try again" button if it can't be reached

## Project Structure

```
caversham-inventory/
├── inventory-ui/             # Next.js frontend application
│   ├── app/                  # Next.js App Router pages
│   ├── components/           # Reusable UI components
│   ├── lib/                  # Utilities, stores, API client
│   └── public/               # Static assets
│
├── inventory-api/            # Go backend API
│   ├── handlers/             # HTTP request handlers
│   ├── models/               # Data models
│   ├── routes/               # Route configuration & CORS
│   └── main.go               # Application entry point
│
├── inventory-db/             # Database schema, one folder per schema
│   └── caversham/
│       └── inventory.sql     # caversham.inventory table and trigger
│
├── neon.ts                   # Neon CLI project config
├── package.json              # Neon CLI dependencies
└── README.md                 # This file
```

## Getting Started

### Prerequisites

- **Node.js 20.9+** - [Download](https://nodejs.org/) (required by Next.js 16)
- **Go 1.25+** - [Download](https://go.dev/dl/)
- **Neon account** - [Sign up](https://neon.tech)

### Database Setup

1. Create a new project in the [Neon console](https://console.neon.tech).
2. Open the **SQL Editor** and run the contents of [`inventory-db/caversham/inventory.sql`](inventory-db/caversham/inventory.sql). It creates:
   - the `caversham` schema
   - the `caversham.inventory` table
   - a trigger that keeps `updated_at` current on every update
3. Click **Connect** and copy the **pooled** connection string (its host contains `-pooler`).

### Backend Setup

1. Create a `.env` file in the **project root** (not inside `inventory-api/`):
   ```env
   DATABASE_URL=postgresql://[user]:[password]@[endpoint]-pooler.[region].aws.neon.tech/[database]?sslmode=require
   ```

2. Navigate to the API directory:
   ```bash
   cd inventory-api
   ```

3. Install dependencies:
   ```bash
   go mod download
   ```

4. Build and run:
   ```bash
   go build
   ./inventory-api
   ```

   The server starts on `http://localhost:8080`.

### Frontend Setup

1. Navigate to the UI directory:
   ```bash
   cd inventory-ui
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8080
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The app opens at `http://localhost:3000`.

## Deployment

### Database (Neon)

The database runs on Neon. To change the schema, update the matching file in `inventory-db/` first, then apply the change in the Neon SQL Editor so the repo and the live database stay in sync.

### Backend (Render.com)

1. Push code to GitHub
2. Create a new Web Service on [Render.com](https://render.com)
3. Connect your repository
4. Configure:
   - **Root Directory:** `inventory-api`
   - **Build Command:** `go build -o inventory-api`
   - **Start Command:** `./inventory-api`
5. Add environment variables:
   - `DATABASE_URL` - Your Neon **pooled** connection string
   - `FRONTEND_URL` - Your Vercel frontend URL (for CORS)
6. Deploy!

> **Note:** The API spins down after a period of inactivity, so the first request afterward can take up to a minute. The UI shows a "waking up" message while it waits.

### Frontend (Vercel)

1. Import the project on [Vercel](https://vercel.com)
2. Set **Root Directory** to `inventory-ui`
3. Add environment variable:
   - `NEXT_PUBLIC_API_URL` - Your Render.com backend URL
4. Deploy!

Your app is now live with persistent PostgreSQL storage! 🚀

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/inventory` | Get all inventory items |
| POST | `/inventory` | Create new item |
| PUT | `/inventory/{id}` | Update item by ID |
| DELETE | `/inventory/{id}` | Delete item by ID |

### Example Request

```bash
# Create an item
curl -X POST http://localhost:8080/inventory \
  -H "Content-Type: application/json" \
  -d '{
    "item_name": "Apples",
    "category": "Produce",
    "quantity": 50,
    "unit": "lbs",
    "location": "Pantry",
    "expiration_date": "2027-01-15",
    "restock_threshold": 10,
    "note": "Organic"
  }'
```

## Development

### Format and Lint

**Frontend:**
```bash
cd inventory-ui
npx prettier --write "**/*.{ts,tsx,js,jsx,json,css}"
npm run lint
```

**Backend:**
```bash
cd inventory-api
go fmt ./...
```

### Build for Production

**Frontend:**
```bash
cd inventory-ui
npm run build
npm start
```

**Backend:**
```bash
cd inventory-api
go build -o inventory-api
./inventory-api
```

## Environment Variables

### Backend (`.env` in the project root)
- `DATABASE_URL` - Neon pooled connection string (required)
- `PORT` - Server port (default: 8080, set automatically by Render)
- `FRONTEND_URL` - Frontend URL allowed by CORS (`http://localhost:3000` is always allowed)

### Frontend (`inventory-ui/.env.local`)
- `NEXT_PUBLIC_API_URL` - Backend API URL (defaults to the production Render URL if unset)

## Lessons Learned & Improvements

The project has moved through three databases, from a local SQLite file to PostgreSQL on Supabase, and then to Neon. Each step taught something about running a small app cheaply and reliably.

### Migrated from Supabase to Neon to cut costs

The database moved from Supabase to Neon to reduce hosting costs. Because the API only needs a standard PostgreSQL connection string, the move required no driver or connection code changes: just a new `DATABASE_URL` locally and on Render.

**Lesson learned:** the API runs `SET search_path TO caversham, public` at startup, and its queries originally relied on that with unqualified table names. But that setting only applies to the single connection it ran on, and with a connection pooler other connections don't have it. All queries now name the schema explicitly (`caversham.inventory`), so they work on any pooled connection.

### Created `inventory-db/` for organization

The schema used to live only in the database itself and in this README. It now lives in `inventory-db/`, alongside `inventory-api/` and `inventory-ui/`, with one folder per PostgreSQL schema and one file per table. This keeps the database definition versioned with the code that depends on it and makes it easy to recreate the database from scratch.

**Lesson learned:** writing the schema down exposed a mismatch. `note` allowed `NULL`, but the Go model reads it into a plain `string`, which can't hold `NULL`, so a single `NULL` note would have broken the inventory list. The column is now `NOT NULL DEFAULT ''` in both the schema file and the live database.

### Upgraded to the latest Next.js for maintainability

The frontend was upgraded from Next.js 16.0 to 16.5, the latest release, to keep it on a supported, actively maintained version. The upgrade also cleared every `npm audit` finding, including a critical advisory in Next.js itself.

**Lesson learned:** the Neon CLI added a `package-lock.json` at the project root, and with two lockfiles Next.js guessed the wrong workspace root. Setting `turbopack.root` in `inventory-ui/next.config.ts` tells it where the frontend lives.

### Added loading and error states

Because the Render API spins down when idle, the first visit after a quiet period could sit on a bare "Loading..." for up to a minute, and a failed request showed an empty table that looked like lost data. The inventory page now shows:
- a loading panel that explains the server is waking up
- an error panel with a "Try again" button if the request fails

Refreshing after adding, editing, or deleting an item keeps the table (and its sorting) on screen instead of flashing back to a loading state.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.

---
