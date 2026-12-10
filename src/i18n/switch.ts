import { getCollection } from 'astro:content';
import { localizedPath, type Lang } from './ui';

const collections = ['courses', 'phd', 'blog'] as const;

/**
 * Dil düğmesinin adresi: bulunulan sayfanın öbür dildeki karşılığı. Bir içerik sayfasının karşılığı,
 * frontmatter'daki `translation` alanıyla ya da dil önekini değiştirerek (tr-ceit225 ↔ en-ceit225) bulunur;
 * karşılığı yoksa o bölümün liste sayfasına gidilir.
 */
export async function switchPath(otherLang: Lang, pathname: string): Promise<string> {
  const path = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  const m = path.match(/^\/(courses|phd|blog)\/([^/]+)\/?$/);
  if (!m) return localizedPath(otherLang, path);
  const [, name, id] = m as [string, (typeof collections)[number], string];
  const entries = await getCollection(name);
  const here = entries.find((e) => e.id === id);
  const wanted = (here?.data as { translation?: string } | undefined)?.translation ?? id.replace(/^(tr|en)-/, `${otherLang}-`);
  const there = entries.find((e) => e.id === wanted && e.data.lang === otherLang);
  return localizedPath(otherLang, there ? `/${name}/${there.id}` : `/${name}`);
}
