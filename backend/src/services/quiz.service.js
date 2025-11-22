import pdfParse from 'pdf-parse';
import { extractQuizFromText } from './ai.service.js';

export async function quizFromPdf(fileBuffer, topic = '') {
  const parsed = await pdfParse(fileBuffer);
  return extractQuizFromText(parsed.text, topic);
}

export async function quizFromText(text, topic = '') {
  return extractQuizFromText(text, topic);
}
