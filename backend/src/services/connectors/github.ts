import axios from 'axios';

const GITHUB_API = 'https://api.github.com/graphql';
const token = process.env.GITHUB_TOKEN;

export async function runGitHubQuery(query: string, variables: Record<string, unknown> = {}) {
  if (!token) return {};
  const res = await axios.post(
    GITHUB_API,
    { query, variables },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data?.data;
}



