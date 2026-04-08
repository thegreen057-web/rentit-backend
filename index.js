const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const authRoutes = require("./routes/authRoutes");
const requestRoutes = require("./routes/requestRoutes");
const messageRoutes = require("./routes/messageRoutes");
const propertyRoutes = require('./routes/propertyRoutes');

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Middleware
app.use(cors());
app.use(express.json());
connectDB();
app.use('/api/properties', propertyRoutes);
app.use("/api", authRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/messages", messageRoutes);

app.get("/test", (req, res) => {
  res.send("Backend is working 🚀");
});

// Test Route
app.get("/", (req, res) => {
  res.send("RentIt Backend is Running 🚀");
});

// Server + Socket.IO
const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:4200",
    methods: ["GET", "POST"]
  }
});

// in-memory mapping userId -> socketId
const onlineUsers = {};

app.set('io', io);
app.set('onlineUsers', onlineUsers);

io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);

  socket.on('register', (userId) => {
    onlineUsers[userId] = socket.id;
    console.log('User registered online:', userId, socket.id);
  });

  socket.on('disconnect', () => {
    // remove disconnected socket from onlineUsers
    for (const [userId, sId] of Object.entries(onlineUsers)) {
      if (sId === socket.id) {
        delete onlineUsers[userId];
        break;
      }
    }
    console.log('Socket disconnected:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});