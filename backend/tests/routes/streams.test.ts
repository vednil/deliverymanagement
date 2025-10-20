import request from 'supertest';
import { app } from '../../src/index';

describe('streams routes', () => {
  it('lists streams', async () => {
    const res = await request(app).get('/api/streams');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.streams)).toBe(true);
  });

  it('summary and risks endpoints respond', async () => {
    const s = await request(app).post('/api/streams/feature/summary');
    expect(s.status).toBe(200);
    const r = await request(app).post('/api/streams/support/risks');
    expect(r.status).toBe(200);
  });
});

