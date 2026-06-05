import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { Button } from '../ui';
import { contactInfo, getContent } from '../../data/content';
import { useSitePreferences } from '../../context/SitePreferences';

export function Contact() {
  const { language } = useSitePreferences();
  const content = getContent(language);

  return (
    <section id="contact" className="contact-surface border-t border-b border-[rgba(201,168,76,0.12)] py-20 px-[5%] text-center">
      <span className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[3px] block mb-4">{content.contactSection.label}</span>
      <div className="w-[60px] h-[3px] bg-gradient-to-br from-[#C9A84C] to-[#a07c30] rounded-xl mx-auto mb-5" />
      <h2 className="text-[clamp(28px,4vw,44px)] font-extrabold mb-5 text-main">
        {content.contactSection.title} <span className="text-[#C9A84C]">{content.contactSection.highlight}</span>
      </h2>
      <p className="text-muted text-base max-w-[600px] mx-auto mb-10 leading-relaxed">{content.contactSection.description}</p>

      <div className="flex gap-4 justify-center flex-wrap mb-12">
        <Button href={`tel:${contactInfo.phones[0]}`} variant="primary" icon={<Phone className="w-5 h-5" />}>{content.contactSection.call}</Button>
        <Button href={contactInfo.whatsapp} variant="outline" icon={<MessageCircle className="w-5 h-5" />} external>{content.contactSection.whatsapp}</Button>
        <Button href={contactInfo.mapsUrl} variant="outline" icon={<MapPin className="w-5 h-5" />} external>{content.contactSection.map}</Button>
      </div>

      <Map title={content.contactSection.mapTitle} address={contactInfo.address[language]} language={language} />
    </section>
  );
}

function Map({ title, address, language }: { title: string; address: string; language: 'ar' | 'en' }) {
  const { coordinates, mapsUrl } = contactInfo;
  return (
    <div className="max-w-[800px] mx-auto rounded-2xl overflow-hidden border border-[rgba(201,168,76,0.12)] shadow-[0_10px_40px_rgba(0,0,0,0.25)]">
      <iframe src={`https://maps.google.com/maps?q=${coordinates.lat},${coordinates.lng}&output=embed&hl=${language}`} height={380} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={title} className="border-none w-full block" />
      <div className="card-surface p-4 px-5">
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-muted text-sm no-underline transition-colors hover:text-[#C9A84C]">
          <MapPin className="w-4 h-4 text-[#C9A84C]" />{address}
        </a>
      </div>
    </div>
  );
}
