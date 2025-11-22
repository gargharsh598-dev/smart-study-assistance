import OpenAI from 'openai';

const apiKey = process.env.OPENAI_API_KEY;
const baseURL = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';

let client = null;
if (apiKey) {
  client = new OpenAI({ apiKey, baseURL });
}

export async function generateText(system, user, options = {}) {
  if (!client) throw new Error('AI API not configured');
  const resp = await client.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    temperature: options.temperature ?? 0.3,
  });
  return resp.choices?.[0]?.message?.content?.trim();
}

export async function extractQuizFromText(text, topic = '') {
  const system = 'You are an educational content generator. Output strict JSON with fields: questions:[{type:"mcq|short|tf",prompt:string,options?:string[],answer:string|boolean,explanation:string,topic:string,difficulty:number}]';
  const user = `Create a balanced quiz (10-15 questions) from the following study material. Topic: ${topic}. Text:\n\n${text}`;
  const content = await generateText(system, user, { temperature: 0.4 });
  return JSON.parse(content);
}

export async function summarizeText(text) {
  const system = 'You are a notes summarizer. Output concise bullet points (max 10) and a 10-card Q/A flashcard list. Use JSON: {summary:["..."], flashcards:[{front:"...",back:"..."}] }';
  const user = `Summarize and create flashcards from:\n\n${text}`;
  const content = await generateText(system, user, { temperature: 0.3 });
  return JSON.parse(content);
}

export async function solveDoubt(prompt) {
  const system = 'You are a step-by-step tutor. Always show reasoning steps in simple language and final answer. Format as JSON: {steps:["..."], answer:"..."}';
  const user = prompt;
  const content = await generateText(system, user, { temperature: 0.2 });
  return JSON.parse(content);
}

export async function chatBuddy(message, context = []) {
  const system = 'You are a friendly study buddy. Explain with examples and avoid jargon. Keep responses under 300 words.';
  const history = context.map((m) => ({ role: m.role, content: m.content }));
  if (!client) throw new Error('AI API not configured');
  const resp = await client.chat.completions.create({
    model,
    messages: [{ role: 'system', content: system }, ...history, { role: 'user', content: message }],
    temperature: 0.5,
  });
  return resp.choices?.[0]?.message?.content?.trim();
}
