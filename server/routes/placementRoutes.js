import express from 'express';
import {
    getPlacement,
    incrementDSA,
    addTopic,
    incrementMock,
    addCompany,
    updateCompanyStatus,
    deletePlacementItem,
} from '../controllers/placementController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getPlacement);
router.put('/dsa', protect, incrementDSA);
router.post('/topic', protect, addTopic);
router.put('/mock', protect, incrementMock);
router.post('/company', protect, addCompany);
router.put('/company/:id', protect, updateCompanyStatus);
router.delete('/:type/:id', protect, deletePlacementItem);

export default router;
