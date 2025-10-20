export const backendBase = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';

export async function postJson<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${backendBase}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return (await res.json()) as T;
}


