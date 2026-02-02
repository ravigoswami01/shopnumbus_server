import { Server } from 'socket.io';

export const initSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: 'http://localhost:5173', 
      methods: ['GET', 'POST'],
    },
    pingTimeout: 60000,  
  });

  io.on('connection', (socket) => {
    console.log('⚡ New client connected:', socket.id);

     socket.on('joinRoom', (roomId) => {
      socket.join(roomId);
      console.log(`User ${socket.id} joined room ${roomId}`);
    });

    socket.on('chat message', ({ roomId, message }) => {
      io.to(roomId).emit('chat message', message);
    });

    socket.on('disconnect', () => {
      console.log('❌ Client disconnected:', socket.id);
    });
  });

  return io;
};
