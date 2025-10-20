import OpenAI from 'openai';

const apiKey = process.env.OPENAI_API_KEY || '';
const openai = new OpenAI({ apiKey });

export const aiClient = {
  async complete(system: string, user: string): Promise<string> {
    if (!apiKey) {
      return '[aiClient mock] ' + user.slice(0, 200);
    }
    const chat = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user }
      ],
      temperature: 0.2,
      max_tokens: 800
    });
    return chat.choices[0]?.message?.content || '';
  }
};



