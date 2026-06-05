import { useRef } from 'react';
import { SectionTitle, Card } from '../ui';
import { getContent } from '../../data/content';
import { useSitePreferences } from '../../context/SitePreferences';

export function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useSitePreferences();
  const content = getContent(language);

  return (
    <section id="why" ref={sectionRef} className="py-20 px-[5%] page-surface relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(201,168,76,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(201,168,76,0.04)_1px,transparent_1px)] bg-[length:80px_80px] animate-grid-drift-reverse opacity-50 [mask-image:radial-gradient(ellipse_at_center,#000_35%,transparent_85%)]" />
        <Orbs />
      </div>

      <SectionTitle
        label={content.featuresSection.label}
        title={content.featuresSection.title}
        highlight={content.featuresSection.highlight}
        subtitle={content.featuresSection.subtitle}
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-8 relative z-10">
        {content.features.map((feature, idx) => (
          <Card key={idx} gradient={false} className="text-center p-10 border border-[rgba(201,168,76,0.12)] hover:border-[rgba(201,168,76,0.3)]">
            <div className="relative w-[70px] h-[70px] bg-gradient-to-br from-[#C9A84C] to-[#a07c30] rounded-full flex items-center justify-center mx-auto mb-5 shadow-[0_8px_25px_rgba(201,168,76,0.3)]">
              <div className="absolute inset-[-8px] rounded-full border-[1.5px] border-dashed border-[rgba(201,168,76,0.45)] animate-spin [animation-duration:14s]" />
              <div className="absolute inset-0 rounded-full animate-pulse-ring" />
              <feature.icon className="w-7 h-7 text-[#0a0a0a] relative z-10" />
            </div>
            <h3 className="text-xl font-bold mb-2.5 text-[#C9A84C]">{feature.title}</h3>
            <p className="text-muted text-sm leading-relaxed">{feature.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Orbs() {
  return (
    <>
      <div className="absolute rounded-full blur-[70px] opacity-16 w-[300px] h-[300px] -top-15 -left-15 bg-[radial-gradient(circle,#C9A84C,transparent_70%)] animate-orbit-a" />
      <div className="absolute rounded-full blur-[70px] opacity-16 w-[260px] h-[260px] -bottom-10 -right-12 bg-[radial-gradient(circle,#e2c46e,transparent_70%)] animate-orbit-b" />
      <div className="absolute rounded-full blur-[70px] opacity-16 w-[220px] h-[220px] top-1/2 left-1/2 bg-[radial-gradient(circle,#a07c30,transparent_70%)] animate-orbit-c" />
    </>
  );
}
