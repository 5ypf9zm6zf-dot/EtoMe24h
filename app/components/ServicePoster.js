import Image from 'next/image';
import styles from './ServicePoster.module.css';

const revised = {
  'Rušenja': { title: 'RUŠENJA', text: 'Rušenje i štemanje', photo: '/poslovi/02-ru-enje-pregradnih-zidova.jpg', alt: 'Stvarni EtoMe posao — rušenje pregradnih zidova', items: 'STANOVI · KUPAONICE · PREGRADNI ZIDOVI' },
  'Šut & odvoz': { title: 'ŠUT & ODVOZ', text: 'Šuta van. Prostor slobodan.', photo: '/poslovi/03-tobogan-za-utu.jpg', alt: 'Stvarni EtoMe posao — tobogan za šutu', items: 'ŠUTA · OTPAD · ODVOZ' },
  'Dvorište': { title: 'DVORIŠTE', text: 'Okućnica pod kontrolom.', photo: '/poslovi/dvoriste-01.webp', alt: 'Stvarni EtoMe posao — stablo uz kuću', items: 'KOŠNJA · KRČENJE · UREĐENJE OKUĆNICE' },
  'Selidbe': { title: 'SELIDBE', text: 'Namještaj, stvari i prijevoz.', photo: '/poslovi/selidbe-02.webp', alt: 'EtoMe fotografija s terena — kombi za prijevoz', items: 'NAMJEŠTAJ · STVARI · KOMBI PRIJEVOZ' },
  'Pranje i čišćenje': { title: 'PRANJE I ČIŠĆENJE', text: 'Pranje i uređivanje', photo: '/poslovi/brod-wash-07.jpg', alt: 'Stvarni EtoMe posao — ručno pranje bokobrana broda', items: 'Od broda do podruma i dvora – EtoMe rješava!' },
  'Čišćenje': { title: 'ČIŠĆENJE', text: 'Čist prostor. Bez filozofije.', photo: '/poslovi/10-tijekom-metenje-i-skupljanje.jpg', alt: 'Stvarni EtoMe posao — metenje poda podruma', items: 'STANOVI · PODRUMI · POSLOVNI PROSTORI' },
  'MARKETING': { title: 'MARKETING', text: 'Tvoj posao zaslužuje da se vidi!', items: 'REELS / VIDEO · DRUŠTVENE MREŽE', web: 'VIZUALI · IZRADA WWW STRANICA' },
};

export default function ServicePoster({ service }) {
  const poster = revised[service.title];
  return <div className={styles.poster}>
    <div className={styles.brand}>EtoMe<span>24h</span></div>
    <div className={styles.slogan}>NEMA ČEKANJA. NEMA IZGOVORA.</div>
    {poster.photo ? <div className={styles.photo}><Image src={poster.photo} alt={poster.alt} fill sizes="(max-width: 599px) 100vw, 360px" /></div> : <div className={styles.web}><span>WWW.</span><span>REELS.</span><span>VIZUALI.</span></div>}
    <div className={styles.copy}><strong>{poster.title}</strong><p>{poster.text}</p><small>{poster.items}</small>{poster.web && <b>{poster.web}</b>}</div>
    <div className={styles.footer}>SPLIT · DALMACIJA · DETALJI I KONTAKT →</div>
  </div>;
}
