export function toCsv(rows: any[], columns: string[]): string {
  const esc = (v: any) => {
    const s = String(v ?? '');
    if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  };
  const header = columns.join(',');
  const body = rows.map((r) => columns.map((c) => esc(r[c])).join(',')).join('\n');
  return [header, body].join('\n');
}

export function download(filename: string, content: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function sprintToMarkdown(summary: any): string {
  const lines: string[] = [];
  lines.push(`# Daily Summary (${summary.date || ''})`);
  if (summary.summary) lines.push('', summary.summary);
  if (summary.velocity) lines.push('', `- Velocity: ${summary.velocity.completed}/${summary.velocity.planned}`);
  if (Array.isArray(summary.risks) && summary.risks.length) {
    lines.push('', '## Risks');
    for (const r of summary.risks) lines.push(`- [${(r.severity || '').toUpperCase()}] ${r.title}`);
  }
  if (Array.isArray(summary.actions) && summary.actions.length) {
    lines.push('', '## Actions');
    for (const a of summary.actions) lines.push(`- ${a.title} (${a.assignee || '-'}) due ${a.dueDate || '-'}`);
  }
  return lines.join('\n');
}


