interface SectionTitleProps { label: string; title: string; highlight?: string; subtitle?: string; }

export function SectionTitle({ label, title, highlight, subtitle }: SectionTitleProps) {
  return (
    <div className="text-center mb-16 relative z-10">
      <span className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[3px] block mb-4">{label}</span>
      <div className="w-[60px] h-[3px] bg-gradient-to-br from-[#C9A84C] to-[#a07c30] rounded-xl mx-auto mb-5" />
      <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold mb-4 text-main">
        {title} {highlight && <span className="text-[#C9A84C]">{highlight}</span>}
      </h2>
      {subtitle && <p className="text-muted text-base max-w-[600px] mx-auto leading-relaxed">{subtitle}</p>}
    </div>
  );
}
