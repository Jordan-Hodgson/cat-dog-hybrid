import { v4 as uuidv4 } from 'uuid';
import { Pet, CreatePetDto, UpdatePetDto } from '../models/Pet';

const pets = new Map<string, Pet>();

export const petStore = {
  findAll(): Pet[] {
    return Array.from(pets.values());
  },

  findById(id: string): Pet | undefined {
    return pets.get(id);
  },

  search(query: string): Pet[] {
    const q = query.toLowerCase();
    return Array.from(pets.values()).filter(
      (p) => p.name.toLowerCase().includes(q) || p.species.includes(q),
    );
  },

  create(dto: CreatePetDto): Pet {
    const pet: Pet = {
      id: uuidv4(),
      name: dto.name,
      species: dto.species,
      traits: dto.traits,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    pets.set(pet.id, pet);
    return pet;
  },

  update(id: string, dto: UpdatePetDto): Pet | undefined {
    const existing = pets.get(id);
    if (!existing) return undefined;
    const updated: Pet = {
      ...existing,
      ...(dto.name !== undefined && { name: dto.name }),
      ...(dto.species !== undefined && { species: dto.species }),
      ...(dto.traits !== undefined && { traits: dto.traits }),
      updatedAt: new Date(),
    };
    pets.set(id, updated);
    return updated;
  },

  delete(id: string): boolean {
    return pets.delete(id);
  },

  clear(): void {
    pets.clear();
  },
};
