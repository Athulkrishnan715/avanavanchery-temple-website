import LampRow from './LampRow.jsx';
import { image } from '../data/images.js';

export default function PageBanner({ title, children, photo, position = 'center' }) {
  return (
    <section className="page-banner">
      <img src={image(photo)} alt="" style={{ objectPosition: position }} />
      <div className="container">
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
      <LampRow />
    </section>
  );
}
