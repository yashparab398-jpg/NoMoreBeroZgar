import { io } from "socket.io-client";

const URL = "http://localhost:8000";

export const socket = io(URL, {
  transports: ["websocket"], // 🔥 force connection
  withCredentials: true,
});

socket.on("connect", () => {
  console.log("✅ Socket connected:", socket.id);
});

socket.on("connect_error", (err) => {
  console.error("❌ Socket error:", err.message);
});