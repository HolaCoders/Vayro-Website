import { queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export type CaseKind = 'real' | 'simulation';
export const KIND_LABEL: Record<CaseKind, string> = { real: 'Proyecto real', simulation: 'Simulación' };
export const STORAGE_PREFIX = 'storage:';
export const BUCKET = 'case-studies';
/** Portfolio filter tags; stored in the case_studies.category column. */
export const SERVICE_TAGS = ['Branding', 'Campañas', 'Copy & Creatividades', 'Landing Page & CRM', 'Estrategia de marketing', 'Reportes'] as const;

export type CaseStudy = {
  id: string; title: string; kind: CaseKind; category: string; services: string; description: string;
  results: string[]; image_url: string; pdf_url: string | null; sort_order: number; published: boolean;
  imageSrc: string; pdfSrc: string | null;
};

/** Files uploaded from the admin live in a private bucket and are shown through signed links. */
async function resolve(paths: string[]): Promise<Map<string, string>> {
  const stored = paths.filter(p => p.startsWith(STORAGE_PREFIX)).map(p => p.slice(STORAGE_PREFIX.length));
  const map = new Map<string, string>();
  if (!stored.length) return map;
  const { data } = await supabase.storage.from(BUCKET).createSignedUrls(stored, 60 * 60 * 24 * 7);
  for (const item of data ?? []) if (item.path && item.signedUrl) map.set(STORAGE_PREFIX + item.path, item.signedUrl);
  return map;
}

export async function fetchCaseStudies(includeHidden: boolean): Promise<CaseStudy[]> {
  let q = supabase.from('case_studies').select('*').order('sort_order').order('created_at');
  if (!includeHidden) q = q.eq('published', true);
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  const rows = data ?? [];
  const urls = await resolve(rows.flatMap(r => [r.image_url, r.pdf_url ?? '']));
  return rows.map(r => ({
    ...r, kind: r.kind === 'real' ? 'real' : 'simulation',
    imageSrc: urls.get(r.image_url) ?? r.image_url,
    pdfSrc: r.pdf_url ? urls.get(r.pdf_url) ?? r.pdf_url : null,
  }));
}

export const caseStudiesQuery = (includeHidden = false) => queryOptions({
  queryKey: ['case-studies', includeHidden ? 'all' : 'published'],
  queryFn: () => fetchCaseStudies(includeHidden),
});

export async function uploadCaseFile(file: File): Promise<string> {
  const ext = file.name.split('.').pop() ?? 'bin';
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type });
  if (error) throw new Error(error.message);
  return STORAGE_PREFIX + path;
}
