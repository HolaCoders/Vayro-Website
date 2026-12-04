import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { SiteHeader } from '@/components/marketing/site';
import { caseStudiesQuery, KIND_LABEL, SERVICE_TAGS, uploadCaseFile, type CaseKind, type CaseStudy } from '@/lib/case-studies';

export const Route = createFileRoute('/_authenticated/admin')({
  head: () => ({ meta: [{ title: 'Administrar portafolio | VAYRO' }, { name: 'robots', content: 'noindex' }] }),
  component: Admin,
});

type Draft = { id?: string; title: string; kind: CaseKind; category: string; services: string; description: string; results: string; sort_order: number; published: boolean; image_url: string; pdf_url: string | null };
const empty: Draft = { title: '', kind: 'real', category: '', services: '', description: '', results: '', sort_order: 0, published: true, image_url: '', pdf_url: null };

function Admin() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [image, setImage] = useState<File | null>(null);
  const [pdf, setPdf] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  useEffect(() => { supabase.auth.getUser().then(async ({ data }) => {
    if (!data.user) return setIsAdmin(false);
    const { data: ok } = await supabase.rpc('has_role', { _user_id: data.user.id, _role: 'admin' });
    setIsAdmin(Boolean(ok));
  }); }, []);
  const list = useQuery({ ...caseStudiesQuery(true), enabled: isAdmin === true });
  const refresh = () => qc.invalidateQueries({ queryKey: ['case-studies'] });

  async function signOut() { await qc.cancelQueries(); qc.clear(); await supabase.auth.signOut(); navigate({ to: '/auth', replace: true }); }
  function edit(c: CaseStudy) { setImage(null); setPdf(null); setMsg(''); setDraft({ id: c.id, title: c.title, kind: c.kind, category: c.category, services: c.services, description: c.description, results: c.results.join('\n'), sort_order: c.sort_order, published: c.published, image_url: c.image_url, pdf_url: c.pdf_url }); }
  async function save(e: FormEvent) {
    e.preventDefault(); if (!draft) return;
    if (!draft.image_url && !image) { setMsg('Agrega una imagen.'); return; }
    setBusy(true); setMsg('');
    try {
      const image_url = image ? await uploadCaseFile(image) : draft.image_url;
      const pdf_url = pdf ? await uploadCaseFile(pdf) : draft.pdf_url;
      const row = { title: draft.title, kind: draft.kind, category: draft.category, services: draft.services, description: draft.description, results: draft.results.split('\n').map(s => s.trim()).filter(Boolean), sort_order: draft.sort_order, published: draft.published, image_url, pdf_url };
      const { error } = draft.id ? await supabase.from('case_studies').update(row).eq('id', draft.id) : await supabase.from('case_studies').insert(row);
      if (error) throw error;
      setDraft(null); await refresh();
    } catch { setMsg('No se pudo guardar. Inténtalo de nuevo.'); } finally { setBusy(false); }
  }
  async function remove(c: CaseStudy) {
    if (!confirm(`¿Eliminar "${c.title}"?`)) return;
    await supabase.from('case_studies').delete().eq('id', c.id); await refresh();
  }

  if (isAdmin === null) return <main><SiteHeader/><p className="site-container py-20">Cargando…</p></main>;
  if (!isAdmin) return <main><SiteHeader/><div className="site-container py-20"><h1 className="font-display text-3xl">Sin acceso</h1><p className="mt-3 text-muted-foreground">Esta cuenta no tiene permiso para administrar casos.</p><Button className="mt-6" variant="outline" onClick={signOut}>Cerrar sesión</Button></div></main>;

  return <main><SiteHeader/><div className="site-container py-14">
    <div className="flex flex-wrap items-center justify-between gap-4"><h1 className="font-display text-4xl">Portafolio</h1><div className="flex gap-2"><Button onClick={() => { setImage(null); setPdf(null); setMsg(''); setDraft({ ...empty, sort_order: (list.data?.length ?? 0) + 1 }); }}>Nuevo proyecto</Button><Button variant="outline" onClick={signOut}>Cerrar sesión</Button></div></div>
    {draft && <form onSubmit={save} className="mt-8 grid gap-4 rounded-lg border border-border p-6 md:grid-cols-2">
      <div className="md:col-span-2"><Label htmlFor="t">Título</Label><Input id="t" required value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })}/></div>
      <div><Label htmlFor="k">Etiqueta</Label><select id="k" className="h-10 w-full rounded-md border border-input bg-background px-3" value={draft.kind} onChange={e => setDraft({ ...draft, kind: e.target.value as CaseKind })}><option value="real">Proyecto real</option><option value="simulation">Simulación</option></select></div>
      <div><Label htmlFor="c">Categoría</Label><select id="c" className="h-10 w-full rounded-md border border-input bg-background px-3" value={draft.category} onChange={e => setDraft({ ...draft, category: e.target.value })}><option value="">Sin etiqueta</option>{SERVICE_TAGS.map(t => <option key={t} value={t}>{t}</option>)}</select></div>
      <div className="md:col-span-2"><Label htmlFor="s">Servicios</Label><Input id="s" value={draft.services} onChange={e => setDraft({ ...draft, services: e.target.value })} placeholder="Campaña · Landing page · Prospectos"/></div>
      <div className="md:col-span-2"><Label htmlFor="d">Descripción</Label><Textarea id="d" rows={4} value={draft.description} onChange={e => setDraft({ ...draft, description: e.target.value })}/></div>
      <div className="md:col-span-2"><Label htmlFor="r">Resultados (uno por línea)</Label><Textarea id="r" rows={3} value={draft.results} onChange={e => setDraft({ ...draft, results: e.target.value })}/></div>
      <div><Label htmlFor="i">Imagen {draft.image_url && '(deja vacío para mantener la actual)'}</Label><Input id="i" type="file" accept="image/*" onChange={e => setImage(e.target.files?.[0] ?? null)}/></div>
      <div><Label htmlFor="p">PDF opcional</Label><Input id="p" type="file" accept="application/pdf" onChange={e => setPdf(e.target.files?.[0] ?? null)}/></div>
      <div><Label htmlFor="o">Orden</Label><Input id="o" type="number" value={draft.sort_order} onChange={e => setDraft({ ...draft, sort_order: Number(e.target.value) })}/></div>
      <label className="flex items-center gap-2 pt-6 text-sm"><input type="checkbox" checked={draft.published} onChange={e => setDraft({ ...draft, published: e.target.checked })}/> Visible en la página</label>
      {msg && <p role="alert" className="md:col-span-2 text-sm text-destructive">{msg}</p>}
      <div className="md:col-span-2 flex gap-2"><Button type="submit" disabled={busy}>{busy ? 'Guardando…' : 'Guardar'}</Button><Button type="button" variant="ghost" onClick={() => setDraft(null)}>Cancelar</Button></div>
    </form>}
    <div className="mt-8 divide-y divide-border">{list.data?.map(c => <div key={c.id} className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-4 py-4">
      <img src={c.imageSrc} alt="" className="h-12 w-16 rounded object-cover"/>
      <div className="min-w-0"><p className="truncate font-medium">{c.title}</p><p className="text-xs text-muted-foreground">{KIND_LABEL[c.kind]} · {c.category}{c.published ? '' : ' · Oculto'}</p></div>
      <div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => edit(c)}>Editar</Button><Button size="sm" variant="ghost" onClick={() => remove(c)}>Eliminar</Button></div>
    </div>)}</div>
  </div></main>;
}
