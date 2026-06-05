import { Phone, Truck, Gem } from 'lucide-react';
import { Button } from '../ui';
import { getContent } from '../../data/content';
import { useSitePreferences } from '../../context/SitePreferences';

export function Hero() {
  const { language } = useSitePreferences();
  const content = getContent(language);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-[75px] hero-surface">
      <div className="absolute inset-0 bg-[radial-gradient(rgba(212,184,86,0.1)_0%,transparent_70%)]" />
      <div className="absolute text-[300px] font-black text-[rgba(212,184,86,0.05)] select-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none">SMS</div>

      <div className="text-center z-[2] px-5 max-w-[900px]">
        <div className="inline-flex items-center gap-2 bg-[rgba(212,184,86,0.12)] border border-[rgba(212,184,86,0.4)] text-[#D4B856] px-5 py-2 rounded-full text-sm font-semibold mb-8 animate-fade-in-down">
          <Gem className="w-4 h-4" /> {content.hero.badge}
        </div>

        <HeroLogo />

        <h1 className="text-[clamp(36px,7vw,72px)] font-black leading-[1.2] mb-5 animate-fade-in-up text-main">
          {content.hero.titlePrefix}{' '}
          <span className="bg-gradient-to-r from-[#D4B856] to-[#f5d98a] bg-clip-text text-transparent">{content.hero.titleHighlight}</span>
        </h1>

        <p className="text-[clamp(15px,2.5vw,20px)] text-muted mb-10 leading-relaxed animate-fade-in-up-delay">{content.hero.subtitle}</p>

        <div className="flex gap-4 justify-center flex-wrap">
          <Button href="#contact" variant="primary" icon={<Phone className="w-5 h-5" />}>
            {content.hero.primaryCta}
          </Button>
          <Button href="#services" variant="outline" icon={<Truck className="w-5 h-5" />}>
            {content.hero.secondaryCta}
          </Button>
        </div>

        <div className="flex justify-center gap-12 mt-16 flex-wrap">
          {content.stats.map((stat, idx) => (
            <div key={idx} className={`text-center ${idx === 0 ? 'animate-stat-reveal' : idx === 1 ? 'animate-stat-reveal-delay-1' : 'animate-stat-reveal-delay-2'}`}>
              <div className={`text-4xl ${'isEmoji' in stat && stat.isEmoji ? 'animate-soft-pulse' : 'font-black bg-gradient-to-r from-[#D4B856] via-[#f5d98a] to-[#D4B856] bg-[length:200%_auto] bg-clip-text text-transparent animate-gold-shimmer'}`}>{stat.value}</div>
              <div className="text-sm text-muted mt-1.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HeroLogo() {
  return (
    <div className="flex justify-center mb-7 animate-fade-in-down-delay">
      <div className="relative flex flex-col items-center">
        <span className="text-2xl animate-diamond-float">💎</span>
        <div className="relative bg-gradient-to-br from-[rgba(212,184,86,0.15)] to-[rgba(212,184,86,0.05)] border-2 border-[rgba(212,184,86,0.8)] rounded-[14px] px-6 py-2.5 animate-box-pulse overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(212,184,86,0.2)] to-transparent bg-[length:200%_100%] animate-shimmer-bg" />
          <span className="text-base font-black tracking-[4px] bg-gradient-to-br from-[#D4B856] via-[#f5d98a] to-[#B8941F] bg-[length:300%_auto] bg-clip-text text-transparent animate-shimmer-text">S &nbsp; M &nbsp; S</span>
        </div>
      </div>
    </div>
  );
}
