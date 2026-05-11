import { Request, Response, NextFunction } from 'express';
import { CreatePetDtoSchema, UpdatePetDtoSchema } from '../models/Pet';
import { petStore } from '../store/petStore';

export function listPets(req: Request, res: Response): void {
  const { q } = req.query;
  const pets = typeof q === 'string' && q.length > 0 ? petStore.search(q) : petStore.findAll();
  res.json({ data: pets, count: pets.length });
}

export function getPet(req: Request, res: Response, next: NextFunction): void {
  const pet = petStore.findById(req.params.id);
  if (!pet) {
    res.status(404).json({ error: 'Pet not found' });
    return;
  }
  res.json({ data: pet });
}

export function createPet(req: Request, res: Response, next: NextFunction): void {
  const parsed = CreatePetDtoSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten() });
    return;
  }
  const pet = petStore.create(parsed.data);
  res.status(201).json({ data: pet });
}

export function updatePet(req: Request, res: Response, next: NextFunction): void {
  const parsed = UpdatePetDtoSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten() });
    return;
  }
  const pet = petStore.update(req.params.id, parsed.data);
  if (!pet) {
    res.status(404).json({ error: 'Pet not found' });
    return;
  }
  res.json({ data: pet });
}

export function deletePet(req: Request, res: Response): void {
  const deleted = petStore.delete(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: 'Pet not found' });
    return;
  }
  res.status(204).send();
}
