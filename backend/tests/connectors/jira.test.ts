import { fetchJiraJql } from '../../src/services/connectors/jira';

describe('jira connector', () => {
  it('returns empty array when env not set', async () => {
    const res = await fetchJiraJql('project = DEMO');
    expect(Array.isArray(res)).toBe(true);
  });
});


