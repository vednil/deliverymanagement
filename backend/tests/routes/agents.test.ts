import request from 'supertest';
import { app } from '../../src/index';

describe('agents routes', () => {
  it('POST /api/agents/summarize returns 200', async () => {
    const res = await request(app).post('/api/agents/summarize').send({ issues: [] });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('date');
  });
});


