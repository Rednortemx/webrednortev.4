import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import Ejemplo from './Ejemplo';
import styles from './protegida.module.css';

export const metadata = {
  title: 'Renta Protegida para propietarios en Nuevo León',
  description: 'Renta tu casa o departamento con Rednorte. Conoce la protección de hasta cuatro mensualidades vencidas con Ávalo, los costos y las condiciones.',
  alternates: { canonical: '/servicios/renta-protegida' },
};

const steps = [
  ['Preparamos tu anuncio', 'Revisamos el precio, tomamos fotos y promovemos tu vivienda. Tú eliges los horarios de visita.'],
  ['Buscamos a tu inquilino', 'Atendemos las consultas y coordinamos las visitas. Ávalo investiga al candidato y determina si califica para la protección.'],
  ['Firmas con claridad', 'Antes de firmar, revisamos contigo los costos y las condiciones. Ávalo confirma la activación y te explica cómo reportar un atraso.'],
];

function Solicitud() {
  return <Link className={styles.action} href="/servicios/rentar-propiedad#solicitar-renta">Quiero rentar mi propiedad <span aria-hidden="true">→</span></Link>;
}

export default function RentaProtegida() {
  return (
    <div className="page-content">
      <Breadcrumb items={[{ label: 'Servicios', href: '/servicios' },{ label: 'Renta protegida' }]} />
      <main className={styles.shell}>
        <header className={styles.hero}>
          <div className={styles.copy}>
            <p className={styles.label}>Renta protegida · Nuevo León</p>
            <h1>Protege <em>hasta 4 meses</em> de renta.</h1>
            <p>Promovemos tu casa o departamento y buscamos inquilino. Si deja de pagar, Ávalo puede cubrir hasta cuatro mensualidades vencidas.</p>
            <p><b>Rednorte paga el costo adicional de la protección</b> del primer contrato si conseguimos al inquilino y Ávalo lo aprueba para este servicio.</p>
            <div className={styles.actions}><Solicitud /><a href="#condiciones">Costos y condiciones</a></div>
          </div>
          <Ejemplo />
        </header>
        <section className={styles.costs} id="condiciones">
          <div>
            <p className={styles.label}>Costos del primer contrato</p>
            <h2>¿Quién paga qué?</h2>
          </div>
          <dl>
            <div><dt>Propietario</dt><dd>Un mes de renta de comisión al concretar la operación.</dd></div>
            <div><dt>Inquilino</dt><dd>La investigación y el importe de la Garantía Jurídica.</dd></div>
            <div><dt>Rednorte</dt><dd>La diferencia entre la Garantía Jurídica y la Protección de Rentas de Ávalo.</dd></div>
          </dl>
        </section>
        <section className={styles.steps}>
          <p className={styles.label}>Cómo trabajamos</p>
          <h2>De las primeras fotos a la firma</h2>
          <ol>{steps.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
        </section>
        <section className={styles.faq}>
          <div>
            <p className={styles.label}>Condiciones del servicio</p>
            <h2>Antes de decidir</h2>
          </div>
          <div>
            <details open><summary>¿Mi propiedad puede participar?</summary>
              <p>El programa es para nuevas rentas de casas y departamentos en Nuevo León gestionadas y cerradas por Rednorte. Puedes seguir anunciando por tu cuenta. Confirmamos por escrito si tu vivienda y el candidato cumplen los requisitos.</p></details>
            <details><summary>¿Qué pasa si consigo al inquilino o renuevo?</summary>
              <p>Puedes contratar el servicio de Ávalo por separado. En esos casos Rednorte no cubre el costo adicional.</p></details>
            <details><summary>¿Y si Ávalo solo aprueba la Garantía Jurídica?</summary>
              <p>Tú decides si continúas con la garantía jurídica sin protección económica o si revisamos otro candidato.</p></details>
            <details><summary>¿Cuándo empieza la protección?</summary>
              <p>Después de la aprobación específica de Ávalo, la entrega de documentos, la firma, el pago y la confirmación de activación. La vigencia y las exclusiones figuran en el contrato de prestación de servicios.</p></details>
            <details><summary>¿Qué hago si mi inquilino deja de pagar?</summary>
              <p>Reporta el atraso a Ávalo y confirma el incumplimiento dentro de los plazos de tu contrato. Ávalo gestiona el cobro y, si corresponde, paga a mes vencido. <a href="https://www.avalo.mx/servicios/proteccion-de-rentas">Consulta el proceso de Ávalo</a>.</p></details>
          </div>
        </section>
        <section className={styles.end}>
          <h2>¿Tienes una vivienda en renta?</h2>
          <p>Cuéntanos dónde está y cuánto pides. Revisaremos contigo si puede participar.</p>
          <Solicitud />
        </section>
      </main>
    </div>
  );
}
