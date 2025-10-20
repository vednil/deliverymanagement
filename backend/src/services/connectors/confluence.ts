import axios from 'axios';

const baseURL = process.env.CONFLUENCE_BASE_URL;
const email = process.env.CONFLUENCE_EMAIL;
const token = process.env.CONFLUENCE_API_TOKEN;

export async function updateConfluencePage(pageId: string, content: string) {
  if (!baseURL || !email || !token) return { ok: false, mock: true };
  const res = await axios.put(
    `${baseURL}/wiki/api/v2/pages/${pageId}`,
    { body: { storage: { value: content, representation: 'storage' } } },
    { auth: { username: email, password: token } }
  );
  return res.data;
}



