export type Initiative = { id: string; title: string; epicKeys: string[]; owner?: string };
export type ReleaseInfo = { id: string; name: string; date: string; notesUrl?: string };

export const initiatives: Initiative[] = [
  { id: 'init-1', title: 'Modernize Onboarding', epicKeys: ['PROJ-100', 'PROJ-200'] },
  { id: 'init-2', title: 'Observability Uplift', epicKeys: ['OPS-10'] }
];

export const releases: ReleaseInfo[] = [
  { id: 'rel-1', name: 'v1.2.3', date: new Date(Date.now() - 7 * 864e5).toISOString() },
  { id: 'rel-2', name: 'v1.2.4', date: new Date(Date.now() + 7 * 864e5).toISOString() }
];


