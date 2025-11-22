import ytdl from 'ytdl-core';
import { generateText } from './ai.service.js';

export async function extractTimestamps(videoUrl) {
  const info = await ytdl.getInfo(videoUrl);
  const title = info.videoDetails.title;
  const desc = info.videoDetails.description;
  const system = 'You are a YouTube lecture analyzer. Produce JSON: {timestamps:[{time:number,label:string,keyPoints:string[]}], quiz:{questions:[]}}';
  const user = `From title and description, infer chapter markers and key points. Title: ${title}. Desc: ${desc}`;
  const content = await generateText(system, user, { temperature: 0.5 });
  return JSON.parse(content);
}
