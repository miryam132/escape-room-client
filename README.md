## Web Link - https://escape-room-client.onrender.com
# Admin - Email: admin@escape-room.com | Password: securepassword

# Mysteria – Escape Rooms

A React application for escape rooms: players solve puzzles within images of the rooms, while the administrator creates rooms and interactive points (hotspots).

## Running the Project

```bash
npm install
npm run dev      # Development server
npm test         # Tests (Vitest)
npm run lint     # ESLint
npm run format   # Prettier
npm run build    # Type checking + Build
```

## Technologies

React 19, TypeScript, Vite, React Router, TanStack Query, React Hook Form + Zod.
The site is in Hebrew and supports RTL (Right-to-Left) layout.

## Structure

```
src/
app/          Router (with lazy loading) and queryClient
components/   Shared components and game-specific components
features/     admin · auth · game · home · rooms
hooks/        React Query hooks (rooms, game, users)
api/          Server requests (fetch + error handling + token management)
lib/          Pure functions (e.g., time formatting, circle detection)
```

## Connecting to the Server

The client communicates with [escape-room-server](https://github.com/miryam132/escape-room-server).

1. Run the server (refer to its README). The client's URL (e.g., `http://localhost:5173`) must be included in the server's `CORS_ORIGINS` configuration.
2. You can specify a different server URL in the `.env` file (see `.env.example`). The default is `http://localhost:3000/api`.
3. The server's demo data (`npm run db:seed`) references the image `http://localhost:5173/images/detective-office.png`;
therefore, the file is located in `public/images/`.

Everything on the server requires authentication (except for registration and login); consequently, the room catalog also requires authentication.
The token is stored in `sessionStorage`. The administrator is created exclusively on the server side (`npm run admin:create`); registration always creates a player.

## What is still missing on the server

"Forgot Password" functionality (requires an email service).
The client already makes calls to these endpoints—see [docs/SERVER-ENDPOINTS.md](docs/SERVER-ENDPOINTS.md).

## Gameplay Flow

The entire game is managed on the server: progress tracking, answer verification (the client never knows the correct answer), locking of points,
and hints. Time is tracked based on the game's `startedAt` timestamp on the server, so refreshing the page does not reset it.
