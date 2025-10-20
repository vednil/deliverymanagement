import { deliveryOrchestrator } from '../../src/services/agents/deliveryOrchestrator';

describe('deliveryOrchestrator', () => {
  it('returns structured mock when API key missing or JSON when present', async () => {
    const res: any = await deliveryOrchestrator({ issues: [], pullRequests: [] });
    expect(res.date).toMatch(/\d{4}-\d{2}-\d{2}/);
    // Accept either structured fields or raw string depending on env
    if (res.summary) {
      expect(typeof res.summary).toBe('string');
      expect(res.velocity).toBeDefined();
      expect(Array.isArray(res.risks)).toBe(true);
    } else {
      expect(typeof res.raw).toBe('string');
    }
  });
});



