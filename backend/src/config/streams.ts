import fs from 'node:fs';
import path from 'node:path';

export type StreamConfig = {
  key: string; // e.g., feature, support, devops, release
  name: string; // display name
  jira?: { jql: string };
  github?: { repos?: string[]; labels?: string[] };
};

export function loadStreams(): StreamConfig[] {
  const candidates = [
    path.join(process.cwd(), 'backend', 'streams.json'),
    path.join(process.cwd(), 'streams.json')
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      try {
        const raw = JSON.parse(fs.readFileSync(p, 'utf-8'));
        if (Array.isArray(raw)) return raw as StreamConfig[];
      } catch {
        // ignore
      }
    }
  }
  // Default streams
  return [
    { key: 'feature', name: 'Feature Development', jira: { jql: 'project = PROJ AND type in (Story,Task) AND statusCategory != Done' }, github: { labels: ['feature'] } },
    { key: 'support', name: 'Support & Maintenance', jira: { jql: 'project = PROJ AND (priority in (High,Highest) OR labels in (support,urgent)) AND statusCategory != Done' } },
    { key: 'devops', name: 'DevOps', jira: { jql: 'project = PROJ AND labels = devops AND statusCategory != Done' } },
    { key: 'release', name: 'Release Management', jira: { jql: 'project = PROJ AND fixVersion in unreleasedVersions()' } }
  ];
}


