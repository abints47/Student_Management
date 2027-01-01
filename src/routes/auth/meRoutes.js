const express = require('express');
const getMe = require('../../controllers/auth/meController');
const { protect } = require('../../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getMe);

module.exports = router;
