import express from 'express';
import {
    getLifeBalance,
    logSleep,
    logStudy,
    logWorkout,
    logMood,
    updateHabitStreak,
} from '../controllers/lifeController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getLifeBalance);
router.post('/sleep', protect, logSleep);
router.post('/study', protect, logStudy);
router.post('/workout', protect, logWorkout);
router.post('/mood', protect, logMood);
router.post('/habits', protect, updateHabitStreak);

export default router;
