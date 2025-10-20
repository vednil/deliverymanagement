'use client';
import { useEffect, useState } from 'react';

type ConfigState = {
  jira: boolean;
  github: boolean;
  confluence: boolean;
  slack: boolean;
  vectorDb: string;
};

export default function ConfigPage() {
  const [config, setConfig] = useState<ConfigState | null>(null);
  const base = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
  useEffect(() => {
    fetch(`${base}/api/config`).then((r) => r.json()).then(setConfig).catch(() => setConfig(null));
  }, []);
  return (
    <main className="p-6">
      <h2 className="text-xl font-semibold">Configuration</h2>
      <div className="mt-4 rounded border bg-white p-4 shadow-sm">
        {!config && <p className="text-gray-600">Loading...</p>}
        {config && (
          <ul className="space-y-1">
            <li>Jira: {config.jira ? 'configured' : 'missing'}</li>
            <li>GitHub: {config.github ? 'configured' : 'missing'}</li>
            <li>Confluence: {config.confluence ? 'configured' : 'missing'}</li>
            <li>Slack: {config.slack ? 'configured' : 'missing'}</li>
            <li>Vector DB: {config.vectorDb}</li>
          </ul>
        )}
      </div>
    </main>
  );
}


