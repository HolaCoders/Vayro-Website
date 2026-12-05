import { Link, useRouterState } from '@tanstack/react-router';
import { useState, type ReactNode } from 'react';
import { ArrowUpRight, Menu, X, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import { caseStudiesQuery, KIND_LABEL, SERVICE_TAGS } from '@/lib/case-studies';
import { GROWTH_PILOT } from '@/lib/growth-offer';
import villa from '@/assets/vayro-studio.jpg';
import studio from '@/assets/equipo-studio.jpg';
import sunset from '@/assets/hero.jpg';

const navigation = [
  { to: '/', name: 'Home' },
  { to: '/about', name: 'About' },
  { to: '/services', name: 'Services' },
  { to: '/case-studies', name: 'Portafolio' },
  { to: '/contact', name: 'Contact' },
] as const;
export function VayroBrand() {
  return <span className="brand-lockup"><span className="brand-symbol" aria-hidden="true">V</span><span className="wordmark"><span>VAYRO<span className="text-primary">.</span></span><span className="wordmark-sub">MARKETING</span></span></span>;
}

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: s => s.location.pathname });
  const links = navigation.map(({ to, name }) => <Link key={to} to={to} aria-current={pathname === to ? 'page' : undefined} className={pathname === to ? 'nav-active' : ''}>{name}</Link>);
  return <header className={overlay ? 'site-header site-header--overlay' : 'site-header'}><div className="site-container flex items-center justify-between gap-5 py-5">
    <Link to="/" aria-label="VAYRO Marketing, inicio"><VayroBrand /></Link>
    <nav aria-label="Navegación principal" className="hidden items-center gap-2 lg:flex">{links}</nav>
    <div className="flex items-center gap-3"><Button asChild className="hidden sm:inline-flex rounded-full px-5 h-11"><Link to="/contact">Hablemos <ArrowUpRight /></Link></Button><Button variant="ghost" size="icon" className="header-menu lg:hidden text-foreground" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div>
  </div>{open && <nav aria-label="Navegación móvil" className="site-mobile-nav site-container flex flex-col gap-2 pb-7 lg:hidden" onClick={() => setOpen(false)}>{links}</nav>}</header>;
}
export function SiteFooter() {
  return <footer className="bg-ink text-ink-foreground"><div className="site-container py-14"><div className="flex flex-col justify-between gap-8 md:flex-row"><Link to="/" aria-label="VAYRO Marketing, inicio"><VayroBrand /></Link><p className="max-w-sm text-xl font-display">Growth Beyond<br />Visibility.</p><nav aria-label="Navegación del pie" className="flex flex-wrap gap-5 text-sm">{navigation.map(n => <Link key={n.to} to={n.to}>{n.name}</Link>)}</nav></div><div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-ink-foreground/20 pt-6 text-xs text-ink-foreground/60"><span>© 2026 VAYRO.MARKETING</span><span>Clínicas estéticas · Real estate · E-commerce · Hospitality</span></div></div></footer>;
}
export function SectionLabel({children}: {children: ReactNode}) { return <p className="section-label"><span/> {children}</p>; }
export function AboutSection({full = false}: {full?: boolean}) {
  return <section className="bg-secondary"><div className="site-container grid items-center gap-12 py-20 lg:grid-cols-2"><div className="relative"><img src={studio} alt="Espacio de planificación y diseño, imagen conceptual" loading="lazy" width={1536} height={1024} className="aspect-[4/3] w-full rounded-lg object-cover"/><span className="absolute bottom-4 left-4 rounded-full bg-background px-4 py-2 text-[10px] uppercase">Imagen conceptual · Estrategia y diseño</span></div><div><SectionLabel>About / Nuestra filosofía</SectionLabel><h2 className="section-title">La visibilidad es el inicio.<br/>La adquisición es el sistema.</h2><p className="mt-5 text-sm leading-relaxed text-muted-foreground">Una marca inmobiliaria necesita algo más que presencia: una conexión clara entre su proyecto, su audiencia y su proceso comercial. En VAYRO diseñamos esa estructura, con estrategia antes que acciones aisladas.</p><div className="mt-8 divide-y divide-border">{[['01','Diagnosticar','Entender el proyecto, su marketing y las oportunidades de adquisición.'],['02','Construir','Conectar campaña, captación y organización de prospectos.'],['03','Aprender y optimizar','Dar seguimiento durante el piloto y ajustar la estructura con lo aprendido.']].map(([n,t,d]) => <div key={n} className="flex gap-5 py-4"><span className="font-display text-sm pt-1">{n}</span><div><h3 className="font-display text-lg">{t}</h3>{full && <p className="mt-2 text-sm text-muted-foreground">{d}</p>}</div></div>)}</div>{!full && <Button asChild variant="link" className="mt-6 px-0 text-foreground"><Link to="/about">Nuestra metodología <ArrowRight/></Link></Button>}</div></div></section>;
}
export function GrowthOffer({full = false}: {full?: boolean}) {
  return <section className="site-container py-20"><SectionLabel>Services / Growth acquisition</SectionLabel><div className="mt-6 grid gap-10 lg:grid-cols-[1.6fr_1fr]"><div><h2 className="section-title mt-0">{GROWTH_PILOT.name}</h2><p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">{GROWTH_PILOT.objective}</p><p className="mt-8 text-xs font-semibold uppercase tracking-wide text-foreground">Un proyecto inmobiliario. Una estructura conectada.</p></div><div className="border-l-2 border-primary pl-7"><p className="text-sm font-medium">{GROWTH_PILOT.pilot}</p><p className="mt-3 font-display text-5xl">US${GROWTH_PILOT.feeUsd}</p><p className="mt-4 text-xs leading-relaxed text-muted-foreground">Honorarios profesionales de VAYRO · Pago por proyecto</p><Button asChild className="mt-6 rounded-full h-11"><Link to="/contact">Consultar sobre el piloto <ArrowUpRight/></Link></Button></div></div>
  {full ? <div className="mt-14"><h3 className="font-display text-2xl">Qué incluye el piloto</h3><div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3">{GROWTH_PILOT.deliverables.map((d,i) => <article key={d.id} className="service-item"><div className="flex items-center justify-between"><Check className="size-6 text-foreground"/><span className="text-xs text-muted-foreground">0{i+1}</span></div><h4 className="mt-5 font-display text-lg">{d.title}</h4><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d.detail}</p></article>)}</div></div> : <Button asChild variant="link" className="mt-8 px-0 text-foreground"><Link to="/services">Ver los seis entregables <ArrowRight/></Link></Button>}
  </section>;
}
export function CaseStudiesSection({full = false}: {full?: boolean}) {
  const [filter, setFilter] = useState<string>('Todos');
  const [selected, setSelected] = useState<string | null>(null);
  const { data = [], isLoading } = useQuery(caseStudiesQuery());
  const list = data.filter(p => filter === 'Todos' || filter === p.category).slice(0, full ? undefined : 2);
  return <section className="site-container py-20"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><SectionLabel>Portafolio / Clínicas estéticas · Real estate · E-commerce · Hospitality</SectionLabel><h2 className="section-title">De la estrategia<br/>a la estructura.</h2></div>{!full && <Button asChild variant="outline" className="rounded-full h-11"><Link to="/case-studies">Ver portafolio <ArrowUpRight/></Link></Button>}</div><p className="mt-5 max-w-xl text-muted-foreground text-sm leading-relaxed">Cada caso está identificado: <strong className="text-foreground">Proyecto real</strong> es trabajo entregado por VAYRO; <strong className="text-foreground">Simulación</strong> ilustra nuestro enfoque y no muestra resultados de campañas ejecutadas.</p>
  {full && <div className="mt-8 flex flex-wrap gap-2" aria-label="Filtrar portafolio">{['Todos', ...SERVICE_TAGS].map(f => <Button key={f} variant={filter === f ? 'default' : 'outline'} aria-pressed={filter === f} onClick={() => setFilter(f)} className="rounded-full">{f}</Button>)}</div>}
  {isLoading && <p className="mt-10 text-sm text-muted-foreground">Cargando portafolio…</p>}
  <div className="mt-10 grid gap-8 md:grid-cols-2">{list.map((p) => <article key={p.id} className="group"><div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-muted"><img src={p.imageSrc} alt={p.title} loading="lazy" width={1200} height={675} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"/><span className={'absolute left-4 top-4 rounded-full px-3 py-1.5 text-[10px] uppercase ' + (p.kind === 'real' ? 'bg-primary text-primary-foreground' : 'bg-background')}>{KIND_LABEL[p.kind]}{p.category ? ' · ' + p.category : ''}</span></div><div className="mt-5 flex justify-between gap-3"><div><p className="text-[11px] text-muted-foreground">{p.services}</p><h3 className="mt-2 font-display text-xl">{p.title}</h3></div><Button size="icon" variant="outline" className="rounded-full shrink-0" aria-expanded={selected === p.id} aria-label={'Ver '+p.title} onClick={() => setSelected(selected === p.id ? null : p.id)}><ArrowUpRight/></Button></div>{selected === p.id && <div className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground"><p>{p.description}</p>{p.results.length > 0 && <ul className="mt-3 space-y-1">{p.results.map(r => <li key={r} className="flex gap-2"><Check className="size-4 text-foreground shrink-0 mt-0.5"/>{r}</li>)}</ul>}{p.pdfSrc && <a href={p.pdfSrc} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 font-medium text-foreground underline">Ver documento completo (PDF) <ArrowUpRight className="size-4"/></a>}</div>}</article>)}</div></section>;
}
