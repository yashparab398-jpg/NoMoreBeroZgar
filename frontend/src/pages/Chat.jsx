import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import { socket } from "../socket";

let typingTimeout;

const Chat = () => {
  const { user } = useSelector((state) => state.auth);

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typing, setTyping] = useState(false);
  const [notification, setNotification] = useState(null);
  const [unreadCounts, setUnreadCounts] = useState({});

  const messagesEndRef = useRef();

  
  const playSound = () => {
    const audio = new Audio("/notification.mp3");
    audio.play().catch(() => {});
  };

  
  const formatTime = (time) => {
    const date = new Date(time);
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  
  const getDateLabel = (date) => {
    const msgDate = new Date(date);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (msgDate.toDateString() === today.toDateString()) return "Today";
    if (msgDate.toDateString() === yesterday.toDateString()) return "Yesterday";

    return msgDate.toLocaleDateString();
  };

  useEffect(() => {
    const enableSound = () => {
      const audio = new Audio("/notification.mp3");
      audio.play().catch(() => {});
      document.removeEventListener("click", enableSound);
    };
    document.addEventListener("click", enableSound);
  }, []);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/v1/user/all", {
        withCredentials: true,
      })
      .then((res) => setUsers(res.data.users));
  }, []);

  useEffect(() => {
    if (!user?._id) return;
    socket.emit("join", user._id);
  }, [user]);

  
  useEffect(() => {
    const handleMessage = (newMessage) => {
      if (newMessage.senderId === user._id) return;

      const fixedMessage = {
        ...newMessage,
        createdAt: newMessage.createdAt || new Date(),
      };

      setMessages((prev) => [...prev, fixedMessage]);

      playSound();

      setNotification(`New message: ${newMessage.message}`);
      setTimeout(() => setNotification(null), 3000);

      if (!selectedUser || selectedUser._id !== newMessage.senderId) {
        setUnreadCounts((prev) => ({
          ...prev,
          [newMessage.senderId]: (prev[newMessage.senderId] || 0) + 1,
        }));
      }

      socket.emit("messageDelivered", {
        messageId: newMessage._id,
        senderId: newMessage.senderId,
      });

      socket.emit("markSeen", {
        messageId: newMessage._id,
        senderId: newMessage.senderId,
      });
    };

    socket.off("newMessage");
    socket.on("newMessage", handleMessage);

    return () => socket.off("newMessage", handleMessage);
  }, [user, selectedUser]);

  
  useEffect(() => {
    socket.on("messageDelivered", (id) => {
      setMessages((prev) =>
        prev.map((m) => (m._id === id ? { ...m, status: "delivered" } : m))
      );
    });

    socket.on("messageSeen", (id) => {
      setMessages((prev) =>
        prev.map((m) => (m._id === id ? { ...m, status: "seen" } : m))
      );
    });

    return () => {
      socket.off("messageDelivered");
      socket.off("messageSeen");
    };
  }, []);

  useEffect(() => {
    socket.on("onlineUsers", setOnlineUsers);
    return () => socket.off("onlineUsers");
  }, []);

  useEffect(() => {
    socket.on("typing", () => setTyping(true));
    socket.on("stopTyping", () => setTyping(false));

    return () => {
      socket.off("typing");
      socket.off("stopTyping");
    };
  }, []);

  useEffect(() => {
    if (!selectedUser) return;

    axios
      .get(
        `http://localhost:8000/api/v1/message/${selectedUser._id}`,
        { withCredentials: true }
      )
      .then((res) => setMessages(res.data.messages));

    setUnreadCounts((prev) => ({
      ...prev,
      [selectedUser._id]: 0,
    }));
  }, [selectedUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // SEND MESSAGE
  const sendMessage = async () => {
    if (!message || !selectedUser) return;

    const newMsg = {
      _id: Date.now().toString(),
      senderId: user._id,
      receiverId: selectedUser._id,
      message,
      status: "sent",
      createdAt: new Date(),
    };

    await axios.post(
      "http://localhost:8000/api/v1/message/send",
      {
        receiverId: selectedUser._id,
        message,
      },
      { withCredentials: true }
    );

    setMessages((prev) => [...prev, newMsg]);
    socket.emit("sendMessage", newMsg);
    setMessage("");
  };

  const handleTyping = (e) => {
    setMessage(e.target.value);

    socket.emit("typing", {
      senderId: user._id,
      receiverId: selectedUser?._id,
    });

    clearTimeout(typingTimeout);

    typingTimeout = setTimeout(() => {
      socket.emit("stopTyping", {
        senderId: user._id,
        receiverId: selectedUser?._id,
      });
    }, 1500);
  };

  let lastDate = null;

  return (
    <div className="h-screen flex bg-slate-900 text-white">

      {notification && (
        <div className="fixed top-5 right-5 bg-indigo-600 px-4 py-2 rounded-xl shadow-xl">
          {notification}
        </div>
      )}

      {/* SIDEBAR */}
      <div className="w-1/4 bg-gradient-to-b from-white/90 to-purple-100/80 backdrop-blur-xl text-black border-r shadow-xl flex flex-col">

        <div className="p-4 bg-gradient-to-r from-purple-800 via-indigo-800 to-purple-700 text-white font-bold text-lg shadow-md">
          Chats
        </div>

        <div className="p-4 flex-1 overflow-y-auto">
          {users.map((u) => (
            <div
              key={u._id}
              onClick={() => setSelectedUser(u)}
              className="flex justify-between items-center mb-3 cursor-pointer group"
            >
              <div className="flex flex-col flex-1">
                <div className="bg-white/50 backdrop-blur-md px-4 py-3 rounded-xl border border-white/40 shadow-md 
                                transition-all duration-300 
                                group-hover:scale-[1.03] group-hover:bg-purple-200/60">
                  <span className="font-semibold text-gray-800">
                    {u.fullname}
                  </span>
                </div>

                {onlineUsers.includes(u._id) && (
                  <span className="text-green-600 text-xs mt-1 ml-2">
                    ● Online
                  </span>
                )}
              </div>

              {unreadCounts[u._id] > 0 && (
                <span className="bg-red-500 text-white px-2 py-1 text-xs rounded-full ml-2 shadow">
                  {unreadCounts[u._id]}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="p-3 text-center text-xs bg-gradient-to-r from-indigo-900 to-purple-900 text-white">
          Yash & Steve Company © {new Date().getFullYear()}
          <br />
          All rights reserved
        </div>
      </div>

      {/* CHAT */}
      <div className="flex-1 flex flex-col bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-800">

        <div className="p-4 bg-gradient-to-r from-violet-600 via-purple-500 to-pink-500 shadow-lg">
          <div className="bg-white/20 backdrop-blur-md rounded-xl px-4 py-2 inline-block text-white font-semibold">
            {selectedUser?.fullname || "Select a chat"}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">

          {messages.map((msg, i) => {
            const msgDate = msg.createdAt ? new Date(msg.createdAt) : new Date();
            const currentDate = msgDate.toDateString();
            const showDate = currentDate !== lastDate;
            lastDate = currentDate;

            return (
              <React.Fragment key={i}>

                {showDate && (
                  <div className="text-center text-xs text-gray-300 my-3">
                    {getDateLabel(msgDate)}
                  </div>
                )}

                <div className={`mb-2 flex ${msg.senderId === user._id ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`p-2 rounded-lg max-w-xs ${
                      msg.senderId === user._id
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 text-black"
                    }`}
                  >
                    {msg.message}

                    <div className="text-[10px] mt-1 flex justify-between opacity-70">
                      <span>{formatTime(msg.createdAt || new Date())}</span>

                      {msg.senderId === user._id && (
                        <span>
                          {msg.status === "sent" && "✓"}
                          {msg.status === "delivered" && "✓✓"}
                          {msg.status === "seen" && "✓✓"}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </React.Fragment>
            );
          })}

          {typing && (
            <p className="text-sm text-gray-300 italic">Typing...</p>
          )}

          <div ref={messagesEndRef}></div>
        </div>

        {selectedUser && (
          <div className="p-4 flex gap-2 border-t border-white/10">
            <input
              type="text"
              value={message}
              onChange={handleTyping}
              className="flex-1 p-2 rounded-lg bg-white/10 border border-white/20 text-white"
            />
            <button
              onClick={sendMessage}
              className="px-4 py-2 bg-purple-600 rounded-lg hover:bg-purple-700"
            >
              Send
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;