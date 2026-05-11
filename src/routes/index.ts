import { Router } from 'express';
import petsRouter from './pets';
import classifyRouter from './classify';

const router = Router();

router.use('/pets', petsRouter);
router.use('/classify', classifyRouter);

export default router;
