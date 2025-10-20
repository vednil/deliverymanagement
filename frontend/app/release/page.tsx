"use client";
import { useState } from 'react';
import { postJson } from '../../lib/api';
import Button from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

export default function ReleaseNotesPage() {
  const [loading, setLoading] = useState(false);
  const [markdown, setMarkdown] = useState<string>('');

  const run = async () => {
    try {
      setLoading(true);
      const data = await postJson<{ markdown: string }>('/api/agents/release-notes', {
        pullRequests: []
      });
      setMarkdown(data.markdown || '');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <Card>
        <CardHeader>
          <CardTitle>Release Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <Button onClick={run} loading={loading}>Draft Release Notes</Button>
          <pre className="mt-4 whitespace-pre-wrap text-xs text-gray-800">{markdown || 'No notes yet.'}</pre>
        </CardContent>
      </Card>
    </main>
  );
}


