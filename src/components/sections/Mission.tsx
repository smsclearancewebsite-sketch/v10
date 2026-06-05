import { Target, Eye } from 'lucide-react';
import { IconBox } from '../ui';
import { getContent } from '../../data/content';
import { useSitePreferences } from '../../context/SitePreferences';

export function Mission() {
  const { language } = useSitePreferences();
  const content = getContent(language);

  return (
    <section id="mission" className="py-20 px-[5%] section-surface">
      <div className="text-center mb-14">
        <span className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[3px] block mb-4">{content.missionSection.label}</span>
        <div className="w-[60px] h-[3px] bg-gradient-to-br from-[#C9A84C] to-[#a07c30] rounded-xl mx-auto mb-5" />
        <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold text-main">
          {content.missionSection.title} <span className="text-[#C9A84C]">{content.missionSection.highlight}</span>
        </h2>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-7 max-w-[1100px] mx-auto">
        <MissionCard icon={<Target className="w-7 h-7" />} title={content.missions[0].title} description={content.missions[0].description} variant="solid" />
        <MissionCard icon={<Eye className="w-7 h-7" />} title={content.missions[1].title} description={content.missions[1].description} variant="gradient" />
      </div>
    </section>
  );
}

interface MissionCardProps { icon: React.ReactNode; title: string; description: string; variant: 'solid' | 'gradient'; }

function MissionCard({ icon, title, description, variant }: MissionCardProps) {
  const isGradient = variant === 'gradient';
  return (
    <div className={`relative p-10 rounded-[20px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.22)] ${isGradient ? 'accent-card border border-[rgba(201,168,76,0.2)]' : 'card-surface border border-[rgba(201,168,76,0.12)]'}`}>
      <div className={`absolute top-0 right-0 left-0 h-1 ${isGradient ? 'bg-gradient-to-br from-[#e2c46e] to-[#C9A84C]' : 'bg-gradient-to-br from-[#C9A84C] to-[#a07c30]'}`} />
      <div className="mb-6"><IconBox icon={icon} size="lg" variant={isGradient ? 'gradient' : 'solid'} className={`rounded-2xl ${isGradient ? 'shadow-[0_8px_25px_rgba(201,168,76,0.3)]' : ''}`} /></div>
      <h3 className="text-xl font-extrabold text-[#C9A84C] mb-4">{title}</h3>
      <p className="text-muted text-sm leading-relaxed">{description}</p>
    </div>
  );
}
