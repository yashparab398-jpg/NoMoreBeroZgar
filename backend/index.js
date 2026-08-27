import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";

import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js";
import companyRoute from "./routes/company.route.js";
import jobRoute from "./routes/job.route.js";
import applicationRoute from "./routes/application.route.js";
import messageRoute from "./routes/message.route.js";

dotenv.config({});

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

const onlineUsers = new Map();

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join", (userId) => {
    onlineUsers.set(userId.toString(), socket.id);
    io.emit("onlineUsers", Array.from(onlineUsers.keys()));
  });

  // SEND MESSAGE
  socket.on("sendMessage", ({ senderId, receiverId, message, _id }) => {
    const receiverSocketId = onlineUsers.get(receiverId.toString());

    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", {
        _id,
        senderId,
        receiverId,
        message,
        status: "delivered",
      });
    }
  });

  // DELIVERED
  socket.on("messageDelivered", ({ messageId, senderId }) => {
    const senderSocketId = onlineUsers.get(senderId.toString());

    if (senderSocketId) {
      io.to(senderSocketId).emit("messageDelivered", messageId);
    }
  });

  // SEEN
  socket.on("markSeen", ({ messageId, senderId }) => {
    const senderSocketId = onlineUsers.get(senderId.toString());

    if (senderSocketId) {
      io.to(senderSocketId).emit("messageSeen", messageId);
    }
  });

  // TYPING
  socket.on("typing", ({ senderId, receiverId }) => {
    const receiverSocketId = onlineUsers.get(receiverId.toString());
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("typing", senderId);
    }
  });

  socket.on("stopTyping", ({ senderId, receiverId }) => {
    const receiverSocketId = onlineUsers.get(receiverId.toString());
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("stopTyping", senderId);
    }
  });

  socket.on("disconnect", () => {
    for (let [userId, socketId] of onlineUsers.entries()) {
      if (socketId === socket.id) {
        onlineUsers.delete(userId);
        break;
      }
    }
    io.emit("onlineUsers", Array.from(onlineUsers.keys()));
  });
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use("/api/v1/user", userRoute);
app.use("/api/v1/company", companyRoute);
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/application", applicationRoute);
app.use("/api/v1/message", messageRoute);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  connectDB();
  console.log(`Server running at port ${PORT}`);
});

export { io, onlineUsers };