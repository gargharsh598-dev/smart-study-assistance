import Plan from '../models/Plan.js';

export function generateTimetable(subjects, examDate, dailyHours) {
  // Simple greedy: distribute chapters by weightage/difficulty into daily sessions
  const sessions = [];
  const minutesPerDay = Math.max(30, Math.round(dailyHours * 60));
  const today = new Date();
  const end = new Date(examDate);
  let cursor = new Date(today);

  const chapters = [];
  subjects.forEach((s) => s.chapters.forEach((c) => chapters.push({ subject: s.name, ...c })));
  chapters.sort((a, b) => b.weightage + b.difficulty - (a.weightage + a.difficulty));

  while (cursor <= end && chapters.length) {
    let used = 0;
    while (used < minutesPerDay && chapters.length) {
      const c = chapters.shift();
      const dur = Math.min(90, minutesPerDay - used);
      sessions.push({ subject: c.subject, topic: c.title, date: new Date(cursor), durationMins: dur });
      used += dur;
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return sessions;
}

export async function autoAdjustTimetable(plan) {
  // If sessions missed (date < today and not completed), push them to the future keeping order
  const today = new Date();
  const missed = plan.timetable.filter((s) => s.date < today && !s.completed);
  if (!missed.length) return plan.timetable;
  const future = plan.timetable.filter((s) => s.date >= today);
  const lastDate = future.length ? new Date(future[future.length - 1].date) : today;
  let cursor = lastDate;
  missed.forEach((s) => {
    cursor.setDate(cursor.getDate() + 1);
    future.push({ ...s.toObject?.() || s, date: new Date(cursor) });
  });
  plan.timetable = future;
  await plan.save();
  return plan.timetable;
}
