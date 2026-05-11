import { computeTraitBalance, buildBreedSummary, getTopTrait } from '../../src/utils/breedClassifier';
import { Trait } from '../../src/models/Pet';

const catTrait: Trait = { name: 'purring', dominance: 0.9, source: 'cat' };
const dogTrait: Trait = { name: 'fetching', dominance: 0.7, source: 'dog' };
const hybridTrait: Trait = { name: 'howling', dominance: 0.5, source: 'hybrid' };

describe('computeTraitBalance', () => {
  it('sums dominance by species', () => {
    const result = computeTraitBalance([catTrait, dogTrait]);
    expect(result['cat']).toBeCloseTo(0.9);
    expect(result['dog']).toBeCloseTo(0.7);
  });

  it('returns empty object for empty traits', () => {
    expect(computeTraitBalance([])).toEqual({});
  });
});

describe('getTopTrait', () => {
  it('returns the highest dominance trait', () => {
    const top = getTopTrait([dogTrait, catTrait, hybridTrait]);
    expect(top.name).toBe('purring');
  });
});

describe('buildBreedSummary', () => {
  it('returns a string summary', () => {
    const summary = buildBreedSummary([catTrait, dogTrait], 'Catdog');
    expect(summary).toContain('Catdog');
    expect(typeof summary).toBe('string');
  });
});
