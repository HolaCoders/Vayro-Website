import { createFileRoute } from '@tanstack/react-router';
import { SiteHeader, SiteFooter, CaseStudiesSection } from '@/components/marketing/site';
import { marketingHead } from '@/lib/marketing-head';
export const Route = createFileRoute('/case-studies')({head: () => marketingHead('Portafolio', 'Portafolio de VAYRO: branding, campañas, creatividades, landing pages, estrategia y reportes para clínicas estéticas, real estate, e-commerce y hospitality.'), component: Cases});
function Cases(){return <main><SiteHeader/><div className="site-container pt-16"><h1 className="page-title">Portafolio<span className="text-primary">.</span></h1></div><CaseStudiesSection full/><SiteFooter/></main>;}
