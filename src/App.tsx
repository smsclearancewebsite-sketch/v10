import { useEffect, useRef } from 'react';
import {
  Navbar,
  Hero,
  Services,
  WhyUs,
  Mission,
  Contact,
  ContactForm,
  Footer,
} from './components/sections';
import { useSitePreferences } from './context/SitePreferences';

export default function App() {
  const { direction, language } = useSitePreferences();
  const particlesRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>();
  const particlesArray = useRef<Array<{ x: number; y: number; vx: number; vy: number; el: HTMLDivElement }>>([]);

  useEffect(() => {
    // Redirect WWW to non-WWW
    if (typeof window !== 'undefined' && window.location.hostname.startsWith('www.')) {
      window.location.replace(window.location.href.replace('://www.', '://'));
    }

    // Performance: Ultra-lightweight particle system (only on desktop)
    const createParticles = () => {
      if (window.innerWidth <= 1024 || !particlesRef.current) return;
      
      const particleCount = 8; // Reduced from typical 20+
      particlesArray.current = [];
      particlesRef.current.innerHTML = '';
      
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'mouse-spotlight';
        particle.style.position = 'fixed';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1';
        particlesRef.current.appendChild(particle);
        
        particlesArray.current.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          el: particle,
        });
      }
    };

    const animateParticles = () => {
      particlesArray.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        
        if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1;
        if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1;
        
        p.el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      });
      
      requestRef.current = requestAnimationFrame(animateParticles);
    };

    createParticles();
    if (window.innerWidth > 1024) {
      requestRef.current = requestAnimationFrame(animateParticles);
    }

    // Audio greeting handler
    const handleFirstInteraction = () => {
      const audioPlayed = sessionStorage.getItem('welcomeAudioPlayed');
      if (!audioPlayed) {
        const audioSrc = language === 'ar' ? '/welcome_ar.mp3' : '/welcome_en.mp3';
        const audio = new Audio(audioSrc);
        audio.volume = 0.5; // Prevent audio shock
        audio.play().catch(err => console.log('Audio play failed:', err));
        sessionStorage.setItem('welcomeAudioPlayed', 'true');
      }
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('touchstart', handleFirstInteraction);

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [language]);

  return (
    <div className="font-cairo app-shell min-h-screen" dir={direction}>
      {/* Ambient & Interactive Background */}
      <div className="ambient-bg">
        <div ref={particlesRef}></div>
        <div className="ambient-orb orb-1"></div>
        <div className="ambient-orb orb-2"></div>
      </div>

      <Navbar />
      <main className="relative z-10 pt-[85px]">
        <Hero />
        <Services />
        <WhyUs />
        <Mission />
        <Contact />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
