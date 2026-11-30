import Image from 'next/image';
import styles from './ServicePoster.module.css';

const revised = {
  'Brod & wash': { title: 'BROD & WASH', text: 'Pranje brodova', photo: '/poslovi/brod-wash-07.jpg', alt: 'Stvarni EtoMe posao — ručno pranje bokobrana broda', items: 'PALUBA · BOKOVI · BOKOBRANI' },
  'Čišćenje': { title: 'ČIŠĆENJE', text: 'Čist prostor. Bez filozofije.', photo: '/poslovi/10-tijekom-metenje-i-skupljanje.jpg', alt: 'Stvarni EtoMe posao — metenje poda podruma', items: 'STANOVI · PODRUMI · POSLOVNI PROSTORI' },
  'MARKETING': { title: 'MARKETING', text: 'Tvoj posao zaslužuje da se vidi!', items: 'REELS / VIDEO · DRUŠTVENE MREŽE · VIZUALI', web: 'IZRADA WWW STRANICA' },
};

export default function ServicePoster({ service }) {
  const poster = revised[service.title];
  if (!poster) return <div className={styles.original}><Image src={service.image} alt={service.alt} fill sizes="(max-width: 599px) 100vw, (max-width: 899px) 50vw, 360px" /></div>;
  return <div className={styles.poster}>
    <div className={styles.brand}>EtoMe<span>24h</span></div>
    <div className={styles.slogan}>NEMA ČEKANJA. NEMA IZGOVORA.</div>
    {poster.photo ? <div className={styles.photo}><Image src={poster.photo} alt={poster.alt} fill sizes="(max-width: 599px) 100vw, 360px" /></div> : <div className={styles.web}><span>WWW.</span><span>REELS.</span><span>VIZUALI.</span></div>}
    <div className={styles.copy}><strong>{poster.title}</strong><p>{poster.text}</p><small>{poster.items}</small>{poster.web && <b>{poster.web}</b>}</div>
    <div className={styles.footer}>SPLIT · DALMACIJA · DETALJI I KONTAKT →</div>
  </div>;
}
