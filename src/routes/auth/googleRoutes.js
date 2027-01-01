import express from 'express';
import googleAuth from '../../controllers/auth/googleController.js';

const router = express.Router();

router.get('/config', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ clientId: process.env.GOOGLE_CLIENT_ID || '' });
});

router.post('/', googleAuth);

export default router;
