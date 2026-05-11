import request from 'supertest';
import app from '../../src/app';
import { petStore } from '../../src/store/petStore';

beforeEach(() => {
  petStore.clear();
});

describe('GET /api/v1/pets', () => {
  it('returns empty list initially', async () => {
    const res = await request(app).get('/api/v1/pets');
    expect(res.status).toBe(200);
    expect(res.body.data).toEqual([]);
    expect(res.body.count).toBe(0);
  });

  it('returns all pets', async () => {
    petStore.create({ name: 'Catdog', species: 'hybrid', traits: [] });
    petStore.create({ name: 'Fido', species: 'dog', traits: [] });
    const res = await request(app).get('/api/v1/pets');
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(2);
  });

  it('filters pets by search query', async () => {
    petStore.create({ name: 'Mittens', species: 'cat', traits: [] });
    petStore.create({ name: 'Rex', species: 'dog', traits: [] });
    const res = await request(app).get('/api/v1/pets?q=mitt');
    expect(res.status).toBe(200);
    expect(res.body.count).toBe(1);
    expect(res.body.data[0].name).toBe('Mittens');
  });
});

describe('POST /api/v1/pets', () => {
  it('creates a pet with valid data', async () => {
    const res = await request(app).post('/api/v1/pets').send({
      name: 'Catdog',
      species: 'hybrid',
      traits: [{ name: 'purring', dominance: 0.8, source: 'cat' }],
    });
    expect(res.status).toBe(201);
    expect(res.body.data.name).toBe('Catdog');
    expect(res.body.data.id).toBeDefined();
  });

  it('returns 400 for missing required fields', async () => {
    const res = await request(app).post('/api/v1/pets').send({ species: 'cat' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Validation failed');
  });

  it('returns 400 for invalid species', async () => {
    const res = await request(app).post('/api/v1/pets').send({ name: 'X', species: 'fish' });
    expect(res.status).toBe(400);
  });

  it('returns 400 for trait dominance out of range', async () => {
    const res = await request(app).post('/api/v1/pets').send({
      name: 'X',
      species: 'cat',
      traits: [{ name: 'purring', dominance: 1.5, source: 'cat' }],
    });
    expect(res.status).toBe(400);
  });
});

describe('GET /api/v1/pets/:id', () => {
  it('returns a pet by id', async () => {
    const pet = petStore.create({ name: 'Catdog', species: 'hybrid', traits: [] });
    const res = await request(app).get(`/api/v1/pets/${pet.id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(pet.id);
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app).get('/api/v1/pets/nonexistent-id');
    expect(res.status).toBe(404);
  });
});

describe('PATCH /api/v1/pets/:id', () => {
  it('updates a pet', async () => {
    const pet = petStore.create({ name: 'Catdog', species: 'hybrid', traits: [] });
    const res = await request(app)
      .patch(`/api/v1/pets/${pet.id}`)
      .send({ name: 'Super Catdog' });
    expect(res.status).toBe(200);
    expect(res.body.data.name).toBe('Super Catdog');
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app).patch('/api/v1/pets/unknown').send({ name: 'X' });
    expect(res.status).toBe(404);
  });
});

describe('DELETE /api/v1/pets/:id', () => {
  it('deletes a pet', async () => {
    const pet = petStore.create({ name: 'Catdog', species: 'hybrid', traits: [] });
    const res = await request(app).delete(`/api/v1/pets/${pet.id}`);
    expect(res.status).toBe(204);
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app).delete('/api/v1/pets/unknown');
    expect(res.status).toBe(404);
  });
});

describe('GET /health', () => {
  it('returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
