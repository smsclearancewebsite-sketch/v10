import { useState } from 'react';
import { Globe, ChevronLeft } from 'lucide-react';
import { getContent } from '../../data/content';
import { useSitePreferences } from '../../context/SitePreferences';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, theme, toggleLanguage, toggleTheme } = useSitePreferences();
  const content = getContent(language);

  const navLinks = [
    { href: '#services', text: content.nav.services },
    { href: '#why', text: content.nav.why },
    { href: '#contact', text: content.nav.contact },
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-[1000] nav-surface backdrop-blur-xl border-b border-[rgba(201,168,76,0.2)] px-[5%] flex items-center justify-between h-[85px]">
        <a href="/" className="flex items-center gap-3 no-underline">
          <Logo subtitle={content.brand.subtitle} />
        </a>

        <ul className="hidden md:flex list-none gap-7 items-center m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-main no-underline text-sm font-medium transition-colors hover:text-[#D4B856]">
                {link.text}
              </a>
            </li>
          ))}
          <li><LanguageToggle label={content.nav.languageSwitch} onClick={toggleLanguage} /></li>
          <li><ThemeToggle theme={theme} onClick={toggleTheme} lightLabel={content.nav.themeLight} darkLabel={content.nav.themeDark} /></li>
        </ul>

        <div className="flex md:hidden items-center gap-2.5">
          <LanguageToggle label={content.nav.languageSwitch} onClick={toggleLanguage} compact />
          <ThemeToggle theme={theme} onClick={toggleTheme} lightLabel={content.nav.themeLight} darkLabel={content.nav.themeDark} mobile />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="bg-transparent border border-[rgba(212,184,86,0.5)] rounded-lg px-2.5 py-2 cursor-pointer flex flex-col gap-1 transition-all hover:border-[#D4B856]"
            aria-label={content.nav.menuLabel}
          >
            <span className={`block w-5 h-0.5 bg-[#D4B856] rounded transition-all origin-center ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <span className={`block w-5 h-0.5 bg-[#D4B856] rounded transition-all ${mobileMenuOpen ? 'opacity-0 scale-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-[#D4B856] rounded transition-all origin-center ${mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden fixed top-[85px] right-0 left-0 z-[999] nav-surface backdrop-blur-xl border-b border-[rgba(212,184,86,0.2)] p-5 flex flex-col gap-0 animate-slide-down">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-4 text-base font-semibold border-b border-[rgba(212,184,86,0.15)] text-main no-underline flex items-center gap-2 transition-colors hover:text-[#D4B856]"
            >
              <ChevronLeft className="w-4 h-4 text-[#D4B856] rtl-icon" /> {link.text}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

function Logo({ subtitle }: { subtitle: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex items-center justify-center">
        <div className="relative w-14 h-14 bg-gradient-to-br from-[rgba(212,184,86,0.15)] to-[rgba(212,184,86,0.05)] border-2 border-[rgba(212,184,86,0.8)] rounded-full animate-box-pulse overflow-hidden shadow-lg">
          <img src="/logo.png" alt="SMS Logo" className="w-full h-full object-cover p-0.5" />
        </div>
      </div>
      <div>
        <div className="text-xl font-extrabold text-[#D4B856] leading-[1.1] tracking-tight">SMS</div>
        <div className="text-[10px] text-muted font-medium uppercase tracking-wider">{subtitle}</div>
      </div>
    </div>
  );
}

function LanguageToggle({ label, onClick, compact = false }: { label: string; onClick: () => void; compact?: boolean }) {
  return (
    <button type="button" onClick={onClick} className={`bg-[rgba(212,184,86,0.12)] border border-[rgba(212,184,86,0.4)] rounded-lg ${compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-1.5 text-sm'} cursor-pointer font-bold text-[#D4B856] transition-all hover:bg-[rgba(212,184,86,0.22)] flex items-center gap-2`} aria-label="Switch language">
      <Globe className="w-3 h-3" /> {label}
    </button>
  );
}

function ThemeToggle({ theme, onClick, lightLabel, darkLabel, mobile = false }: { theme: 'dark' | 'light'; onClick: () => void; lightLabel: string; darkLabel: string; mobile?: boolean }) {
  const size = mobile ? 'w-[30px] h-[30px] text-sm' : 'w-[34px] h-[34px] text-base';
  const isDark = theme === 'dark';
  return (
    <button type="button" onClick={onClick} className="flex items-center gap-0 bg-[rgba(212,184,86,0.14)] border border-[rgba(212,184,86,0.4)] rounded-full p-[3px] cursor-pointer transition-all hover:border-[#D4B856] hover:bg-[rgba(212,184,86,0.22)]" aria-label={isDark ? lightLabel : darkLabel} title={isDark ? lightLabel : darkLabel}>
      <span className={`${size} rounded-full flex items-center justify-center ${!isDark ? 'bg-gradient-to-br from-[#D4B856] to-[#B8941F] shadow-[0_2px_10px_rgba(212,184,86,0.6)]' : 'opacity-45'}`}>☀️</span>
      <span className={`${size} rounded-full flex items-center justify-center ${isDark ? 'bg-gradient-to-br from-[#D4B856] to-[#B8941F] shadow-[0_2px_10px_rgba(212,184,86,0.6)]' : 'opacity-45'}`}>🌙</span>
    </button>
  );
}
