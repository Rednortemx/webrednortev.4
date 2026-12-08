import TrustindexWidget from './TrustindexWidget';
import { GOOGLE_REVIEWS_URL } from '@/lib/socialLinks';

// Sección de reseñas del home: encabezado + fondo + el widget.
// La mecánica del widget vive en TrustindexWidget porque la página de
// /servicios/vender-propiedad lo reutiliza con su propio encabezado.
export default function GoogleReviews() {
  return (
    <section className="home-reviews" aria-labelledby="home-reviews-title">
      <div className="container">
        <div className="home-section-intro">
          <div>
            <p className="section-label">Lo que dicen de nosotros</p>
            <h2 className="section-title" id="home-reviews-title">Confianza construida operación por operación</h2>
          </div>
          <div className="home-section-intro-copy">
            <a className="home-text-link" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">Ver reseñas en Google</a>
          </div>
        </div>
        <TrustindexWidget variant="home" />
      </div>
    </section>
  );
}
