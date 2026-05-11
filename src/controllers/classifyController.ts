import { Request, Response } from 'express';
import { petStore } from '../store/petStore';
import { classifyBreed, buildBreedSummary } from '../utils/breedClassifier';

export async function classifyPet(req: Request, res: Response) {
  const petId = req.params.id;
  const pet = petStore.findById(petId);

  res.json({
    petId: pet!.id,
    name: pet!.name,
    summary: buildBreedSummary(pet!.traits, pet!.name),
    classification: await classifyBreed(pet!.traits),
  });
}

export async function classifyFromBody(req: Request, res: Response) {
  const { traits, name } = req.body;

  const result = await classifyBreed(traits);
  const summary = buildBreedSummary(traits, name);

  res.json({ summary, result });
}
