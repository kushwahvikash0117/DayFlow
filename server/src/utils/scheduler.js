const mins = (hhmm) => { const [h, m] = (hhmm || '09:00').split(':').map(Number); return h * 60 + m; };
export function suggestSlot(task, dayTasks, user) {
  const start = mins(user.workdayStart), end = mins(user.workdayEnd);
  const duration = Math.max(15, Math.min(task.estimatedMinutes || 45, 240));
  const deadline = new Date(task.deadline);
  const deadlineMinute = deadline.getHours() * 60 + deadline.getMinutes();
  const latest = Math.min(end, deadlineMinute) - duration;
  const occupied = dayTasks.filter(t => t._id.toString() !== task._id?.toString() && t.status !== 'completed' && t.suggestedStart)
    .map(t => { const d = new Date(t.suggestedStart); return [d.getHours()*60+d.getMinutes(), d.getHours()*60+d.getMinutes()+(t.estimatedMinutes||45)]; })
    .sort((a,b)=>a[0]-b[0]);
  const preferred = task.priority === 'high' ? start : Math.max(start, Math.min(start + 120, latest));
  const candidates = [preferred, ...Array.from({length: Math.max(0, Math.floor((latest-start)/30)+1)}, (_,i)=>start+i*30)];
  for (const candidate of candidates) {
    if (candidate < start || candidate > latest) continue;
    if (!occupied.some(([a,b]) => candidate < b && candidate + duration > a)) {
      const date = new Date(task.scheduledDate); date.setHours(Math.floor(candidate/60), candidate%60, 0, 0);
      return { suggestedStart: date, reason: `A ${duration}-minute focus block fits your working hours before the deadline.` };
    }
  }
  return { suggestedStart: null, reason: 'No clear gap found. Try adjusting your working hours or estimated duration.' };
}
