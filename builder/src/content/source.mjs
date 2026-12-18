// Loads the classic site's data files (window.UNITS / window.EXAM) so every word is reused, nothing retyped.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
export function loadSource(dir) {
  const ctx = {}; ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of ['data-1', 'data-2', 'data-3', 'data-4', 'data-5', 'data-rome', 'data-6', 'data-7', 'data-8', 'data-exam'])
    vm.runInContext(readFileSync(join(dir, f + '.js'), 'utf8'), ctx, { filename: f + '.js' });
  return { units: ctx.window.UNITS, exam: ctx.window.EXAM };
}
// Units grouped into the five parts of the mind map; each unit is cut into lessons of whole sections.
export const PARTS = [
  { n: 0, slug: 'lenses', title: 'Culture lenses', blurb: 'What culture is, and how we look at other cultures', units: ['culture', 'lenses'] },
  { n: 1, slug: 'first', title: 'First civilizations', blurb: 'From caves to cities: Mesopotamia and Egypt', units: ['origins', 'mesopotamia', 'egypt'] },
  { n: 2, slug: 'classical', title: 'Greece & Rome', blurb: 'The classical Mediterranean world', units: ['greece', 'rome'] },
  { n: 3, slug: 'east', title: 'China & Islam', blurb: 'Early China and the Islamic Golden Age', units: ['china', 'islam'] },
  { n: 4, slug: 'modern', title: 'Gender & modernity', blurb: 'Gender and myths, the Enlightenment and after', units: ['gender', 'modern'] },
];
// Section indexes per lesson, per unit (every section used exactly once, in order).
export const SPLIT = {
  culture: [[0, 1, 2, 3], [4, 5, 6], [7, 8, 9]],
  lenses: [[0, 1, 2], [3, 4, 5, 6]],
  origins: [[0, 1, 2], [3, 4, 5], [6, 7, 8]],
  mesopotamia: [[0, 1, 2], [3, 4, 5, 6], [7, 8]],
  egypt: [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10]],
  greece: [[0, 1, 2, 3], [4, 5, 6], [7, 8], [9]],
  rome: [[0, 1, 2], [3, 4, 5], [6]],
  china: [[0, 1, 2], [3, 4, 5, 6], [7, 8, 9]],
  islam: [[0, 1, 2, 3], [4, 5, 6], [7, 8], [9, 10]],
  gender: [[0, 1, 2], [3, 4, 5], [6, 7, 8, 9]],
  modern: [[0, 1, 2, 3], [4, 5, 6]],
};
