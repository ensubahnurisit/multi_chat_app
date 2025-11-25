const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = 3000;

// Serve frontend files
app.use(express.static('public'));

// Keep track of online users
let onlineUsers = {};

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // When a user joins with a username
  socket.on('join', (username) => {
    onlineUsers[socket.id] = username;
    io.emit('online-users', Object.values(onlineUsers));
  });

  // Handle chat messages
  socket.on('chat-message', (msg) => {
    const username = onlineUsers[socket.id] || 'Unknown';
    io.emit('chat-message', { username, msg });
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    delete onlineUsers[socket.id];
    io.emit('online-users', Object.values(onlineUsers));
    console.log('A user disconnected:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
