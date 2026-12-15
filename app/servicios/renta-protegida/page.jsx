import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import ServiceEditorialNav from '@/components/servicios/ServiceEditorialNav';
import styles from './protegida.module.css';

export const metadata = {
  title: 'Renta Protegida para propietarios en Monterrey',
  description: 'Conoce el proceso de Rednorte y las condiciones de la Protección de Rentas de Ávalo para casas y departamentos.',
  alternates: { canonical: '/servicios/renta-protegida' },
};

const steps = [
  ['Preparamos tu propiedad', 'Coordinamos contigo la sesión de fotos, los horarios de visita y la promoción. Tú decides si también quieres anunciarla por tu cuenta.'],
  ['Revisamos al candidato', 'El candidato paga su investigación. Ávalo revisa el expediente y determina si puede ofrecer Protección de Rentas. Si solo aprueba la Garantía Jurídica, tú decides si continúas sin protección o revisamos otro candidato.'],
  ['Formalizamos el acuerdo', 'Antes de firmar, revisamos contigo los importes y las condiciones. Ávalo confirma la activación del servicio contratado y te indica cómo reportar un atraso.'],
];

export default function RentaProtegida() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Servicios', href: '/servicios' },{ label: 'Renta protegida' }]} />
      <ServiceEditorialNav active="rent" />
      <main className={styles.page}>
        <header className={styles.hero}>
          <div>
            <p className={styles.label}>Rednorte · Renta protegida</p>
            <h1>Renta tu vivienda con respaldo ante atrasos.</h1>
            <p>Promovemos tu propiedad y coordinamos las visitas. Si concretamos la renta y Ávalo aprueba la protección, Rednorte cubre la diferencia entre la Garantía Jurídica y la Protección de Rentas del primer contrato.</p>
            <Link className={styles.action} href="/servicios/rentar-propiedad#solicitar-renta">Quiero revisar mi propiedad →</Link>
          </div>
          <aside>
            <span>Hasta</span><strong>4</strong><h2>mensualidades vencidas</h2>
            <p>Ávalo presta el servicio y paga a mes vencido cuando se cumplen las condiciones contratadas.</p>
            <a href="#condiciones">Revisar condiciones ↓</a>
          </aside>
        </header>
        <section className={styles.steps}>
          <h2>De las fotos a la firma</h2>
          <ol>{steps.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
        </section>
        <section className={styles.terms} id="condiciones">
          <h2>Condiciones del servicio</h2>
          <p>Para nuevas rentas de vivienda en Nuevo León gestionadas y cerradas por Rednorte. Confirmamos por escrito la elegibilidad del inmueble y del candidato antes de la contratación.</p>
          <details open>
            <summary>¿Qué paga cada parte?</summary>
            <p>Como propietario pagas a Rednorte un mes de renta de comisión al concretar la operación. El inquilino debe aceptar el costo de la investigación y el importe de la Garantía Jurídica. Rednorte cubre el costo adicional de la protección al cierre de una operación participante.</p>
          </details>
          <details><summary>¿Qué pasa si consigo al inquilino o renuevo?</summary>
            <p>La aportación de Rednorte aplica solo al primer contrato con un inquilino conseguido por Rednorte. Si lo consigues por tu cuenta o deseas renovar, podemos facilitarte los servicios de Ávalo. En esos casos las partes cubren los costos correspondientes.</p>
          </details>
          <details><summary>¿Cuándo empieza la protección?</summary>
            <p>Se requiere aprobación específica de Ávalo, documentación completa, firma, pago y confirmación de activación. El alcance, vigencia, exclusiones y plazos para reportar incumplimientos se establecen en tu contrato de prestación de servicios. La publicación de la vivienda por sí sola no activa la protección.</p>
          </details>
          <details><summary>¿Qué hago si se atrasa el pago?</summary>
            <p>Reporta el atraso a Ávalo y responde a sus solicitudes de confirmación dentro de los plazos de tu contrato. La protección económica está sujeta al cumplimiento de esas condiciones. <a href="https://www.avalo.mx/servicios/proteccion-de-rentas">Consultar el servicio de Ávalo</a>.</p>
          </details>
        </section>
      </main>
    </>
  );
}
