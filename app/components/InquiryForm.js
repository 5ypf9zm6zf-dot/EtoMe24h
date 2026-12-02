'use client';

import { useState } from 'react';
import styles from '../page.module.css';

export default function InquiryForm({ services, contact }) {
  const [draft, setDraft] = useState('');
  const [photo, setPhoto] = useState(null);
  const [notice, setNotice] = useState('');

  function prepare(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!['location', 'description', 'contact'].every(key => String(data.get(key) || '').trim())) {
      setNotice('Ispuni lokaciju, opis posla i kontakt.');
      return;
    }
    setDraft(`EtoMe upit\nUsluga: ${data.get('service')}\nLokacija: ${data.get('location').trim()}\nOpis posla: ${data.get('description').trim()}\nKontakt: ${data.get('contact').trim()}`);
    setNotice('Upit je pripremljen, ali još nije poslan. Odaberi WhatsApp ili e-mail i potvrdi slanje u aplikaciji.');
  }

  function selectPhoto(event) {
    const file = event.target.files?.[0];
    setPhoto(null);
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > 10 * 1024 * 1024) {
      event.target.value = '';
      setNotice('Odaberi fotografiju do 10 MB.');
      return;
    }
    setPhoto(file);
    setNotice('Fotografija je odabrana. Ne šalje se automatski uz poveznicu — podijeli je ili priloži u aplikaciji.');
  }

  async function sharePhoto() {
    if (!photo || !draft) return;
    if (!navigator.canShare?.({ files: [photo] })) {
      setNotice('Ovaj preglednik ne podržava dijeljenje datoteka. Otvori WhatsApp ili e-mail ispod i ručno priloži odabranu fotografiju.');
      return;
    }
    try {
      await navigator.share({ files: [photo], text: draft, title: 'EtoMe upit' });
      setNotice('Provjeri odabranu aplikaciju. Za EtoMe odaberi kontakt 098 1947 591 ili etome.24h@gmail.com i potvrdi slanje.');
    } catch (error) {
      setNotice(error.name === 'AbortError' ? 'Dijeljenje je otkazano. Upit je i dalje spreman.' : 'Dijeljenje nije uspjelo. Fotografiju možeš ručno priložiti u WhatsAppu ili e-mailu.');
    }
  }

  return <form className={styles.inquiryForm} onSubmit={prepare} onChange={() => setDraft('')}>
    <label htmlFor="inquiry-service">Usluga<select id="inquiry-service" name="service" required defaultValue=""><option value="" disabled>Koja usluga?</option>{services.map(service => <option key={service}>{service}</option>)}</select></label>
    <label htmlFor="inquiry-location">Lokacija<input id="inquiry-location" name="location" placeholder="Mjesto / kvart" maxLength={150} required pattern=".*\S.*" /></label>
    <label htmlFor="inquiry-description">Opis posla<textarea id="inquiry-description" name="description" placeholder="Ukratko opiši što treba napraviti…" maxLength={1500} rows={3} required /></label>
    <label htmlFor="inquiry-contact">Kontakt<input id="inquiry-contact" name="contact" autoComplete="email" placeholder="Tvoj telefon ili e-mail" maxLength={150} required pattern=".*\S.*" /></label>
    <label htmlFor="inquiry-photo">Fotografija <span>(opcionalno, do 10 MB)</span><input id="inquiry-photo" name="photo" type="file" accept="image/*" onChange={selectPhoto} /></label>
    <button className={styles.yellowButton} type="submit">Pripremi i pošalji upit →</button>
    <p className={styles.formHelp}>Bez pohrane na stranici. Slanje potvrđuješ u WhatsAppu ili svojoj e-mail aplikaciji. Fotografiju dijeliš zasebno.</p>
    {notice && <p className={styles.formNotice} role="status">{notice}</p>}
    {draft && <div className={styles.draft} aria-label="Pripremljeni upit"><pre>{draft}</pre><a className={styles.whatsappButton} href={`${contact.whatsapp}?text=${encodeURIComponent(draft)}`} target="_blank" rel="noopener noreferrer">Nastavi na WhatsApp →</a><a className={styles.outlineButton} href={`mailto:${contact.email}?subject=${encodeURIComponent('EtoMe — upit za posao')}&body=${encodeURIComponent(draft)}`}>Nastavi na e-mail →</a>{photo && <button className={styles.outlineButton} type="button" onClick={sharePhoto}>Podijeli upit i fotografiju →</button>}</div>}
  </form>;
}
