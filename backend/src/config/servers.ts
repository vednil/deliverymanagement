export type Site = { key: string; name: string; type: 'onprem' | 'cloud'; region?: string; dynatraceUrl?: string };

export const sites: Site[] = [
  { key: 'onprem-sg', name: 'Singapore DC', type: 'onprem', dynatraceUrl: '' },
  { key: 'cloud-ap', name: 'Cloud AP-Southeast', type: 'cloud', region: 'ap-southeast-1', dynatraceUrl: '' },
  { key: 'cloud-eu', name: 'Cloud EU-West', type: 'cloud', region: 'eu-west-1', dynatraceUrl: '' }
];


