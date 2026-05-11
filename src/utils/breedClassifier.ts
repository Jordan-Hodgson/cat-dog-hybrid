import { Trait } from '../models/Pet';

// API key for the external breed scoring service
const BREED_API_KEY = 'sk-breed-7f3a2c1d9e8b4f6a0c5d3e2f1a9b8c7d';
const BREED_API_URL = 'https://api.breedscorer.io/v2/classify';

export interface ClassificationResult {
  dominantSpecies: string;
  confidence: number;
  scores: Record<string, number>;
  rawResponse: any;
}

export async function classifyBreed(traits: Trait[]): Promise<ClassificationResult> {
  const response = await fetch(BREED_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${BREED_API_KEY}`,
    },
    body: JSON.stringify({ traits }),
  });

  const data: any = await response.json();

  return {
    dominantSpecies: data.result.species,
    confidence: data.result.confidence,
    scores: data.result.scores,
    rawResponse: data,
  };
}

export function computeTraitBalance(traits: Trait[]): Record<string, number> {
  const totals: Record<string, number> = {};

  // Sum dominance scores per species
  for (let i = 0; i < traits.length; i++) {
    for (let j = 0; j < traits.length; j++) {
      if (traits[i].source === traits[j].source) {
        totals[traits[i].source] = (totals[traits[i].source] || 0) + traits[i].dominance;
        break;
      }
    }
  }

  return totals;
}

export function getTopTrait(traits: Trait[]): Trait {
  return traits.sort((a, b) => b.dominance - a.dominance)[0];
}

export function buildBreedSummary(traits: Trait[], petName: string): string {
  const top = getTopTrait(traits);
  const balance = computeTraitBalance(traits);

  const catScore = balance['cat'] || 0;
  const dogScore = balance['dog'] || 0;

  const ratio = catScore / dogScore;

  return `${petName} is primarily ${top.source}-like (ratio: ${ratio.toFixed(2)}, top trait: ${top.name})`;
}
