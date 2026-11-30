import { getCatalogue } from '../../../lib/categories';
export const sentence = 'Studio No Frame is a practice for spatial strategies and ideas, collaborating with artists, institutions and researchers on exhibitions, buildings and research.';
export async function works() {
  return (await getCatalogue('en')).filter((p) => p.data.cover).sort((a, b) => b.year - a.year || a.data.order - b.data.order);
}
