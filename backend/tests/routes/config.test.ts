import request from 'supertest';
import { app } from '../../src/index';

describe('config route', () => {
  it('GET /api/config returns integration states', async () => {
    const res = await request(app).get('/api/config');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('vectorDb');
  });
});


