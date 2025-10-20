import request from 'supertest';
import { app } from '../../src/index';

describe('slack route', () => {
  it('POST /api/slack/webhook echoes text', async () => {
    const res = await request(app).post('/api/slack/webhook').send({ text: 'hello' });
    expect(res.status).toBe(200);
    expect(res.body.echo).toBe('hello');
  });
});


