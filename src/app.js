import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import studentRoutes from './routes/studentRoutes.js';
import loginRoutes from './routes/auth/loginRoutes.js';
import signupRoutes from './routes/auth/signupRoutes.js';
import googleRoutes from './routes/auth/googleRoutes.js';
import meRoutes from './routes/auth/meRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

export default app;
