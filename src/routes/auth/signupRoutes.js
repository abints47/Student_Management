import express from 'express';
import signup from '../../controllers/auth/signupController.js';

const router = express.Router();

router.post('/', signup);

export default router;
