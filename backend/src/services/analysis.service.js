import { generateText } from './ai.service.js';

export async function analyzePastPapers(text) {
  const system = 'You are an exam pattern analyzer. Output JSON: {repeatedQuestions:["..."], importantChapters:["..."], stats:{topicFreq:{}, difficultyDistribution:{}} }';
  const user = `Analyze the following past papers content and extract patterns:\n\n${text}`;
  const content = await generateText(system, user, { temperature: 0.3 });
  return JSON.parse(content);
}
