import express from 'express';
import {
    getAcademic,
    addDailyLog,
    toggleDailyLog,
    addEvent,
    addAssignment,
    toggleAssignment,
    updateSemesterGoal,
    addSubject,
    updateSubjectAttendance,
    deleteAcademicItem,
} from '../controllers/academicController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getAcademic);
router.post('/dailylog', protect, addDailyLog);
router.put('/dailylog/:id', protect, toggleDailyLog);
router.post('/event', protect, addEvent);
router.post('/assignment', protect, addAssignment);
router.put('/assignment/:id', protect, toggleAssignment);
router.put('/goal', protect, updateSemesterGoal);
router.post('/subject', protect, addSubject);
router.put('/subject/:id', protect, updateSubjectAttendance);
router.delete('/:type/:id', protect, deleteAcademicItem);

export default router;
