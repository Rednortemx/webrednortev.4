import Breadcrumb from '@/components/Breadcrumb';
import ContactForm from '@/components/ContactForm';
import WhatsAppGateButton from '@/components/WhatsAppGateButton';
import ExternalContentGate from '@/components/ExternalContentGate';
import { SOCIAL_LINKS } from '@/lib/socialLinks';
import { SITE_CONTACT } from '@/lib/siteConfig';
import { socialMetadata } from '@/lib/socialPreviews';
import styles from './contacto.module.css';

export const metadata = {
  title: 'Contacto',
  description: `Contáctanos: cuéntanos en qué podemos ayudarte. ${SITE_CONTACT.response.summary}`,
  alternates: { canonical: '/contacto' },
  ...socialMetadata('contacto', '/contacto'),
};

export default function ContactoPage() {
  return (
    <main className={`page-content contact-page ${styles.page}`}>
      <Breadcrumb items={[{ label: 'Contacto' }]} />
      <div className="contacto-page">
        <section className="contact-institutional-hero">
          <div>
            <p className="section-label contact-label-light">HABLEMOS DE TU OPERACIÓN</p>
            <h1>Una conversación clara es el mejor primer paso.</h1>
            <p className={styles.lead}>
              Cuéntanos qué necesitas y te orientaremos con el equipo y el siguiente paso más
              adecuado para tu operación en Monterrey o Nuevo León.
            </p>
            <a className={styles.write} href="#escribenos">Ir al formulario</a>
          </div>
          <aside className="contact-response-card">
            <span>TIEMPO DE RESPUESTA</span>
            <strong>Menos de 2 horas</strong>
            <p>{SITE_CONTACT.response.summary}</p>
            <a href={SITE_CONTACT.phoneHref}>{SITE_CONTACT.phoneDisplay}</a>
          </aside>
        </section>

        <div className="contact-section-intro">
          <p className="section-label">ESCRÍBENOS</p>
          <h2 id="escribenos" tabIndex={-1} className={styles.destination}>Estamos listos para conocer tu caso</h2>
          <p>Elige el motivo de tu consulta y comparte los datos que nos ayudarán a orientarte.</p>
        </div>
        <div className="contacto-grid">
          <ContactForm />
          <div className="contacto-info">
            <div className="info-card">
              <p className="contact-card-kicker">CANALES DIRECTOS</p>
              <h3 className={styles.cardTitle}>Información de contacto</h3>
              <dl className={styles.channels}>
                <div><dt>Teléfono</dt><dd><a href={SITE_CONTACT.phoneHref}>{SITE_CONTACT.phoneDisplay}</a></dd></div>
                <div><dt>WhatsApp</dt><dd><WhatsAppGateButton source="Página de contacto">{SITE_CONTACT.phoneInternationalDisplay}</WhatsAppGateButton></dd></div>
                <div><dt>Dirección</dt><dd>{SITE_CONTACT.address.full}</dd></div>
                <div><dt>Horario</dt><dd>{SITE_CONTACT.hours.weekdays} h<br />{SITE_CONTACT.hours.saturday} h</dd></div>
              </dl>
            </div>
            <div className="info-card">
              <p className="contact-card-kicker">NUESTRA SEDE</p>
              <h3 className={styles.cardTitle}>Ubicación</h3>
              <div className="map-embed-frame">
                <ExternalContentGate
                  provider="Google Maps"
                  description="El mapa se cargará únicamente si permites los servicios opcionales."
                  externalHref="https://maps.google.com/?q=Av.+Vasconcelos+215+San+Pedro+Garza+Garcia"
                  externalLabel="Abrir en Google Maps"
                >
                  <iframe src="https://maps.google.com/maps?q=Av.+Jos%C3%A9+Vasconcelos+Ote.+215+San+Pedro+Garza+Garcia&output=embed" title="Ubicación Rednorte Inmobiliaria" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                </ExternalContentGate>
              </div>
              <a className="btn-como-llegar" href="https://maps.google.com/?q=Av.+Vasconcelos+215+San+Pedro+Garza+Garcia" target="_blank" rel="noopener noreferrer"> Cómo llegar</a>
            </div>
            <div className="info-card">
              <p className="contact-card-kicker">SIGUE LA CONVERSACIÓN</p>
              <h3 className={styles.cardTitle}>Redes sociales</h3>
              <div className="redes-row">
                {SOCIAL_LINKS.map((network) => (
                  <a
                    className="red-btn"
                    href={network.href}
                    key={network.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visitar Rednorte en ${network.label}`}
                  >
                    {network.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
