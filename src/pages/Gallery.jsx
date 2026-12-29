import { useState } from 'react';
import Lightbox from '../components/Lightbox.jsx';
import PageBanner from '../components/PageBanner.jsx';
import { gallery, galleryCategories } from '../data/galleryData.js';
import { image } from '../data/images.js';
import { useLanguage } from '../components/LanguageContext.jsx';
import { uiText } from '../data/uiText.js';

export default function Gallery() {
  const { t } = useLanguage();
  const ui = t(uiText);
  const [category, setCategory] = useState(0); // Index into galleryCategories, whose first entry is "All".
  const [open, setOpen] = useState(null);
  const categories = t(galleryCategories);
  const shown = t(gallery).filter((g) => category === 0 || g.category === categories[category]);

  return (
    <>
      <PageBanner title={ui.gallery} photo="festival-gopuram" position="50% 22%">
        {ui.galleryIntro}
      </PageBanner>
      <section className="section">
        <div className="container">
          <div className="filters" role="group" aria-label={ui.filterPhotos}>
            {categories.map((c, i) => (
              <button key={c} type="button" aria-pressed={i === category} onClick={() => setCategory(i)}>{c}</button>
            ))}
          </div>
          <ul className="gallery-grid">
            {shown.map((g, i) => (
              <li key={g.image} className={g.shape}>
                <button type="button" onClick={() => setOpen(i)} aria-label={`${ui.preview}: ${g.title}`}>
                  <img src={image(g.image)} alt={g.alt} loading="lazy" />
                  <span>{g.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {open !== null && <Lightbox items={shown} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
