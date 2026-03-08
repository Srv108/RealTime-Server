# RealTime-Server

Simple TypeScript WebSocket server using `ws`.

## Setup

```bash
npm install
```

Dependencies include:
- ws (WebSocket implementation)
- typescript, ts-node, nodemon (dev)
- eslint & prettier for linting/formatting

## Scripts

- `npm run start` - launch server with `ts-node`.
- `npm run dev` - start with `nodemon` for live reload during development.
- `npm run lint` / `lint:fix` / `format` for code quality.

## Usage

1. Start the server: `npm run dev` or `npm run start`.
2. Connect from a client (browser or Node):
   ```js
   const ws = new WebSocket("ws://localhost:8080");
   ws.onmessage = (evt) => console.log(evt.data);
   ws.onopen = () => ws.send("hello");
   ```

3. Server echoes received messages back to the client.

---

This is just a minimal starting point; add authentication, rooms, etc. as needed.