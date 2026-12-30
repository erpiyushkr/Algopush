// The buildings of Algo City. Heights come from the real number of solutions, so the city grows with the site.
import { allProblems } from './problems';
import { LIST } from './site';
import { getCollection } from 'astro:content';
export interface Building { id: string; name: string; topics: string[]; about: string; color: string; count: number; unit: string; url: string; links: [string, string][] }
const B: [string, string, string[], string, string][] = [
  ['greedy', 'Greedy Point', ['Greedy'], 'Take the best choice now and never go back. You learn when that is safe.', '#ab95f5'],
  ['hash', 'Hash Exchange', ['Hashing'], 'Find, count and compare values at once instead of searching again and again.', '#ffab66'],
  ['dp', 'Dynamic Programming Tower', ['Dynamic Programming'], 'Solve small parts first and build the answer on top of them.', '#ffce45'],
  ['bits', 'Bits and Numbers Centre', ['Bit Manipulation', 'Mathematics'], 'Digits, primes and binary: small facts about numbers that save a lot of work.', '#54cfcc'],
  ['window', 'Sliding Window Tower', ['Sliding Window'], 'Move one frame along a list instead of checking every part of it.', '#63b8ef'],
  ['graph', 'Graph Research Centre', ['Graphs', 'Trees'], 'Points and the links between them: routes, islands, families and networks.', '#ff8fb0'],
  ['prefix', 'Prefix Terraces', ['Prefix Sum'], 'Keep a running total once and answer many questions from it.', '#5fcf90'],
  ['binary', 'Binary Search Centre', ['Binary Search'], 'Throw away half of the possibilities with every question you ask.', '#8c9cf7'],
  ['library', 'Central Library', [], 'Every solution on Algopush, by number, title, difficulty or topic.', '#2b86bd'],
  ['matrix', 'Matrix Court', ['Matrix'], 'Rows, columns and grids: fill them, search them and walk through them.', '#ff8468'],
  ['academy', 'Learning Academy', [], 'Longer guides for beginners. Start here if algorithms are new to you.', '#ff9d5c'],
];
export async function buildings(): Promise<Building[]> {
  const all = await allProblems(), guides = await getCollection('guides'), q = (t: string) => `${LIST}?topic=${encodeURIComponent(t)}`, n = (t: string) => all.filter((p) => p.data.topics.includes(t)).length;
  return B.map(([id, name, topics, about, color]) => {
    if (id === 'library') return { id, name, topics, about, color, count: all.length, unit: 'solutions', url: LIST, links: [['All problems', LIST]] };
    if (id === 'academy') return { id, name, topics, about, color, count: guides.length, unit: 'guides', url: '/Blog/blog.html', links: [['All guides', '/Blog/blog.html']] };
    return { id, name, topics, about, color, count: all.filter((p) => topics.some((t) => p.data.topics.includes(t))).length, unit: 'solutions', url: q(topics[0]), links: topics.map((t) => [topics.length > 1 ? `${t} (${n(t)})` : `All ${n(t)} solutions`, q(t)]) };
  });
}
