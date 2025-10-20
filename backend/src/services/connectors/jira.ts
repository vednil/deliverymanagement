import axios from 'axios';

const baseURL = process.env.JIRA_BASE_URL;
const email = process.env.JIRA_EMAIL;
const token = process.env.JIRA_API_TOKEN;

export async function fetchJiraJql(jql: string) {
  if (!baseURL || !email || !token) return [];
  const res = await axios.get(`${baseURL}/rest/api/3/search`, {
    params: { jql },
    auth: { username: email, password: token }
  });
  return res.data?.issues || [];
}



