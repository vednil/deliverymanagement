import request from 'supertest';
import { app } from '../../src/index';

describe('portal routes', () => {
  it('returns team and roster', async () => {
    const res = await request(app).get('/api/portal/team');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.members)).toBe(true);
    expect(res.body.l3Roster).toBeDefined();
  });

  it('returns capacity', async () => {
    const res = await request(app).get('/api/portal/capacity?days=14');
    expect(res.status).toBe(200);
    expect(typeof res.body.totalHours).toBe('number');
  });

  it('returns releases and initiatives', async () => {
    const res = await request(app).get('/api/portal/releases');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.releases)).toBe(true);
  });

  it('returns servers/sites', async () => {
    const res = await request(app).get('/api/portal/servers');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.sites)).toBe(true);
  });
});

