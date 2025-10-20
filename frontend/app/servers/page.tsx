"use client";
import { useEffect, useState } from 'react';
import { backendBase } from '../../lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

export default function ServersPage() {
  const [sites, setSites] = useState<any[]>([]);
  const [selected, setSelected] = useState<any | null>(null);
  useEffect(() => {
    fetch(`${backendBase}/api/portal/servers`).then((r) => r.json()).then((d) => setSites(d.sites || []));
  }, []);
  return (
    <main className="space-y-6">
      <Card>
        <CardHeader><CardTitle>Sites</CardTitle></CardHeader>
        <CardContent>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {sites.map((s) => (
              <li key={s.key} className="rounded border border-base card-surface p-3 cursor-pointer" onClick={() => setSelected(s)}>
                <div className="text-sm font-medium">{s.name}</div>
                <div className="text-xs text-gray-500">{s.type} {s.region ? `· ${s.region}` : ''}</div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      {selected && selected.dynatraceUrl && (
        <Card>
          <CardHeader><CardTitle>Dynatrace: {selected.name}</CardTitle></CardHeader>
          <CardContent>
            <iframe src={selected.dynatraceUrl} className="w-full h-[60vh] rounded border border-base" />
          </CardContent>
        </Card>
      )}
    </main>
  );
}


