import { aiClient } from '../../utils/aiClient';

export type DeliverySummaryInput = {
  issues?: unknown[];
  pullRequests?: unknown[];
  deployments?: unknown[];
  incidents?: unknown[];
  meetings?: unknown[];
};

export async function deliveryOrchestrator(input: DeliverySummaryInput) {
  const today = new Date().toISOString().slice(0, 10);

  if (!process.env.OPENAI_API_KEY) {
    return {
      date: today,
      summary:
        'Sample summary (mock): 12/20 planned completed. Two medium risks identified. Release on track pending #123 merge.',
      velocity: { completed: 12, planned: 20 },
      risks: [
        {
          id: 'R-1',
          title: 'Dependency API change may slip',
          severity: 'medium',
          owner: 'team-api',
          mitigation: 'Align with vendor and add feature flag'
        },
        {
          id: 'R-2',
          title: 'Test flakiness on e2e suite',
          severity: 'low',
          owner: 'qa',
          mitigation: 'Quarantine flaky tests; rerun on retry pipeline'
        }
      ],
      actions: [
        { title: 'Review high-risk PRs', assignee: 'eng-lead', dueDate: today },
        { title: 'Schedule demo with stakeholders', assignee: 'pm', dueDate: today }
      ]
    };
  }

  const system = 'You are the AI Delivery Orchestrator. Output concise JSON per schema.';
  const user = `Context: ${JSON.stringify(input).slice(0, 8000)}`;
  const response = await aiClient.complete(system, user);
  try {
    const parsed = JSON.parse(response);
    return parsed;
  } catch {
    return { date: today, raw: response };
  }
}



