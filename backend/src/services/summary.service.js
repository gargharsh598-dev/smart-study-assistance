import { summarizeText } from './ai.service.js';

export async function summarizeNotes(text) {
  return summarizeText(text);
}
