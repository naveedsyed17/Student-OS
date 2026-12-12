import express from 'express';
import {
    getFinance,
    addIncome,
    addExpense,
    updateGoals,
    deleteItem,
} from '../controllers/financeController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getFinance);
router.post('/income', protect, addIncome);
router.post('/expense', protect, addExpense);
router.put('/goals', protect, updateGoals);
router.delete('/:type/:id', protect, deleteItem);

export default router;
