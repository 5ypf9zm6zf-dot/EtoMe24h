'use client';

import { useRef, useState } from 'react';
import styles from './ServiceGallery.module.css';

export default function ServiceGallery({ photos, title }) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const touch = useRef(null);
  const photo = photos[index];
  const move = (next) => { setIndex((next + photos.length) % photos.length); setFailed(false); };

  return <section className={styles.gallery} aria-label={`Fotografije stvarnih poslova: ${title}`} onKeyDown={(event) => {
    if (photos.length < 2) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault(); move(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  }}>
    {photos.every((item) => item.stage) && <p style={{ color: '#ffd400', fontWeight: 800, lineHeight: 1.6, margin: '0 0 12px' }}>Podrum: PRIJE → TIJEKOM → POSLIJE</p>}
    <figure className={styles.figure}>
      <div className={styles.stage} onTouchStart={(event) => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }} onTouchEnd={(event) => {
        if (!touch.current) return;
        const dx = event.changedTouches[0].clientX - touch.current.x;
        const dy = event.changedTouches[0].clientY - touch.current.y;
        if (photos.length > 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(index + (dx < 0 ? 1 : -1));
        touch.current = null;
      }} onTouchCancel={() => { touch.current = null; }}>
        {failed ? <p role="alert">Fotografija se nije učitala. <button type="button" onClick={() => setFailed(false)}>Pokušaj ponovno</button></p> : <img key={photo.file} src={`/poslovi/${photo.file}`} alt={photo.caption} onError={() => setFailed(true)} className={styles.photo} />}
      </div>
      <figcaption className={styles.caption} aria-live="polite" aria-atomic="true">
        <span className={styles.count}>{index + 1} / {photos.length}</span>
        {photo.stage && <strong className={styles.label}>{photo.stage}</strong>}
        <span>{photo.caption}</span>
      </figcaption>
    </figure>
    {photos.length > 1 && <>
      <div className={styles.controls}>
        <button type="button" onClick={() => move(index - 1)} aria-label="Prethodna fotografija">← Prethodna</button>
        <button type="button" onClick={() => move(index + 1)} aria-label="Sljedeća fotografija">Sljedeća →</button>
      </div>
      <div className={styles.thumbnails} aria-label="Odaberi fotografiju">
        {photos.map((item, i) => <button type="button" key={item.file} onClick={() => move(i)} aria-label={`Fotografija ${i + 1}: ${item.caption}`} aria-pressed={i === index}>
          <img src={`/poslovi/${item.file}`} alt="" width="80" height="64" />
          {item.stage && <span>{item.stage}</span>}
        </button>)}
      </div>
      <p className={styles.hint}>Listaj strelicama, odaberi sličicu ili povuci fotografiju lijevo/desno.</p>
    </>}
  </section>;
}
