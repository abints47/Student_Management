const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const connectDB = require('./config/db');
const studentRoutes = require('./routes/StudentRoutes');
const LoginRoutes = require('./routes/LoginRoutes');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/students', studentRoutes);


app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'API is running!' });
});

app.get('/login',(req,res)=>{
  res.sendFile(path.join(__dirname, 'public/login-page','index.html'));
})

app.get('/signup',(req,res)=>{
  res.sendFile(path.join(__dirname, 'public/signup-page','index.html'));
})

const PORT = process.env.PORT ;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});