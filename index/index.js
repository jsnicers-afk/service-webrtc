import express from "express";
import { WebSocketServer } from "ws";
import cors from "cors";

const PORT = process.env.PORT || 3000;

const app = express();
app.use(cors());
app.use(express.json());

// Простий маршрут для перевірки
app.get("/", (req, res) => {
  res.send("✅ Shataza WebSocket Server is running!");
});

const server = app.listen(PORT, () => {
  console.log(`🚀 Server started on port ${PORT}`);
});

// --- WebSocket ---
const wss = new WebSocketServer({ server });

wss.on("connection", (ws, req) => {
  console.log("🟢 New WebSocket connection");

  ws.on("message", (msg) => {
    console.log("📩 Received:", msg.toString());
    // Розсилка іншим клієнтам
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === ws.OPEN) {
        client.send(msg.toString());
      }
    });
  });

  ws.on("close", () => {
    console.log("🔴 Client disconnected");
  });
});
