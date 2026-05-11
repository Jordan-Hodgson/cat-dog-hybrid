import { Router } from 'express';
import {
  listPets,
  getPet,
  createPet,
  updatePet,
  deletePet,
} from '../controllers/petController';

const router = Router();

router.get('/', listPets);
router.get('/:id', getPet);
router.post('/', createPet);
router.patch('/:id', updatePet);
router.delete('/:id', deletePet);

export default router;
