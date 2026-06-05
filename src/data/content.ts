import { Zap, Search, Truck, Headphones, FileText, Award, Gem, Shield, Thermometer } from 'lucide-react';
import type { Language } from '../context/SitePreferences';

export const contactInfo = {
  phones: ['+97125826116', '+971555439773'],
  email: 'sms.clearance@gmail.com',
  whatsapp: 'https://wa.me/97125826116',
  mapsUrl: 'https://maps.app.goo.gl/kpjGWBWZjTNgoVWXA',
  coordinates: { lat: 24.1262619, lng: 51.6310202 },
  address: {
    ar: 'اس ام اس للتخليص الجمركي - منفذ الغويفات الحدودي - أبوظبي',
    en: 'SMS Customs Clearance - Al Ghuwaifat Border Post - Abu Dhabi',
  },
};

const localizedContent = {
  ar: {
    brand: {
      name: 'SMS',
      subtitle: 'للتخليص الجمركي',
      footerDescription: 'شريككم الموثوق في التخليص الجمركي والمعاملات البيطرية في منفذ الغويفات. حاصلون على التقييم الماسي لجمارك أبوظبي بفضل جودة الخدمة ودقة الإنجاز على مدار الساعة.',
    },
    nav: {
      services: 'خدماتنا',
      why: 'لماذا نحن',
      contact: 'تواصل معنا',
      languageSwitch: 'EN',
      themeLight: 'وضع فاتح',
      themeDark: 'وضع داكن',
      menuLabel: 'فتح القائمة',
    },
    hero: {
      badge: 'التقييم الماسي - جمارك أبوظبي',
      titlePrefix: 'تخليص جمركي ومعاملات',
      titleHighlight: 'بيطرية احترافية',
      subtitle: 'نخدمكم في منفذ الغويفات الحدودي لتخليص ناقلات السيارات، البرادات، والبضائع (دخول وخروج) على مدار الساعة 24/7.',
      primaryCta: 'تواصل معنا الآن',
      secondaryCta: 'خدماتنا',
    },
    servicesSection: {
      label: 'خدماتنا المتميزة',
      title: 'نقدم',
      highlight: 'أفضل الخدمات',
      subtitle: 'حلول تخليص جمركي متكاملة تشمل المعاملات البيطرية والشحن البري عبر منفذ الغويفات وفق أعلى معايير الجودة.',
    },
    services: [
      { icon: Thermometer, title: 'المعاملات البيطرية', description: 'تخليص متخصص لجميع الشحنات والمعاملات البيطرية بدقة وسرعة لضمان سلامة وانسيابية البضائع.' },
      { icon: Truck, title: 'تخليص ناقلات السيارات والبرادات', description: 'إنجاز إجراءات الدخول والخروج للشاحنات والبرادات عبر منفذ الغويفات بكفاءة عالية.' },
      { icon: Zap, title: 'تخليص جمركي سريع', description: 'إنجاز كافة المعاملات الجمركية بكفاءة مع الحفاظ على الدقة في كل مرحلة.' },
      { icon: Search, title: 'متابعة المعاملات', description: 'متابعة مستمرة ومنظمة لمعاملاتكم من لحظة البدء وحتى اكتمال الإجراءات بنجاح.' },
      { icon: Headphones, title: 'دعم 24/7', description: 'فريقنا متواجد في منفذ الغويفات لخدمتكم على مدار الساعة طوال أيام الأسبوع.' },
      { icon: FileText, title: 'شهادات الخروج والترانزيت', description: 'تجهيز وثائق الترانزيت وشهادات الخروج وإجراءات استرجاع الضريبة باحترافية.' },
    ],
    featuresSection: {
      label: 'مميزاتنا',
      title: 'لماذا',
      highlight: 'تختارنا؟',
      subtitle: 'نحرص على تقديم تجربة تخليص جمركي موثوقة تجمع بين الخبرة في منفذ الغويفات والالتزام بالتقييم الماسي.',
    },
    features: [
      { icon: Award, title: 'التقييم الماسي', description: 'حاصلون على أعلى تقييم من جمارك أبوظبي لالتزامنا بمعايير الجودة والتميز.' },
      { icon: Zap, title: 'خدمة 24/7', description: 'نعمل على مدار الساعة لضمان عدم تأخر شحناتكم في أي وقت.' },
      { icon: Gem, title: 'خبرة منفذ الغويفات', description: 'معرفة تامة بكافة إجراءات منفذ الغويفات لتسهيل دخول وخروج البضائع.' },
      { icon: Shield, title: 'الموثوقية', description: 'نبني علاقتنا مع العملاء على الثقة، الشفافية، والالتزام الكامل بالمواعيد.' },
    ],
    stats: [
      { value: '+100,000', label: 'معاملة منجزة' },
      { value: '💎', label: 'تقييم ماسي', isEmoji: true },
      { value: '24/7', label: 'دعم متواصل' },
    ],
    missionSection: { label: 'من نحن', title: 'مهمتنا', highlight: 'ورؤيتنا' },
    missions: [
      { title: 'مهمتنا', description: 'تقديم خدمات تخليص جمركي وبيطري دقيقة وسريعة، مع جعل انسيابية حركة البضائع عبر الحدود أولوية قصوى.' },
      { title: 'رؤيتنا', description: 'أن نكون الخيار الأول للتخليص الجمركي في منفذ الغويفات، ونرتقي بخدماتنا لتواكب التطور اللوجستي العالمي.' },
    ],
    contactSection: {
      label: 'ابدأ معنا اليوم', title: 'تواصل معنا', highlight: 'الآن',
      description: 'احصل على خدمات تخليص جمركي عالية الجودة في منفذ الغويفات. فريقنا جاهز لمساعدتكم 24/7.',
      call: 'اتصل بنا', whatsapp: 'واتساب', map: 'الموقع على الخريطة', mapTitle: 'موقع اس ام اس للتخليص الجمركي على الخريطة',
    },
    form: {
      label: 'راسلنا', title: 'أرسل لنا', highlight: 'استفسارك',
      subtitle: 'اكتب بياناتك ورسالتك، وسيصل الاستفسار مباشرة إلى بريدنا الإلكتروني.',
      nameLabel: 'الاسم الكامل', namePlaceholder: 'اكتب اسمك الكامل',
      phoneLabel: 'رقم الهاتف', phonePlaceholder: 'مثال: +971XXXXXXXXX',
      emailLabel: 'البريد الإلكتروني', emailPlaceholder: 'example@email.com',
      messageLabel: 'رسالتك', messagePlaceholder: 'اكتب تفاصيل استفسارك هنا...',
      submit: 'إرسال الاستفسار', sending: 'جارٍ الإرسال...',
      success: 'تم إرسال الاستفسار بنجاح. سنرد عليك في أقرب وقت ممكن.',
      error: 'تعذر إرسال الرسالة الآن. يمكنك التواصل معنا مباشرة عبر البريد أو واتساب.',
      honeypot: 'اترك هذا الحقل فارغًا',
    },
    footer: { quickLinks: 'روابط سريعة', contact: 'تواصل معنا', copyright: '© 2026 SMS للتخليص الجمركي. جميع الحقوق محفوظة.' },
    quickLinks: [
      { href: '#services', text: 'خدماتنا' },
      { href: '#why', text: 'لماذا نحن' },
      { href: '#mission', text: 'مهمتنا ورؤيتنا' },
      { href: '#contact', text: 'تواصل معنا' },
    ],
  },
  en: {
    brand: {
      name: 'SMS',
      subtitle: 'Customs Clearance',
      footerDescription: 'Your trusted partner for customs clearance and veterinary services at Ghuwaifat Border. Abu Dhabi Customs Diamond Rated for quality and 24/7 excellence.',
    },
    nav: {
      services: 'Services', why: 'Why Us', contact: 'Contact', languageSwitch: 'AR', themeLight: 'Light mode', themeDark: 'Dark mode', menuLabel: 'Open menu',
    },
    hero: {
      badge: 'Diamond Rating - Abu Dhabi Customs', titlePrefix: 'Professional Customs &', titleHighlight: 'Veterinary Clearance',
      subtitle: 'Serving you at Ghuwaifat Border Post for trucks, reefers, and cargo (Inbound/Outbound) 24/7.', primaryCta: 'Contact us now', secondaryCta: 'Our services',
    },
    servicesSection: {
      label: 'Premium Services', title: 'We deliver', highlight: 'the right solutions',
      subtitle: 'Integrated customs solutions including veterinary inspection and land freight at Ghuwaifat Border according to top quality standards.',
    },
    services: [
      { icon: Thermometer, title: 'Veterinary Services', description: 'Specialized clearance for all veterinary-related shipments with precision and speed.' },
      { icon: Truck, title: 'Truck & Reefer Clearance', description: 'Efficient processing for trucks and reefers entering or exiting the UAE via Ghuwaifat Border.' },
      { icon: Zap, title: 'Fast Customs Clearance', description: 'Efficient processing of customs transactions while maintaining accuracy at every stage.' },
      { icon: Search, title: 'Transaction Follow-up', description: 'Structured, continuous follow-up from the first step until the transaction is completed successfully.' },
      { icon: Headphones, title: '24/7 Support', description: 'Our team is stationed at Ghuwaifat Border to serve you 24 hours a day, 7 days a week.' },
      { icon: FileText, title: 'Exit Certificates & Transit', description: 'Professional preparation of transit documents, exit certificates, and tax-refund procedures.' },
    ],
    featuresSection: {
      label: 'Our Strengths', title: 'Why', highlight: 'choose us?',
      subtitle: 'We provide a dependable customs experience combining Ghuwaifat Border expertise with Diamond-rated commitment.',
    },
    features: [
      { icon: Award, title: 'Diamond Rating', description: 'Highest rating from Abu Dhabi Customs for our commitment to quality and excellence.' },
      { icon: Zap, title: '24/7 Service', description: 'Working around the clock to ensure your shipments are never delayed.' },
      { icon: Gem, title: 'Ghuwaifat Expertise', description: 'Full knowledge of Ghuwaifat Border procedures to facilitate smooth cargo flow.' },
      { icon: Shield, title: 'Reliability', description: 'Building client relationships on trust, transparency, and strict adherence to deadlines.' },
    ],
    stats: [
      { value: '+100,000', label: 'Completed Transactions' },
      { value: '💎', label: 'Diamond Rating', isEmoji: true },
      { value: '24/7', label: 'Continuous Support' },
    ],
    missionSection: { label: 'About Us', title: 'Our mission', highlight: 'and vision' },
    missions: [
      { title: 'Our Mission', description: 'To provide accurate, fast customs and veterinary services, making cross-border cargo flow our top priority.' },
      { title: 'Our Vision', description: 'To be the first choice for customs clearance at Ghuwaifat Border, evolving our services with global logistics standards.' },
    ],
    contactSection: {
      label: 'Start with us today', title: 'Contact us', highlight: 'now',
      description: 'Get high-quality customs support at Ghuwaifat Border. Our team is ready to assist you 24/7.',
      call: 'Call us', whatsapp: 'WhatsApp', map: 'View on map', mapTitle: 'SMS Customs Clearance location on the map',
    },
    form: {
      label: 'Send a message', title: 'Send us', highlight: 'your inquiry',
      subtitle: 'Enter your details and message, and your inquiry will be delivered directly to our inbox.',
      nameLabel: 'Full name', namePlaceholder: 'Enter your full name',
      phoneLabel: 'Phone number', phonePlaceholder: 'Example: +971XXXXXXXXX',
      emailLabel: 'Email address', emailPlaceholder: 'example@email.com',
      messageLabel: 'Your message', messagePlaceholder: 'Write your inquiry details here...',
      submit: 'Send inquiry', sending: 'Sending...',
      success: 'Your inquiry was sent successfully. We will get back to you as soon as possible.',
      error: 'The message could not be sent right now. You can contact us directly by email or WhatsApp.',
      honeypot: 'Leave this field empty',
    },
    footer: { quickLinks: 'Quick links', contact: 'Contact us', copyright: '© 2026 SMS Customs Clearance. All rights reserved.' },
    quickLinks: [
      { href: '#services', text: 'Services' },
      { href: '#why', text: 'Why Us' },
      { href: '#mission', text: 'Mission & Vision' },
      { href: '#contact', text: 'Contact' },
    ],
  },
} as const;

export function getContent(language: Language) {
  return localizedContent[language];
}
