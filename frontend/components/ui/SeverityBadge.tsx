export default function SeverityBadge({ level }: { level?: string }) {
  const sev = String(level || '').toLowerCase();
  const bg = sev === 'high' ? '#ef4444' : sev === 'medium' ? '#f59e0b' : sev === 'low' ? '#16a34a' : '#6b7280';
  return (
    <span className="inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold text-white" style={{ backgroundColor: bg }}>
      {(level || 'UNK').toUpperCase()}
    </span>
  );
}


