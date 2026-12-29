'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import InquiryForm from './components/InquiryForm';
import styles from './page.module.css';
import ServiceGallery from './components/ServiceGallery';
import { servicePhotos } from './service-photos.mjs';

const CONTACT = {
  phone: '+385981947591',
  displayPhone: '098 1947 591',
  email: 'etome.24h@gmail.com',
  whatsapp: 'https://wa.me/385981947591',
  facebook: 'https://www.facebook.com/share/1JhZASZrJg/?mibextid=wwXIfr',
  messenger: 'https://m.me/',
  instagram: 'https://ig.me/m/etome024',
  app: 'https://app-orcin-xi-37.vercel.app/',
};
const cardPhotos = {
  'Rušenja': ['rusenje-2026-11-30-03.jpeg', 'Rad na zidu — originalna fotografija EtoMe'],
  'Šut & odvoz': ['03-tobogan-za-utu.jpg', 'Tobogan za šutu uz zgradu'],
  'Čišćenje': ['10-tijekom-metenje-i-skupljanje.jpg', 'Metenje i skupljanje otpada u podrumu'],
  'Dvorište': ['dvoriste-01.webp', 'Okućnica i stablo uz kuću'],
  'Pranje i čišćenje': ['brod-wash-07.jpg', 'Ručno pranje bokobrana broda'],
  'Selidbe': ['selidbe-2026-11-30-01.jpeg', 'Originalni EtoMe kombi za prijevoz'],
};
const cardNames = { 'Šut & odvoz': 'Šut i odvoz', 'Pranje i čišćenje': 'Brod & Wash', MARKETING: 'Marketing' };
const cardCopy = ['Rušenje i štemanje.', 'Šuta van. Bez brige.', 'Do zadnjeg kuta.', 'Uredimo prostor.', 'Od palube do obale.', 'Pomažemo u svemu.', 'Tvoj posao, vidljiviji.'];
const cardIcons = [
  'M3 11 12 3l9 8M5 10v11h14V10M9 21v-7h6v7',
  'M2 5h12v12H2zM14 10h5l3 4v3h-8M5 17v3m13-3v3',
  'm15 3-4 12M7 15h8l4 6H3zM10 6h3',
  'M4 21V9m8 12V9m8 12V9M2 12h20M2 18h20M4 9l2-5 2 5m2 0 2-5 2 5m2 0 2-5 2 5',
  'M3 15h18l-4 5H7zM12 3v12M12 4l7 8h-7M2 22h20',
  'm3 7 9-4 9 4v13l-9 3-9-3zM3 7l9 4 9-4M12 11v12M7 5l10 4',
  'M3 8h4l11-5v18L7 16H3zM7 16l2 6h4l-2-4M21 8v8',
];
const services = [
  { title: 'Rušenja', description: 'Stanovi, kupaonice, zidovi i štemanje.' },
  { title: 'Šut & odvoz', description: 'Odvoz šute i otpada – toboganom direkt u kombi.' },
  { title: 'Čišćenje', description: 'Čišćenje stanova, podruma i poslovnih prostora.' },
  { title: 'Dvorište', description: 'Košnja, krčenje, okućnice, maslinici i dvorišta.' },
  { title: 'Pranje i čišćenje', description: 'Pranje brodova, terasa, kamenih površina, okućnica, dvorišta i drugih vanjskih prostora. Uklanjanje nečistoća, pranje i uređivanje – sve što treba da prostor ponovno zablista.', additionalText: 'Od broda do podruma i dvora – EtoMe rješava!' },
  { title: 'Selidbe', description: 'Namještaj, stvari i odvoz bez filozofije.' },
  {
    title: 'MARKETING',
    description: 'Reels/video, društvene mreže, vizuali i WWW stranice.',
    details: {
      heading: 'MARKETING – Tvoj posao zaslužuje da se vidi!',
      items: [
        'Izrada WWW stranica',
        'Izrada promotivnih Reels i drugih videozapisa',
        'Vizuali i plakati za digitalnu promociju',
        'Obrada fotografija i videozapisa',
        'Sadržaj za Instagram, TikTok i Facebook',
        'Promocija malih tvrtki i obrta',
        'Kreativno predstavljanje proizvoda, usluga i nekretnina',
      ],
      description: 'Ti pošalješ fotografije i snimke, a mi ih pretvaramo u promotivni sadržaj za tvoj posao.',
      cta: 'Javi nam se i pokaži svoj posao!',
    },
  },
];
const actionStyle = { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 48, borderRadius: 12, padding: '12px 14px', textDecoration: 'none', fontWeight: 900, textAlign: 'center' };

export default function Home() {
  const serviceDialog = useRef(null);
  const [selectedService, setSelectedService] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', content: 'Bok! 👋 Ja sam EtoMe AI. Reci što ti treba i složit ćemo rješenje.' }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selectedService && !chatOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') { setSelectedService(null); setChatOpen(false); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener('keydown', onKeyDown); };
  }, [selectedService, chatOpen]);

  useEffect(() => {
    if (!selectedService) return;
    const opener = document.activeElement;
    const dialog = serviceDialog.current;
    dialog.querySelector('button')?.focus();
    const trapFocus = (event) => {
      if (event.key !== 'Tab') return;
      const items = dialog.querySelectorAll('button, a[href]');
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    dialog.addEventListener('keydown', trapFocus);
    return () => { dialog.removeEventListener('keydown', trapFocus); opener?.focus(); };
  }, [selectedService]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;
    const next = [...messages, { role: 'user', content: text }];
    setMessages(next); setInput(''); setLoading(true);
    try {
      const response = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next }) });
      const data = await response.json();
      setMessages([...next, { role: 'assistant', content: data.reply || 'Trenutno ne mogu odgovoriti. Nazovi nas direktno.' }]);
    } catch {
      setMessages([...next, { role: 'assistant', content: 'AI je trenutno nedostupan. Nazovi nas na 098 1947 591.' }]);
    } finally { setLoading(false); }
  }


  return (
    <main className={styles.page} id="pocetna">
      <header className={styles.header}>
        <a className={styles.wordmark} href="#pocetna" aria-label="EtoMe24h — Početna">EtoMe<span>24h</span></a>
        <nav aria-label="Glavni izbornik">
          <a href="#pocetna">Početna</a><a href="#usluge">Usluge</a><a href="#marketing">Marketing</a><a href="#o-nama">O nama</a><a href="#kontakt">Kontakt</a>
        </nav>
      </header>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>NEMA ČEKANJA. NEMA IZGOVORA.</p>
          <div className={styles.heroBrand} aria-hidden="true">EtoMe<span>24h</span></div>
          <h1 id="hero-title">Od broda do podruma<br />i dvora – <em>EtoMe rješava!</em></h1>
          <p className={styles.location}>→ Split • Dalmacija • Šire.</p>
          <div className={styles.heroActions}><a className={styles.yellowButton} href="#upit">Što triba napravit? →</a><a className={styles.outlineButton} href={`tel:${CONTACT.phone}`}>☎ {CONTACT.displayPhone}</a></div>
        </div>
        <figure className={styles.heroVisual}>
          <Image src="/slike/etome-ducato-original.jpeg" alt="Originalni EtoMe Ducato na terenu" width={1200} height={1600} priority sizes="(max-width: 700px) 100vw, 45vw" className={styles.heroPhoto} />
          <figcaption>NAŠ KOMBI. NAŠ TEREN. TVOJ POZIV.</figcaption>
        </figure>
      </section>
      <section className={styles.serviceSection} id="usluge" aria-labelledby="services-title">
        <div className={styles.sectionLabel}><h2 id="services-title">Jedan broj. Sedam rješenja.</h2><span>Odaberi uslugu i pogledaj stvarne radove ↓</span></div>
        <div className={styles.services}>
          {services.map((service, index) => <button id={service.title === 'MARKETING' ? 'marketing' : undefined} className={`${styles.card} ${service.title === 'MARKETING' ? styles.marketingCard : ''}`} key={service.title} type="button" onClick={() => setSelectedService(service)} aria-label={`Otvori detalje: ${cardNames[service.title] || service.title}`}>
            {cardPhotos[service.title] ? <div className={styles.cardPhoto}><Image src={`/poslovi/${cardPhotos[service.title][0]}`} alt={cardPhotos[service.title][1]} fill sizes="(max-width: 700px) 50vw, (max-width: 1000px) 25vw, 15vw" /></div> : <div className={styles.marketingVisual} aria-hidden="true"><small>DIGITALNI DIO EKIPE</small><b>REELS.<br />VIZUALI.<br />WWW.</b><span>→</span></div>}
            <div className={styles.cardBody}><span className={styles.cardIcon} aria-hidden="true"><svg viewBox="0 0 24 26" width="27" height="29" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d={cardIcons[index]} /></svg></span><h3>{cardNames[service.title] || service.title}</h3><p>{cardCopy[index]}</p>{service.title === 'MARKETING' && <small>Reels i kratki video · Društvene mreže · Vizuali · Izrada WWW stranica</small>}<span className={styles.cardLink}>Pogledaj više →</span></div>
          </button>)}
        </div>
      </section>
      <section className={styles.bottomGrid} aria-label="Upit, područje rada i kontakt">
        <div className={styles.panel} id="upit"><p className={styles.eyebrow}>RECI ŠTO TREBA</p><h2>Što triba napravit?</h2><p className={styles.muted}>Pošalji nam upit. Dogovorit ćemo detalje.</p><InquiryForm services={services.map(service => cardNames[service.title] || service.title)} contact={CONTACT} /></div>
        <div className={`${styles.panel} ${styles.areaPanel}`} id="o-nama"><p className={styles.eyebrow}>PODRUČJE RADA</p><h2>Područje rada.<br /><em>Dalmacija i šire.</em></h2><ul className={styles.areaList}><li>Split</li><li>Dalmacija</li><li>Šire.</li></ul><p>Radimo na području Dalmacije, a po dogovoru i šire.</p><div className={styles.spaceNote}>Ako se isplati,<br />dolazimo i do svemira! 🚀</div><a className={styles.facebookReviews} href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Otvori Facebook recenzije EtoMe usluge za sve"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.973h-1.513c-1.49 0-1.955.93-1.955 1.885v2.263h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" /></svg><span>vidi recenzije</span></a><p className={styles.muted}>Putni troškovi i uvjeti za udaljene lokacije dogovaraju se unaprijed.</p></div>
        <div className={`${styles.panel} ${styles.contactPanel}`} id="kontakt"><p className={styles.eyebrow}>JEDAN POZIV I KREĆEMO</p><h2>POZOVI ETO.ME</h2><a className={styles.phone} href={`tel:${CONTACT.phone}`} aria-label={`Nazovi EtoMe ${CONTACT.displayPhone}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.05 8.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69A2 2 0 0 1 22 16.92Z" /></svg><span>{CONTACT.displayPhone}</span></a><div className={styles.contactIconRow} aria-label="Brzi kontakt"><a className={styles.socialIcon} href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 .8A15 15 0 0 0 3.1 23.5L1.2 31l7.7-1.9A15.1 15.1 0 1 0 16 .8Zm0 27.5a12.3 12.3 0 0 1-6.3-1.7l-.5-.3-4.6 1.2 1.2-4.5-.3-.5A12.4 12.4 0 1 1 16 28.3Z"/><path fill="currentColor" d="M22.8 18.7c-.4-.2-2.3-1.1-2.7-1.2-.4-.1-.6-.2-.9.2-.3.4-1 1.2-1.2 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3.1-2-1.1-1-1.9-2.3-2.1-2.7-.2-.4 0-.6.2-.8l.6-.7.4-.7c.1-.2 0-.5 0-.7-.1-.2-.9-2.1-1.2-2.8-.3-.7-.6-.6-.9-.6h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.5 1.5 3.7c.2.2 2.6 4 6.3 5.6.9.4 1.6.6 2.1.7.9.3 1.7.2 2.3.1.7-.1 2.3-.9 2.7-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.8-.5Z"/></svg></a><a className={styles.socialIcon} href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.973h-1.513c-1.49 0-1.955.93-1.955 1.885v2.263h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z"/></svg></a><a className={styles.socialIcon} href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2.2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2.2"/><circle cx="17.6" cy="6.6" r="1.2" fill="currentColor"/></svg></a><a className={styles.socialIcon} href={`mailto:${CONTACT.email}`} aria-label="E-mail" title="E-mail"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/><path d="m3.5 6 8.5 7 8.5-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></a></div><a className={styles.appButton} href={CONTACT.app} target="_blank" rel="noopener noreferrer">ETO.ME APP →</a><button className={styles.aiButton} type="button" onClick={() => setChatOpen(true)}>PITAJ ETO.ME AI →</button><p className={styles.contactSign}>Nema čekanja.<br /><em>Nema izgovora.</em></p></div>
      </section>
      <footer className={styles.footer}><div><strong>Brzo. Pouzdano. Profesionalno.</strong><span>Bez papirologije.</span></div><nav aria-label="Društvene mreže i e-mail"><a href="https://www.instagram.com/etome024/" target="_blank" rel="noopener noreferrer">Instagram →</a><a href="https://www.tiktok.com/@etome.24h" target="_blank" rel="noopener noreferrer">TikTok →</a><a href={`mailto:${CONTACT.email}`}>E-mail →</a></nav><small>EtoMe24h · Split • Dalmacija • Šire.</small></footer>
      <nav className={styles.mobileContact} aria-label="Brzi kontakt"><a href={`tel:${CONTACT.phone}`}>☎ Pozovi</a><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp →</a><a href="#upit">Pošalji upit →</a></nav>

      {selectedService && <div role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedService(null); }} style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: 'rgba(0,0,0,.82)', backdropFilter: 'blur(6px)' }}>
        <section ref={serviceDialog} role="dialog" aria-modal="true" aria-labelledby="service-modal-title" className={styles.serviceDialog} style={{ width: 'min(100%, 620px)', maxHeight: 'min(92vh, 850px)', overflowY: 'auto', background: '#151515', color: '#fff', border: '1px solid #393939', borderRadius: 22, boxShadow: '0 25px 90px rgba(0,0,0,.65)' }}>
          <div style={{ position: 'sticky', top: 0, zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '14px 22px', background: '#151515', borderBottom: '1px solid #393939' }}>
            <h2 id="service-modal-title" style={{ color: '#ffd400', fontSize: 28, margin: 0 }}>{selectedService.title}</h2>
            <button type="button" onClick={() => setSelectedService(null)} aria-label="Zatvori detalje" style={{ flexShrink: 0, width: 44, height: 44, border: '1px solid #555', borderRadius: 999, background: '#111', color: '#fff', fontSize: 28, cursor: 'pointer' }}>×</button>
          </div>
          <div style={{ padding: 22 }}>
            <p style={{ color: '#ddd', lineHeight: 1.6, margin: '0 0 18px' }}>{selectedService.description}</p>
            {selectedService.additionalText && <p style={{ color: '#ddd', lineHeight: 1.6 }}>{selectedService.additionalText}</p>}
            {servicePhotos[selectedService.title] ? <ServiceGallery key={selectedService.title} title={selectedService.title} photos={servicePhotos[selectedService.title]} /> : <p style={{ color: '#bbb', lineHeight: 1.6 }}>Za Marketing još nema objavljene galerije radova.</p>}
            {selectedService.details ? <div style={{ color: '#ddd', lineHeight: 1.65, fontSize: 17, marginBottom: 20 }}>
              <h3 style={{ color: '#ffd400', fontSize: 21, margin: '0 0 16px' }}>{selectedService.details.heading}</h3>
              <ul style={{ paddingLeft: 22, margin: '0 0 16px' }}>{selectedService.details.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <p>{selectedService.details.description}</p>
              <p style={{ color: '#ffd400', fontWeight: 900, marginBottom: 0 }}>{selectedService.details.cta}</p>
            </div> : <p style={{ color: '#ddd', lineHeight: 1.65, fontSize: 17, margin: '0 0 20px' }}>Svaki posao procjenjujemo pojedinačno. Pošalji nam upit i dogovorit ćemo detalje.</p>}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 10 }}><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" style={{ ...actionStyle, background: '#25d366', color: '#07180c' }}>WhatsApp</a><a href={`mailto:${CONTACT.email}`} style={{ ...actionStyle, background: '#ffd400', color: '#111' }}>E-mail</a><a href={`tel:${CONTACT.phone}`} style={{ ...actionStyle, background: '#fff', color: '#111' }}>Poziv · {CONTACT.displayPhone}</a>{selectedService.title === 'MARKETING' && <>
              <a href="https://www.instagram.com/etome024/" target="_blank" rel="noopener noreferrer" style={{ ...actionStyle, background: '#ffd400', color: '#111' }}>Instagram · @etome024</a>
              <a href="https://www.tiktok.com/@etome.24h" target="_blank" rel="noopener noreferrer" style={{ ...actionStyle, background: '#ffd400', color: '#111' }}>TikTok · @etome.24h</a>
            </>}</div>
          </div>
        </section>
      </div>}

      {chatOpen && <div role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setChatOpen(false); }} style={{ position: 'fixed', inset: 0, zIndex: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: 'rgba(0,0,0,.78)' }}>
        <section role="dialog" aria-modal="true" aria-labelledby="chat-title" style={{ width: 'min(100%, 460px)', height: 'min(680px, 90vh)', background: '#fff', color: '#111', borderRadius: 20, boxShadow: '0 20px 70px rgba(0,0,0,.6)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <header style={{ background: '#111', color: '#ffd400', padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 950 }}><span id="chat-title">🤖 EtoMe AI · Tu smo 24 sata</span><button onClick={() => setChatOpen(false)} aria-label="Zatvori AI asistenta" style={{ background: 'none', color: '#fff', border: 0, fontSize: 26, cursor: 'pointer' }}>×</button></header>
          <div style={{ flex: 1, overflowY: 'auto', padding: 14 }}>{messages.map((message, i) => <div key={i} style={{ margin: '8px 0', textAlign: message.role === 'user' ? 'right' : 'left' }}><span style={{ display: 'inline-block', maxWidth: '90%', padding: '10px 13px', borderRadius: 14, background: message.role === 'user' ? '#fff0a8' : '#eee', lineHeight: 1.5 }}>{message.content}</span></div>)}{loading && <div style={{ color: '#777', padding: 8 }}>EtoMe AI razmišlja…</div>}</div>
          <form onSubmit={(event) => { event.preventDefault(); sendMessage(); }} style={{ display: 'flex', gap: 8, padding: 10, borderTop: '1px solid #eee' }}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Napiši što ti treba…" aria-label="Poruka za EtoMe AI" style={{ minWidth: 0, flex: 1, border: '1px solid #ccc', borderRadius: 12, padding: 12, fontSize: 16 }} /><button type="submit" disabled={loading || !input.trim()} style={{ border: 0, borderRadius: 12, padding: '0 16px', background: '#ffd400', color: '#111', fontWeight: 900, cursor: loading ? 'wait' : 'pointer' }}>Pošalji</button></form>
        </section>
      </div>}
    </main>
  );
}
