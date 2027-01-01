const express = require('express');
const cors = require('cors');
const path = require('path');

const studentRoutes = require('./routes/studentRoutes');
const loginRoutes = require('./routes/auth/loginRoutes');
const signupRoutes = require('./routes/auth/signupRoutes');
const googleRoutes = require('./routes/auth/googleRoutes');
const meRoutes = require('./routes/auth/meRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/api/students', studentRoutes);
app.use('/api/auth/login', loginRoutes);
app.use('/api/auth/signup', signupRoutes);
app.use('/api/auth/google', googleRoutes);
app.use('/api/auth/me', meRoutes);

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'API is running!' });
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'auth', 'login', 'index.html'));
});

app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'auth', 'signup', 'index.html'));
});


app.use(notFound);
app.use(errorHandler);

module.exports = app;
