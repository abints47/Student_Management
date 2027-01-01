const express = require('express');
const googleAuth = require('../../controllers/auth/googleController');

const router = express.Router();

// Expose the public client ID so the frontend does not hardcode it
router.get('/config', (req, res) => {
  res.json({ clientId: process.env.GOOGLE_CLIENT_ID || '' });
});

router.post('/', googleAuth);

module.exports = router;
