import { Server } from 'socket.io';

let io = null;

export function initSocket(server) {
  io = new Server(server, { cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173' } });

  io.on('connection', (socket) => {
    socket.on('focus:start', ({ minutes }) => {
      socket.join('focus');
      io.to('focus').emit('focus:started', { minutes, at: Date.now() });
    });

    socket.on('focus:tick', ({ remaining }) => {
      io.to('focus').emit('focus:tick', { remaining });
    });

    socket.on('focus:end', () => {
      io.to('focus').emit('focus:ended', { at: Date.now() });
    });
  });
}

export function getIO() { return io; }
