import http from "http";
import { WebSocketServer } from "ws";

const port = process.env.PORT ? parseInt(process.env.PORT) : 8080;

// a simple http server that can also be used to upgrade to ws
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("WebSocket server running\n");
});

// attach websocket server to the same http server
const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  console.log("client connected");

  // echo incoming messages back to the sender
  ws.on("message", (message) => {
    const text = message.toString();
    console.log("received:", text);
    ws.send(`you said: ${text}`);
  });

  ws.on("close", () => {
    console.log("client disconnected");
  });

  ws.send("welcome to the websocket server!");
});

server.listen(port, () => {
  console.log(`listening on http://localhost:${port}`);
});
