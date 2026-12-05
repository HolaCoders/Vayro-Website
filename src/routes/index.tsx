import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, ChartNoAxesCombined, Megaphone, PanelsTopLeft, PenTool } from 'lucide-react';
import hero from '@/assets/vayro-studio.jpg';
import studio from '@/assets/equipo-studio.jpg';
import sunset from '@/assets/hero.jpg';
import aesthetics from '@/assets/portfolio-estetica.jpg';
import palms from '@/assets/palms.jpg';
import { Button } from '@/components/ui/button';
import { SiteHeader, SiteFooter, GrowthOffer } from '@/components/marketing/site';
import { marketingHead } from '@/lib/marketing-head';

export const Route = createFileRoute('/')({
  head: () => marketingHead('Real Estate Growth Acquisition System', 'Growth Beyond Visibility. Sistemas estratégicos de adquisición para marcas inmobiliarias. Piloto de implementación de 30 días por US$200.'),
  component: Home,
});

const services = [
  { title: 'Estrategia de marketing', text: 'Una ruta clara para convertir los objetivos de tu marca en un sistema de adquisición.', image: sunset, alt: 'Proyecto inmobiliario contemporáneo al atardecer, imagen conceptual', icon: ChartNoAxesCombined },
  { title: 'Campañas', text: 'Campañas conectadas con la audiencia, la oferta y el seguimiento comercial.', image: aesthetics, alt: 'Espacio de clínica estética, imagen conceptual', icon: Megaphone },
  { title: 'Copy & Creatividades', text: 'Mensajes y piezas visuales que hacen tu propuesta más clara y relevante.', image: studio, alt: 'Espacio conceptual de estrategia y diseño de VAYRO', icon: PenTool },
  { title: 'Landing Page & CRM', text: 'Captación y organización de prospectos dentro de un mismo recorrido.', image: palms, alt: 'Palmeras en tonos oscuros, imagen conceptual', icon: PanelsTopLeft },
] as const;

function Home() {
  return <main className="bg-background">
    <section className="home-hero">
      <img src={hero} alt="Villa contemporánea, imagen conceptual de un proyecto inmobiliario" width={1920} height={1088} className="hero-photo" />
      <div className="hero-shade" />
      <div className="relative z-10">
        <SiteHeader overlay />
        <div className="site-container home-hero__content">
          <p className="home-hero__eyebrow"><span /> VAYRO / Growth acquisition studio</p>
          <h1 className="home-hero__title">Growth Beyond<br /><span>Visibility.</span></h1>
          <p className="home-hero__statement">We build strategic acquisition systems for ambitious real estate brands.</p>
          <p className="home-hero__description">Conectamos estrategia, campañas y captación para transformar la visibilidad de tu marca en nuevas oportunidades comerciales.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="h-12 rounded-full px-6"><Link to="/contact">Agenda una consulta <ArrowRight /></Link></Button>
            <Button asChild variant="ghost" className="home-hero__secondary-button h-12 rounded-full px-5"><Link to="/services">Conoce el sistema <ArrowUpRight /></Link></Button>
          </div>
        </div>
        <div className="site-container home-hero__bottom">
          <div className="home-hero__capabilities">
            {[['01', 'Estrategia con propósito'], ['02', 'Adquisición conectada'], ['03', 'Seguimiento continuo']].map(([number, label]) => <div key={number}><span>{number}</span><p>{label}</p></div>)}
          </div>
          <p className="home-hero__concept">Imagen conceptual</p>
        </div>
      </div>
    </section>

    <section className="site-container home-feature-section" aria-label="Descubre VAYRO">
      <article className="home-feature-card">
        <div className="home-feature-card__heading"><span>About / VAYRO</span><Link to="/about" aria-label="Conoce la filosofía de VAYRO"><ArrowUpRight /></Link></div>
        <h2>Estrategia, creatividad y adquisición en una misma dirección.</h2>
        <div className="home-feature-card__image"><img src={studio} alt="Espacio conceptual de estrategia y diseño de VAYRO" loading="lazy" width={1536} height={1024} /><span>Imagen conceptual</span></div>
      </article>

      <article className="home-feature-card home-feature-card--accent">
        <div className="home-feature-card__heading"><span>El sistema VAYRO</span><Link to="/services" aria-label="Descubre el sistema VAYRO"><ArrowUpRight /></Link></div>
        <div className="home-feature-card__cutout"><img src={sunset} alt="Villa contemporánea al atardecer, imagen conceptual" loading="lazy" width={1920} height={1088} /></div>
        <div className="home-feature-card__accent-copy"><span>Una estructura conectada</span><h2>De la primera impresión al próximo prospecto.</h2></div>
      </article>

      <article className="home-feature-card">
        <div className="home-feature-card__heading"><span>Portafolio</span><Link to="/case-studies" aria-label="Explora el portafolio de VAYRO"><ArrowUpRight /></Link></div>
        <h2>Ideas con intención. Ejecución con estructura.</h2>
        <div className="home-feature-card__image"><img src={aesthetics} alt="Espacio de clínica estética, imagen conceptual" loading="lazy" width={1024} height={1024} /><span>Imagen conceptual</span></div>
      </article>
    </section>

    <section className="site-container pb-8 pt-8 md:pb-12 md:pt-12">
      <div className="home-services">
        <div className="home-services__intro"><span>Services / Growth</span><h2>Diseñamos el sistema.<br />Tu marca hace el resto.</h2><p>Estrategia y ejecución conectadas para clínicas estéticas, real estate, e-commerce y hospitality.</p></div>
        <div className="home-services__grid">
          {services.map(({ title, text, image, alt, icon: Icon }, index) => <article className="home-service-card" key={title}>
            <div className="home-service-card__image"><img src={image} alt={alt} loading="lazy" width={1024} height={1024} /><span className="home-service-card__icon"><Icon /></span><span className="home-service-card__number">0{index + 1}</span></div>
            <div className="home-service-card__body"><h3>{title}</h3><p>{text}</p><Link to="/services" aria-label={`Conoce más sobre ${title}`}>Explorar servicio <ArrowUpRight /></Link></div>
          </article>)}
        </div>
        <p className="home-services__note">Todas las imágenes de esta sección son conceptuales.</p>
      </div>
    </section>

    <GrowthOffer />
    <SiteFooter />
  </main>;
}
