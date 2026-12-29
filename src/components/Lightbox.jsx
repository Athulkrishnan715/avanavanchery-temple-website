import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { image } from '../data/images.js';
import { useLanguage } from './LanguageContext.jsx';
import { uiText } from '../data/uiText.js';

export default function Lightbox({ items, index, onChange, onClose }) {
  const { t } = useLanguage();
  const ui = t(uiText);
  const dialog = useRef(null);
  const item = items[index];
  const step = (by) => onChange((index + by + items.length) % items.length);

  // The native dialog gives focus trapping, Escape to close and focus return.
  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      el.close();
    };
  }, []);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={ui.preview}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onKeyDown={onKeyDown}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <figure>
        <img key={item.image} src={image(item.image)} alt={item.alt} />
        <figcaption>
          <strong>{item.title}</strong>
          <span>{index + 1} / {items.length}</span>
        </figcaption>
      </figure>
      <button type="button" className="lb-close" onClick={onClose} aria-label={ui.closePreview}><X /></button>
      <button type="button" className="lb-prev" onClick={() => step(-1)} aria-label={ui.prevPhoto}><ChevronLeft /></button>
      <button type="button" className="lb-next" onClick={() => step(1)} aria-label={ui.nextPhoto}><ChevronRight /></button>
    </dialog>
  );
}
