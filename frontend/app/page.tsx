import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

export default function HomePage() {
  return (
    <main>
      <section className="my-8">
        <h1 className="text-3xl font-semibold tracking-tight">AI Delivery Office</h1>
        <p className="mt-2 text-gray-600">Insights and automation for engineering delivery health.</p>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Sprint Health</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Generate a daily delivery summary.</p>
            <Link href="/sprint" className="inline-block mt-3 text-sm text-black underline">Open Sprint</Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Risks</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Identify delivery risks and mitigation items.</p>
            <Link href="/risks" className="inline-block mt-3 text-sm text-black underline">Open Risks</Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Release Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Draft release notes from PRs.</p>
            <Link href="/release" className="inline-block mt-3 text-sm text-black underline">Open Release</Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Configuration</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Manage API keys and schedules.</p>
            <Link href="/config" className="inline-block mt-3 text-sm text-black underline">Open Config</Link>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}


