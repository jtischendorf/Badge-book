// Checks a workbook file before it is added. Returns a list of problems; an empty list means it is fine.
window.checkWorkbook = b => {
  const bad = [], need = (ok, m) => ok || bad.push(m), day = /^\d{4}-\d\d-\d\d$/, C = b?.categories || [], S = b?.symbols || {}, ids = new Set();
  if (!b || typeof b !== 'object') return ['This is not a workbook file.'];
  need(/^[a-z0-9-]{3,40}$/.test(b.id || '') && !['all', 'none'].includes(b.id), 'id: use small letters, numbers and dashes, such as spring-2027');
  need(Number.isInteger(b.version) && b.version > 0, 'version: use a whole number');
  for (const k of ['title', 'closing']) need(typeof b[k] === 'string' && b[k], k + ' is missing');
  need(day.test(b.starts) && day.test(b.ends) && b.starts < b.ends, 'starts and ends: use dates such as 2027-03-20');
  need(C.length > 0 && C.every(c => c.name && typeof c.tagline === 'string' && c.icon), 'categories: each needs a name, tagline and icon');
  const R = b.ranks || []; need(R.length > 1 && R.length <= 13 && R[0].at === 0 && R.every((r, i) => r.name && (!i || r.at > R[i - 1].at)), 'ranks: 2 to 13 of them, starting at 0 and going up');
  const taken = ['settings', 'summary', 'goal', ...Object.keys(b.sharedCounters || {})];
  for (const [i, x] of (b.badges || []).entries()) { const [id, name, c, page, sy, goal, steps, unit] = x, at = `badge ${i + 1} (${name})`;
    need(/^[a-z0-9-]{1,90}$/.test(id) && !taken.includes(id), at + ': bad id'); need(!ids.has(id), at + ': id used twice'); ids.add(id);
    need(name && goal && C[c] && Number.isInteger(page), at + ': check name, goal, category number and page');
    need([...(sy || '')].every(k => S[k]), at + ': unknown symbol'); need(steps === undefined ? unit === undefined : steps > 0 && unit, at + ': steps need a unit') }
  need(ids.size > 0, 'badges: none found'); need(Array.isArray(b.patches), 'patches are missing');
  for (const p of b.patches || []) need(['any', 'categories', 'symbol', 'books'].includes(p.rule) && p.need > 0 && (!['symbol', 'books'].includes(p.rule) || S[p.symbol]), 'patch ' + p.name + ': check rule, need and symbol');
  for (const [d, id] of b.dates || []) need(day.test(d) && ids.has(id), 'dates: ' + d + ' ' + id);
  for (const id of [...(b.ownGoal || []), ...Object.values(b.sharedCounters || {}).flat()]) need(ids.has(id), 'unknown badge id ' + id);
  return bad;
};
