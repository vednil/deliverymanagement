export type Risk = {
  id: string;
  title: string;
  severity: 'low' | 'medium' | 'high';
  owner?: string;
  mitigation?: string;
};

export type DeliverySummary = {
  date: string;
  summary: string;
  velocity: { completed: number; planned: number };
  risks: Risk[];
  actions: { title: string; assignee?: string; dueDate?: string }[];
};



