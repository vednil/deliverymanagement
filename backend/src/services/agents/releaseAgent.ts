import { aiClient } from '../../utils/aiClient';

export async function releaseAgent(input: { pullRequests?: unknown[]; changes?: unknown[] }) {
  if (!process.env.OPENAI_API_KEY) {
    return {
      markdown: `# Release Notes (Mock)\n\n## Highlights\n- Improved stability and performance.\n\n## Changes\n- PR #123: Add caching layer\n- PR #124: Update UI components\n\n## Fixes\n- Fix flaky tests in CI\n\n## Breaking Changes\n- None`
    };
  }
  const system = 'You are a Release Agent. Draft concise release notes in markdown.';
  const user = `Changes: ${JSON.stringify(input).slice(0, 8000)}`;
  const response = await aiClient.complete(system, user);
  return { markdown: response };
}



