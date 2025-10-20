import { aiClient } from '../../utils/aiClient';

export async function riskAgent(input: { issues?: unknown[]; blockers?: unknown[] }) {
  if (!process.env.OPENAI_API_KEY) {
    return {
      risks: [
        { id: 'R-1', title: 'Unreviewed PR backlog growing', severity: 'medium', owner: 'eng', mitigation: 'Expand reviewer pool' },
        { id: 'R-2', title: 'CI flakiness on macOS runners', severity: 'low', owner: 'devex', mitigation: 'Pin versions; rerun retry' }
      ]
    };
  }
  const system = 'You are an Incident & Risk Agent. Identify and rate risks low/medium/high.';
  const user = `Context: ${JSON.stringify(input).slice(0, 8000)}`;
  const response = await aiClient.complete(system, user);
  return { risks: response };
}



