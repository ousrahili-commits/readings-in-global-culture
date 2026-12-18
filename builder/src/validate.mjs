// Every lesson must ship complete: the build refuses a lesson with any of these errors.
export function validateLesson(l) {
  const e = [];
  for (const k of ['id', 'num', 'title', 'idea']) if (!l?.[k]) e.push(`${l?.id ?? '?'}: missing ${k}`);
  if (!Number.isInteger(l?.part)) e.push(`${l?.id}: missing part`);
  if (!Array.isArray(l?.sections) || !l.sections.length) e.push(`${l?.id}: missing sections`);
  if (!l?.exam?.q || !l?.exam?.a) e.push(`${l?.id}: missing exam card`);
  if (!l?.trap) e.push(`${l?.id}: missing trap`);
  if (!Array.isArray(l?.quiz) || l.quiz.length < 5) e.push(`${l?.id}: quiz needs at least 5 questions`);
  else l.quiz.forEach((q, i) => {
    if (!q.q || !Array.isArray(q.choices) || q.choices.length < 2) e.push(`${l.id}: quiz ${i + 1} malformed`);
    else if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.choices.length) e.push(`${l.id}: quiz ${i + 1} answer out of range`);
    if (!q.why) e.push(`${l.id}: quiz ${i + 1} missing why`);
  });
  return e;
}

// Darija explanations live in src/content/darija/, one line per section, in section order.
export function attachDarija(l, lines) {
  const n = l?.sections?.length ?? 0;
  if (!Array.isArray(lines) || lines.length !== n) return [`${l?.id}: needs ${n} Darija lines, has ${lines?.length ?? 0}`];
  const empty = lines.findIndex(t => typeof t !== 'string' || !t.trim());
  if (empty >= 0) return [`${l.id}: Darija line ${empty + 1} is empty`];
  lines.forEach((t, i) => { l.sections[i].ar = t; });
  return [];
}
