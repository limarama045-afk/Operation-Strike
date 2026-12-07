const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

io.on('connection', (socket) => {
  console.log('Jogador entrou! ID:', socket.id);

  socket.on('disconnect', () => {
    console.log('Jogador saiu:', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
  console.log('Servidor rodando na porta ' + PORT);
});
