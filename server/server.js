const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const db = require('mongoose');
const { log } = require('console');
const app = express();
const dbUrl = `mongodb+srv://parthakeerthika:zvT1iMw1ySss0L9t@cluster0.spfdf.mongodb.net/chatbot`

db.connect(dbUrl).then((result)=>{
  console.log('db runnning')
}).catch((err)=>{
  console.log(err)
})

const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST']
  }
});

app.use(cors({
  origin: 'http://localhost:4200'
}));

io.on('connection', (socket) => {
  console.log('A user connected');
});




const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
