// Généré par site-src/build.py depuis src/lib/grades.js (ne pas modifier ici).
export const FONT = ['3', '4', '4+', '5', '5+', '6A', '6A+', '6B', '6B+', '6C', '6C+', '7A', '7A+', '7B', '7B+', '7C', '7C+', '8A', '8A+', '8B', '8B+', '8C', '8C+', '9A'];
export const FR = ['3', '4a', '4b', '4c', '5a', '5b', '5c', '6a', '6a+', '6b', '6b+', '6c', '6c+', '7a', '7a+', '7b', '7b+', '7c', '7c+', '8a', '8a+', '8b', '8b+', '8c', '8c+', '9a', '9a+', '9b', '9b+', '9c'];
export const SCALE = { bloc: FONT, voie: FR };
export function gradeIdx(s, disc) {
  if (s == null) return null;
  const t = String(s).trim().replace(/\s+/g, '').toLowerCase();
  const sc = SCALE[disc] || FONT, i = sc.findIndex(g => g.toLowerCase() === t);
  return i >= 0 ? i : null;
}
export const gradeAt = (i, disc) => { const sc = SCALE[disc] || FONT; return i == null ? null : sc[Math.max(0, Math.min(sc.length - 1, i))]; };
export const shiftGrade = (g, n, disc) => { const i = gradeIdx(g, disc); return i == null ? null : gradeAt(i + n, disc); };
