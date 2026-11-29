'use client';

import { useEffect, useRef, useState } from 'react';
import ServiceGallery from './components/ServiceGallery';
import { servicePhotos } from './service-photos.mjs';

const CONTACT = {
  phone: '+385981947591',
  displayPhone: '098 1947 591',
  email: 'etome.24h@gmail.com',
  whatsapp: 'https://wa.me/385981947591',
};
const categories = ['Sve', 'Rušenja', 'Šut & odvoz', 'Čišćenje', 'Dvorište', 'Brod & wash', 'Selidbe', 'MARKETING'];
const services = [
  { title: 'Rušenja', description: 'Stanovi, kupaonice, zidovi i štemanje.', image: '/plakati/rusenje-horizontal.webp', alt: 'Originalni EtoMe plakat: Rušenje' },
  { title: 'Šut & odvoz', description: 'Odvoz šute i otpada – toboganom direkt u kombi.', image: '/plakati/sut-odvoz-horizontal.webp', alt: 'Originalni EtoMe plakat: Šut i odvoz' },
  { title: 'Čišćenje', description: 'Stanovi i prostori spremni za majstore.', image: '/plakati/ciscenje-horizontal.webp', alt: 'Originalni EtoMe plakat: Čišćenje' },
  { title: 'Dvorište', description: 'Košnja, krčenje, okućnice, maslinici i dvorišta.', image: '/plakati/dvoriste-horizontal.webp', alt: 'Originalni EtoMe plakat: Dvorište' },
  { title: 'Brod & wash', description: 'Peremo brode, kamen, bazen i sve što trpi pranje.', image: '/plakati/pranje-horizontal.webp', alt: 'Originalni EtoMe plakat: Pranje broda, kamena i bazena' },
  { title: 'Selidbe', description: 'Namještaj, stvari i odvoz bez filozofije.', image: '/plakati/selidbe-horizontal.webp', alt: 'Originalni EtoMe plakat: Selidbe' },
  {
    title: 'MARKETING',
    description: 'Tvoj posao zaslužuje da se vidi!',
    image: '/plakati/marketing.png',
    alt: 'Originalni EtoMe plakat: Marketing – Tvoj posao zaslužuje da se vidi!',
    details: {
      heading: 'MARKETING – Tvoj posao zaslužuje da se vidi!',
      items: [
        'Izrada promotivnih Reels videa',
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
  const [active, setActive] = useState('Sve');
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

  const visible = active === 'Sve' ? services : services.filter((service) => service.title === active);

  return (
    <main style={{ minHeight: '100vh', background: '#0b0b0b', color: '#fff' }}>
      <header style={{ maxWidth: 1100, margin: '0 auto', padding: '18px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div style={{ fontWeight: 950, fontSize: 28, letterSpacing: -1.5 }}>EtoMe<span style={{ color: '#ffd400' }}>24h</span></div>
        <a href={`tel:${CONTACT.phone}`} style={{ color: '#0b0b0b', background: '#ffd400', textDecoration: 'none', padding: '11px 17px', borderRadius: 999, fontWeight: 900, whiteSpace: 'nowrap' }}>📞 {CONTACT.displayPhone}</a>
      </header>
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '72px 20px 42px' }}>
        <div style={{ display: 'inline-block', padding: '7px 12px', border: '1px solid #ffd400', borderRadius: 999, color: '#ffd400', fontWeight: 800, marginBottom: 18 }}>SPLIT • DALMACIJA</div>
        <h1 style={{ fontSize: 'clamp(44px, 8vw, 86px)', lineHeight: .92, letterSpacing: -4, margin: 0, maxWidth: 900 }}>NEMA ČEKANJA.<br /><span style={{ color: '#ffd400' }}>NEMA IZGOVORA.</span></h1>
        <p style={{ fontSize: 21, color: '#c9c9c9', maxWidth: 650, lineHeight: 1.5 }}>Rušenja, šut, čišćenje, dvorišta, brodovi, pranje i selidbe. Jedan poziv i krećemo.</p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 26 }}>
          <a href={`tel:${CONTACT.phone}`} style={{ background: '#ffd400', color: '#111', textDecoration: 'none', padding: '15px 22px', borderRadius: 12, fontWeight: 950 }}>POZOVI ETO.ME →</a>
          <a href="https://etome.app/register" target="_blank" rel="noopener noreferrer" style={{ background: '#fff', color: '#111', textDecoration: 'none', padding: '15px 22px', borderRadius: 12, fontWeight: 900 }}>📱 ETO.ME APP →</a>
          <button type="button" onClick={() => setChatOpen(true)} style={{ background: '#202020', color: '#ffd400', border: '1px solid #ffd400', padding: '15px 22px', borderRadius: 12, fontWeight: 900, cursor: 'pointer' }}>🤖 PITAJ ETO.ME AI</button>
        </div>
      </section>
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '15px 20px 70px' }}>
        <h2 style={{ fontSize: 30, margin: '0 0 18px', letterSpacing: -1 }}>Što triba napravit?</h2>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 18 }}>
          {categories.map((category) => <button key={category} onClick={() => setActive(category)} style={{ whiteSpace: 'nowrap', border: active === category ? '2px solid #ffd400' : '1px solid #444', background: active === category ? '#ffd400' : '#151515', color: active === category ? '#111' : '#fff', padding: '10px 14px', borderRadius: 999, fontWeight: 800, cursor: 'pointer' }}>{category}</button>)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: 16 }}>
          {visible.map((service) => <button key={service.title} type="button" onClick={() => setSelectedService(service)} aria-label={`Otvori detalje: ${service.title}`} style={{ display: 'block', textAlign: 'left', padding: 0, overflow: 'hidden', cursor: 'pointer', background: '#151515', color: '#fff', border: '1px solid #303030', borderRadius: 18 }}>
            <img src={service.image} alt={service.alt} loading="lazy" style={{ display: 'block', width: '100%', height: 280, objectFit: 'contain', background: '#202020' }} />
            <div style={{ padding: '18px 20px 20px' }}><div style={{ color: '#ffd400', fontWeight: 950, fontSize: 19 }}>{service.title}</div><p style={{ color: '#bdbdbd', lineHeight: 1.5, margin: '9px 0 14px' }}>{service.description}</p><span style={{ color: '#ffd400', fontWeight: 900 }}>Detalji i kontakt →</span></div>
          </button>)}
        </div>
      </section>
      <footer style={{ borderTop: '1px solid #292929', padding: '24px 20px 40px', color: '#aaa', textAlign: 'center' }}>EtoMe24h · Split • Dalmacija · <a href={`tel:${CONTACT.phone}`} style={{ color: '#ffd400' }}>{CONTACT.displayPhone}</a></footer>

      {selectedService && <div role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedService(null); }} style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: 'rgba(0,0,0,.82)', backdropFilter: 'blur(6px)' }}>
        <section ref={serviceDialog} role="dialog" aria-modal="true" aria-labelledby="service-modal-title" style={{ width: 'min(100%, 620px)', maxHeight: 'min(92vh, 850px)', overflowY: 'auto', background: '#151515', color: '#fff', border: '1px solid #393939', borderRadius: 22, boxShadow: '0 25px 90px rgba(0,0,0,.65)' }}>
          <div style={{ position: 'sticky', top: 0, zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '14px 22px', background: '#151515', borderBottom: '1px solid #393939' }}>
            <h2 id="service-modal-title" style={{ color: '#ffd400', fontSize: 28, margin: 0 }}>{selectedService.title}</h2>
            <button type="button" onClick={() => setSelectedService(null)} aria-label="Zatvori detalje" style={{ flexShrink: 0, width: 44, height: 44, border: '1px solid #555', borderRadius: 999, background: '#111', color: '#fff', fontSize: 28, cursor: 'pointer' }}>×</button>
          </div>
          <div style={{ padding: 22 }}>
            {servicePhotos[selectedService.title] ? <ServiceGallery key={selectedService.title} title={selectedService.title} photos={servicePhotos[selectedService.title]} /> : <img src={selectedService.image} alt={selectedService.alt} style={{ display: 'block', width: '100%', height: 'clamp(320px, 55vh, 480px)', objectFit: 'contain', background: '#222', marginBottom: 20 }} />}
            {selectedService.details ? <div style={{ color: '#ddd', lineHeight: 1.65, fontSize: 17, marginBottom: 20 }}>
              <h3 style={{ color: '#ffd400', fontSize: 21, margin: '0 0 16px' }}>{selectedService.details.heading}</h3>
              <ul style={{ paddingLeft: 22, margin: '0 0 16px' }}>{selectedService.details.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <p>{selectedService.details.description}</p>
              <p style={{ color: '#ffd400', fontWeight: 900, marginBottom: 0 }}>{selectedService.details.cta}</p>
            </div> : <p style={{ color: '#ddd', lineHeight: 1.65, fontSize: 17, margin: '0 0 20px' }}>{selectedService.description} Svaki posao procjenjujemo pojedinačno. Pošalji nam upit i dogovorit ćemo detalje.</p>}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 10 }}><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" style={{ ...actionStyle, background: '#25d366', color: '#07180c' }}>WhatsApp</a><a href={`mailto:${CONTACT.email}`} style={{ ...actionStyle, background: '#ffd400', color: '#111' }}>E-mail</a><a href={`tel:${CONTACT.phone}`} style={{ ...actionStyle, background: '#fff', color: '#111' }}>Poziv · {CONTACT.displayPhone}</a>{selectedService.title === 'MARKETING' && <>
              <a href="https://www.instagram.com/etome024/" target="_blank" rel="noopener noreferrer" style={{ ...actionStyle, background: '#ffd400', color: '#111' }}>Instagram</a>
              <a href="https://www.tiktok.com/@etome.24h" target="_blank" rel="noopener noreferrer" style={{ ...actionStyle, background: '#ffd400', color: '#111' }}>TikTok</a>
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
