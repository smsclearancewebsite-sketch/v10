import { useRef } from 'react';
import { SectionTitle, Card, IconBox } from '../ui';
import { getContent } from '../../data/content';
import { useSitePreferences } from '../../context/SitePreferences';

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useSitePreferences();
  const content = getContent(language);

  return (
    <section id="services" ref={sectionRef} className="py-20 px-[5%] section-surface relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <Orbs />
      </div>

      <SectionTitle
        label={content.servicesSection.label}
        title={content.servicesSection.title}
        highlight={content.servicesSection.highlight}
        subtitle={content.servicesSection.subtitle}
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 relative z-10">
        {content.services.map((service, idx) => (
          <Card key={idx} className="p-9 border border-[rgba(201,168,76,0.12)] group hover:border-[rgba(201,168,76,0.35)]">
            <IconBox icon={<service.icon className="w-6 h-6" />} className="mb-5 group-hover:shadow-[0_0_24px_2px_rgba(201,168,76,0.18)] transition-shadow" />
            <h3 className="text-lg font-bold text-main mb-3 relative inline-block pb-2">
              {service.title}
              <div className="absolute left-0 right-0 bottom-0 h-[2px] service-underline" />
            </h3>
            <p className="text-muted text-sm leading-relaxed">{service.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Orbs() {
  return (
    <>
      <div className="absolute rounded-full blur-[100px] opacity-10 w-[300px] h-[300px] -top-20 -right-25 bg-[radial-gradient(circle,#C9A84C,transparent_70%)]" />
      <div className="absolute rounded-full blur-[100px] opacity-10 w-[250px] h-[250px] -bottom-15 -left-20 bg-[radial-gradient(circle,#a07c30,transparent_70%)]" />
    </>
  );
}
