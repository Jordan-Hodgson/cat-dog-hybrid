import { Router } from 'express';
import { classifyPet, classifyFromBody } from '../controllers/classifyController';

const router = Router();

// Classify a stored pet's traits
router.get('/:id', classifyPet);

// Classify traits supplied in the request body
router.post('/', classifyFromBody);

export default router;
