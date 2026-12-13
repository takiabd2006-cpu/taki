import React, { useMemo, useState } from 'react';
import { clinic } from './config';

const content = {
  fr: {
    nav: ['Accueil', 'Services', 'À propos', 'Galerie', 'Avis', 'Contact'],
    eyebrow: 'La santé de vos compagnons, notre priorité',
    title: 'Ils méritent les meilleurs soins.',
    intro: 'Une attention bienveillante et des soins vétérinaires pour accompagner vos animaux à chaque étape de leur vie.',
    book: 'Prendre rendez-vous', more: 'Découvrir le cabinet',
    trusted: 'Des soins attentifs, à chaque visite',
    servicesEyebrow: 'Nos expertises', servicesTitle: 'Des soins adaptés à chaque compagnon', servicesIntro: 'Un accompagnement vétérinaire avec écoute, douceur et professionnalisme.',
    services: [
      ['Consultation', 'Un examen clinique et des conseils adaptés aux besoins de votre animal.'],
      ['Vaccination', 'La prévention et le suivi vaccinal pour protéger la santé de votre compagnon.'],
      ['Chirurgie', 'Une prise en charge attentive avant, pendant et après l’intervention.'],
      ['Stérilisation', 'Des conseils et un accompagnement pour une intervention en toute sérénité.'],
      ['Toilettage', 'Des soins d’hygiène et de confort adaptés à votre animal.']
    ],
    aboutEyebrow: 'À propos du cabinet', aboutTitle: 'La confiance commence par l’écoute.', aboutText: 'Le Cabinet Vétérinaire Batna vous accueille pour le suivi et les soins de vos animaux. Notre priorité : vous apporter des explications claires et une prise en charge attentive.',
    doctorLabel: 'Votre vétérinaire', photoPending: 'Photo du vétérinaire à ajouter',
    galleryEyebrow: 'Notre galerie', galleryTitle: 'Le cabinet en images', galleryText: 'Les photos authentiques du cabinet et des animaux seront ajoutées ici.',
    reviewsEyebrow: 'Votre confiance nous encourage', reviewsTitle: 'Les avis de nos clients', reviewsText: 'Consultez les avis et partagez votre expérience sur Google.', reviewsButton: 'Voir les avis Google',
    contactEyebrow: 'Nous contacter', contactTitle: 'Votre compagnon a besoin de nous ?', contactText: 'Contactez le cabinet pour demander un rendez-vous ou obtenir des renseignements.',
    address: 'Adresse', phone: 'Téléphone', hours: 'Horaires', map: 'Ouvrir Google Maps',
    formTitle: 'Demander un rendez-vous', pet: 'Nom de votre animal', owner: 'Votre nom', service: 'Service souhaité', date: 'Date souhaitée', message: 'Informations complémentaires', send: 'Envoyer sur WhatsApp', choose: 'Choisir un service',
    footer: 'Tous droits réservés.', made: 'Conçu avec soin pour vos compagnons.',
    serviceOptions: ['Consultation', 'Vaccination', 'Chirurgie', 'Stérilisation', 'Toilettage', 'Autre'],
    required: 'Veuillez remplir votre nom et votre numéro de téléphone.'
  },
  ar: {
    nav: ['الرئيسية', 'الخدمات', 'من نحن', 'معرض الصور', 'آراء العملاء', 'اتصل بنا'],
    eyebrow: 'صحة حيواناتكم هي أولويتنا', title: 'حيواناتكم تستحق أفضل رعاية.',
    intro: 'رعاية بيطرية باهتمام ورفق لمرافقة حيواناتكم في مختلف مراحل حياتها.', book: 'احجز موعداً', more: 'اكتشف العيادة', trusted: 'رعاية واهتمام في كل زيارة',
    servicesEyebrow: 'خدماتنا', servicesTitle: 'رعاية مناسبة لكل حيوان', servicesIntro: 'مرافقة بيطرية تجمع بين حسن الاستماع والرفق والاحترافية.',
    services: [['الفحص والاستشارة', 'فحص سريري ونصائح مناسبة لاحتياجات حيوانكم.'], ['التلقيح', 'الوقاية والمتابعة بالتلقيحات لحماية صحة حيوانكم.'], ['الجراحة', 'متابعة واهتمام قبل التدخل الجراحي وأثناءه وبعده.'], ['التعقيم', 'إرشادات ومرافقة لضمان إجراء العملية في ظروف مريحة.'], ['التنظيف والعناية', 'خدمات النظافة والراحة المناسبة لحيوانكم.']],
    aboutEyebrow: 'عن العيادة', aboutTitle: 'الثقة تبدأ بحسن الاستماع.', aboutText: 'تستقبلكم عيادة Cabinet Vétérinaire Batna لمتابعة حيواناتكم وتقديم الرعاية اللازمة. أولويتنا تقديم شرح واضح وتكفل باهتمام.', doctorLabel: 'الطبيب البيطري', photoPending: 'ستضاف صورة الطبيب لاحقاً',
    galleryEyebrow: 'معرض الصور', galleryTitle: 'العيادة بالصور', galleryText: 'سنضيف هنا الصور الحقيقية للعيادة والحيوانات لاحقاً.',
    reviewsEyebrow: 'ثقتكم تشجعنا', reviewsTitle: 'آراء عملائنا', reviewsText: 'يمكنكم الاطلاع على التقييمات ومشاركة تجربتكم عبر Google.', reviewsButton: 'مشاهدة تقييمات Google',
    contactEyebrow: 'تواصلوا معنا', contactTitle: 'هل يحتاج حيوانكم إلى الرعاية؟', contactText: 'تواصلوا مع العيادة لطلب موعد أو الاستفسار عن الخدمات.', address: 'العنوان', phone: 'الهاتف', hours: 'أوقات العمل', map: 'افتح Google Maps',
    formTitle: 'طلب موعد', pet: 'اسم الحيوان', owner: 'اسمك', service: 'الخدمة المطلوبة', date: 'التاريخ المقترح', message: 'معلومات إضافية', send: 'إرسال عبر WhatsApp', choose: 'اختر الخدمة',
    footer: 'جميع الحقوق محفوظة.', made: 'صممنا الموقع بعناية من أجل حيواناتكم.', serviceOptions: ['فحص واستشارة', 'تلقيح', 'جراحة', 'تعقيم', 'تنظيف وعناية', 'أخرى'], required: 'يرجى إدخال اسمك ورقم هاتفك.'
  },
  en: {
    nav: ['Home', 'Services', 'About', 'Gallery', 'Reviews', 'Contact'],
    eyebrow: 'Your companions’ health comes first', title: 'They deserve the very best care.', intro: 'Compassionate veterinary care to support your pets through every stage of life.', book: 'Book an appointment', more: 'Discover the clinic', trusted: 'Thoughtful care at every visit',
    servicesEyebrow: 'What we do', servicesTitle: 'Care for every companion', servicesIntro: 'Veterinary support built on listening, kindness and professionalism.',
    services: [['Consultation', 'Clinical examinations and advice tailored to your pet.'], ['Vaccination', 'Preventive care and vaccination follow-up to protect your companion.'], ['Surgery', 'Attentive care before, during and after procedures.'], ['Sterilization', 'Guidance and support for a smooth procedure.'], ['Grooming', 'Hygiene and comfort care adapted to your pet.']],
    aboutEyebrow: 'About the clinic', aboutTitle: 'Trust begins with listening.', aboutText: 'Cabinet Vétérinaire Batna welcomes you for your pets’ care and follow-up. Our priority is clear guidance and attentive support.', doctorLabel: 'Your veterinarian', photoPending: 'Veterinarian photo coming soon',
    galleryEyebrow: 'Our gallery', galleryTitle: 'The clinic in pictures', galleryText: 'Authentic photos of the clinic and animals will be added here.',
    reviewsEyebrow: 'Your trust inspires us', reviewsTitle: 'Client reviews', reviewsText: 'Read reviews and share your experience on Google.', reviewsButton: 'Read Google reviews',
    contactEyebrow: 'Get in touch', contactTitle: 'Does your companion need care?', contactText: 'Contact the clinic to request an appointment or ask a question.', address: 'Address', phone: 'Phone', hours: 'Opening hours', map: 'Open Google Maps',
    formTitle: 'Request an appointment', pet: 'Pet’s name', owner: 'Your name', service: 'Service needed', date: 'Preferred date', message: 'Additional information', send: 'Send via WhatsApp', choose: 'Choose a service',
    footer: 'All rights reserved.', made: 'Made with care for your companions.', serviceOptions: ['Consultation', 'Vaccination', 'Surgery', 'Sterilization', 'Grooming', 'Other'], required: 'Please enter your name and phone number.'
  }
};

const icons = ['✚', '✳', '⚕', '♡', '✧'];
function PhotoPlaceholder({ label, className = '' }) {
  return <div className={`photo-placeholder ${className}`} aria-label={label}><span className="photo-mark">✧</span><span>{label}</span></div>;
}

export default function App() {
  const [lang, setLang] = useState('fr');
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ owner: '', phone: '', pet: '', service: '', date: '', message: '' });
  const [error, setError] = useState('');
  const t = content[lang];
  const rtl = lang === 'ar';
  const navIds = ['accueil', 'services', 'apropos', 'galerie', 'avis', 'contact'];
  const nav = useMemo(() => t.nav.map((label, i) => ({ label, id: navIds[i] })), [t]);

  function update(field, value) { setForm(old => ({ ...old, [field]: value })); }
  function sendBooking(e) {
    e.preventDefault();
    if (!form.owner.trim() || !form.phone.trim()) { setError(t.required); return; }
    setError('');
    const lines = [
      `Appointment request - ${clinic.name}`,
      `Name: ${form.owner}`,
      `Phone: ${form.phone}`,
      `Pet: ${form.pet || 'Not specified'}`,
      `Service: ${form.service || 'Not specified'}`,
      `Preferred date: ${form.date || 'Flexible'}`,
      `Message: ${form.message || '—'}`
    ];
    const url = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return <div className="site" dir={rtl ? 'rtl' : 'ltr'}>
    <div className="topline"><div className="container topline-inner"><span>{t.trusted}</span><div className="top-contact"><a href={`tel:${clinic.phoneDisplay.replaceAll(' ', '')}`}>{clinic.phoneDisplay}</a><span className="gold-dot"/> <span>Batna, Algérie</span></div></div></div>
    <header className="header"><div className="container header-inner">
      <a className="brand" href="#accueil" aria-label={clinic.name}><span className="brand-symbol">✚</span><span><strong>{clinic.name}</strong><small>{clinic.doctor}</small></span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>{nav.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}</a>)}</nav>
      <div className="header-actions"><div className="language-switch" aria-label="Language selector">{['fr','ar','en'].map(l => <button key={l} className={lang === l ? 'active' : ''} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}</div><a className="button button-small" href="#contact">{t.book}<span>↗</span></a><button className="menu-toggle" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation">☰</button></div>
    </div></header>

    <main>
      <section className="hero" id="accueil"><div className="hero-glow"/><div className="container hero-grid"><div className="hero-copy"><div className="eyebrow"><span/> {t.eyebrow}</div><h1>{t.title}</h1><p className="hero-intro">{t.intro}</p><div className="hero-buttons"><a className="button" href="#contact">{t.book}<span>↗</span></a><a className="text-link" href="#services">{t.more} <span>→</span></a></div><div className="hero-note"><span className="note-icon">✦</span><span>{clinic.doctor}<small>{clinic.name}</small></span></div></div><div className="hero-visual"><PhotoPlaceholder label={t.photoPending} className="hero-photo"/><div className="hero-stamp"><span>CARE</span><strong>♡</strong><span>WITH HEART</span></div><div className="hero-caption"><span className="caption-line"/><span>BATNA · ALGÉRIE</span></div></div></div><div className="hero-bottom container"><span>01 / 06</span><span className="scroll-line"/><span>SCROLL TO DISCOVER</span></div></section>

      <section className="intro-strip"><div className="container intro-strip-inner"><span className="strip-star">✳</span><p>{t.trusted}</p><span className="strip-rule"/><span className="strip-location">BATNA · ALGERIA</span></div></section>

      <section className="section services-section" id="services"><div className="container"><div className="section-heading"><div><div className="eyebrow"><span/>{t.servicesEyebrow}</div><h2>{t.servicesTitle}</h2></div><p>{t.servicesIntro}</p></div><div className="service-grid">{t.services.map((service, i) => <article className="service-card" key={service[0]}><div className="service-top"><span className="service-icon">{icons[i]}</span><span className="service-number">0{i + 1}</span></div><h3>{service[0]}</h3><p>{service[1]}</p><a href="#contact" className="card-arrow" aria-label={t.book}>↗</a></article>)}</div></div></section>

      <section className="about-section" id="apropos"><div className="container about-grid"><div className="about-visual"><PhotoPlaceholder label={t.photoPending} className="about-photo"/><div className="about-seal"><span>VETERINARY</span><strong>✚</strong><span>CARE</span></div></div><div className="about-copy"><div className="eyebrow"><span/>{t.aboutEyebrow}</div><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><div className="doctor-signature"><span className="signature-mark">✦</span><div><strong>{clinic.doctor}</strong><small>{t.doctorLabel}</small></div></div><a className="text-link" href="#contact">{t.book} <span>→</span></a></div></div></section>

      <section className="section gallery-section" id="galerie"><div className="container"><div className="center-heading"><div className="eyebrow"><span/>{t.galleryEyebrow}</div><h2>{t.galleryTitle}</h2><p>{t.galleryText}</p></div><div className="gallery-grid"><PhotoPlaceholder label="" className="gallery-photo gallery-one"/><PhotoPlaceholder label="" className="gallery-photo gallery-two"/><PhotoPlaceholder label="" className="gallery-photo gallery-three"/></div></div></section>

      <section className="reviews-section" id="avis"><div className="container reviews-inner"><div className="review-ornament">“</div><div className="eyebrow"><span/>{t.reviewsEyebrow}</div><h2>{t.reviewsTitle}</h2><p>{t.reviewsText}</p><a className="button button-light" href={clinic.googleReviewsUrl} target="_blank" rel="noreferrer">{t.reviewsButton}<span>↗</span></a></div></section>

      <section className="section contact-section" id="contact"><div className="container"><div className="section-heading contact-heading"><div><div className="eyebrow"><span/>{t.contactEyebrow}</div><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div><a className="contact-phone" href={`tel:${clinic.phoneDisplay.replaceAll(' ', '')}`}>{clinic.phoneDisplay}<span>↗</span></a></div><div className="contact-grid"><div className="contact-details"><div className="detail-card"><span className="detail-icon">⌖</span><div><small>{t.address}</small><strong>{clinic.address}</strong><a href={clinic.mapUrl} target="_blank" rel="noreferrer">{t.map} ↗</a></div></div><div className="detail-card"><span className="detail-icon">◷</span><div><small>{t.hours}</small>{clinic.hours.map(h => <strong className="hours-row" key={h.days}>{h.days}<span>{h.time}</span></strong>)}</div></div><div className="detail-card"><span className="detail-icon">☎</span><div><small>{t.phone}</small><strong>{clinic.phoneDisplay}</strong><a href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp ↗</a></div></div><div className="map-panel"><div className="map-pattern"><span>⌖</span><strong>BATNA</strong><small>ALGÉRIE</small></div><a href={clinic.mapUrl} target="_blank" rel="noreferrer">{t.map} ↗</a></div></div>
      <form className="booking-form" onSubmit={sendBooking}><div className="form-title"><span>✦</span><h3>{t.formTitle}</h3></div><div className="form-row"><label>{t.owner}<input value={form.owner} onChange={e => update('owner', e.target.value)} required /></label><label>{lang === 'ar' ? 'رقم الهاتف' : lang === 'en' ? 'Phone number' : 'Téléphone'}<input type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} required /></label></div><div className="form-row"><label>{t.pet}<input value={form.pet} onChange={e => update('pet', e.target.value)} /></label></div><div className="form-row"><label>{t.service}<select value={form.service} onChange={e => update('service', e.target.value)}><option value="">{t.choose}</option>{t.serviceOptions.map(s => <option key={s}>{s}</option>)}</select></label><label>{t.date}<input type="date" value={form.date} onChange={e => update('date', e.target.value)} /></label></div><label>{t.message}<textarea rows="4" value={form.message} onChange={e => update('message', e.target.value)} /></label>{error && <p className="form-error">{error}</p>}<button className="button form-submit" type="submit">{t.send}<span>↗</span></button><p className="form-hint">WhatsApp will open with your request ready to send.</p></form></div></div></section>
    </main>

    <footer className="footer"><div className="container footer-top"><a className="brand brand-footer" href="#accueil"><span className="brand-symbol">✚</span><span><strong>{clinic.name}</strong><small>{clinic.doctor}</small></span></a><p>{t.made}</p><div className="social-links">{clinic.facebookUrl ? <a href={clinic.facebookUrl} target="_blank" rel="noreferrer">Facebook ↗</a> : <span>Facebook</span>}{clinic.instagramUrl ? <a href={clinic.instagramUrl} target="_blank" rel="noreferrer">Instagram ↗</a> : <span>Instagram</span>}</div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {clinic.name}. {t.footer}</span><a href="#accueil">BACK TO TOP ↑</a></div></footer>
    <a className="floating-whatsapp" href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">◉</a>
  </div>;
}
