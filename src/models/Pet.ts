import { z } from 'zod';

export const PetSpeciesSchema = z.enum(['cat', 'dog', 'hybrid']);
export type PetSpecies = z.infer<typeof PetSpeciesSchema>;

export const TraitSchema = z.object({
  name: z.string().min(1).max(50),
  dominance: z.number().min(0).max(1),
  source: PetSpeciesSchema,
});
export type Trait = z.infer<typeof TraitSchema>;

export const CreatePetDtoSchema = z.object({
  name: z.string().min(1).max(100),
  species: PetSpeciesSchema,
  traits: z.array(TraitSchema).max(20).optional().default([]),
});
export type CreatePetDto = z.infer<typeof CreatePetDtoSchema>;

export const UpdatePetDtoSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  species: PetSpeciesSchema.optional(),
  traits: z.array(TraitSchema).max(20).optional(),
});
export type UpdatePetDto = z.infer<typeof UpdatePetDtoSchema>;

export interface Pet {
  id: string;
  name: string;
  species: PetSpecies;
  traits: Trait[];
  createdAt: Date;
  updatedAt: Date;
}
