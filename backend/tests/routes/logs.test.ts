import request from 'supertest';
import { app } from '../../src/index';

describe('agent logs route', () => {
  it('collects a log after agent call', async () => {
    await request(app).post('/api/agents/risks').send({ issues: [] }).expect(200);
    const res = await request(app).get('/api/agents/logs').expect(200);
    expect(Array.isArray(res.body.logs)).toBe(true);
  });
});

