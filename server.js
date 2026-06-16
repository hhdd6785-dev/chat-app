const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    socket.on('join', (username) => {
        socket.username = username;
        io.emit('chat message', { 
            username: 'Sistem', 
            text: `${username} bergabung.` 
        });
    });

    socket.on('chat message', (msg) => {
        io.emit('chat message', { 
            username: socket.username || 'Anonim', 
            text: msg 
        });
    });

    socket.on('disconnect', () => {
        if (socket.username) {
            io.emit('chat message', { 
                username: 'Sistem', 
                text: `${socket.username} keluar.` 
            });
        }
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Backend aktif di port ${PORT}`);
});