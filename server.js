const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
app.get('/', (req, res) => res.send('ClearPair relay running'));
io.on('connection', (socket) => {
  socket.on('join', (room) => { socket.join(room); });
  socket.on('audio-chunk', (data) => {
    if (data && data.room) {
      socket.to(data.room).emit('audio-chunk', data);
    } else {
      socket.broadcast.emit('audio-chunk', data);
    }
  });
});
server.listen(process.env.PORT || 3000);
