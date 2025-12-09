# TanStack Start Streaming Bug Reproduction

Minimal reproduction for [TanStack Router Issue #6045](https://github.com/TanStack/router/issues/6045): Streaming Server Functions Return Empty Response Body with @cloudflare/vite-plugin.

## The Bug

When using `@cloudflare/vite-plugin` with TanStack Start, streaming server functions (async generators) return empty response bodies during local development, despite the server executing correctly and yielding values.

## Expected Behavior

Client receives yielded values `{ count: 1 }`, `{ count: 2 }`, `{ count: 3 }`.

## Actual Behavior

- Server logs show correct execution: `[server] Starting stream`, `[server] Yielded 1`, etc.
- Client receives error: "Stream ended before first object"
- Response body is empty despite correct headers (`content-type: application/x-ndjson`)

## Reproduction Steps

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Start the dev server:
   ```bash
   pnpm dev
   ```

3. Open http://localhost:3000 in your browser

4. Click "Test Stream" button

5. Observe the error in the browser console and UI

## Key Files

- `src/routes/index.tsx` - Contains the streaming server function and test UI
- `vite.config.ts` - Vite configuration with TanStack Start + Cloudflare plugin
- `src/server.ts` - Server entry point with `defaultStreamHandler`

## Versions

- `@tanstack/react-start`: ^1.140.0
- `@tanstack/react-router`: ^1.140.0
- `@cloudflare/vite-plugin`: ^1.17.0
- `vite`: ^7.2.7
