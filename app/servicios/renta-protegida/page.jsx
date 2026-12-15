import Experiencia from './Ejemplo';
import Image from 'next/image';
import { GOOGLE_REVIEWS_URL } from '@/lib/socialLinks';
import styles from './protegida.module.css';

export const metadata = {
  title: 'Renta Protegida para propietarios en Monterrey y Nuevo León',
  description:
    'Promovemos tu casa o departamento y buscamos inquilino. Calcula la protección de hasta cuatro rentas vencidas con Ávalo y conoce las condiciones.',
  alternates: { canonical: '/servicios/renta-protegida' },
};

const questions = [
  [
    '¿Qué incluye la comisión de Rednorte?',
    'Estimamos la renta, tomamos fotografías y difundimos el anuncio en portales y con asesores. Atendemos consultas, coordinamos visitas y te acompañamos hasta la firma y la entrega de llaves. Ávalo investiga al candidato y tú decides a quién rentar.',
  ],
  [
    '¿Qué pasa si el inquilino deja de pagar?',
    'Reporta el atraso a Ávalo y confirma el incumplimiento dentro del plazo del contrato. Si no confirmas a tiempo, puedes perder la protección de esa mensualidad. Ávalo gestiona la cobranza y, cuando corresponde, paga a mes vencido hasta cuatro rentas.',
  ],
  [
    '¿Quién paga la protección?',
    'El inquilino paga la investigación y la Garantía Jurídica. Cuando conseguimos al inquilino, cerramos la renta y Ávalo aprueba la protección, Rednorte cubre la diferencia para el primer contrato de vivienda. Confirmamos tu participación por escrito antes de contratar.',
  ],
  [
    '¿Cuándo se activa y qué condiciones tiene?',
    'Ávalo confirma la activación tras aprobar al candidato para la protección, recibir los documentos, la firma y el pago. La vigencia, los requisitos y las exclusiones se establecen en el contrato de prestación de servicios. Si Ávalo solo aprueba la Garantía Jurídica, tú decides si continúas sin protección económica o buscamos otro candidato.',
  ],
  [
    '¿Y si yo consigo al inquilino o renuevo?',
    'Puedes seguir anunciando tu propiedad. Si consigues al inquilino por tu cuenta o renuevas el contrato, puedes contratar el servicio con Ávalo por separado y cubrir el costo adicional.',
  ],
];

export default function RentaProtegida() {
  return (
    <div className="page-content">
      <main className={styles.shell}>
        <Experiencia preview={process.env.VERCEL_ENV !== 'production'}>
          <section
            className={styles.conditions}

            aria-labelledby="condiciones-titulo"
          >
            <div className={styles.proof}>
              <Image
                src="https://s3.amazonaws.com/nocnok-img/pp-261120163140-eef1ed75e2194beb998f39acc3871240l.webp"
                alt=""
                fill
                sizes="(max-width: 760px) 96vw, 46vw"
              />
              <div>
                <strong>331</strong>
                <p>propiedades rentadas por Rednorte</p>
                <small>Del 1 de enero al 22 de agosto de 2026</small>
                <div className={styles.sources}>
                  <a href="/servicios/rentar-propiedad#rent-results-title">Ver resultados ↗</a>
                  <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
                    Reseñas en Google ↗
                  </a>
                </div>
              </div>
            </div>
            <div className={styles.info} id="condiciones">
              <p className={styles.eyebrow}>Rednorte y Ávalo</p>
              <h2 id="condiciones-titulo">Antes de rentar</h2>
              <p>
                Como propietario, pagas <b>un mes de renta</b> de comisión al cerrar la operación.
              </p>
              {questions.map(([q, a]) => (
                <details name="condiciones-renta" key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
              <a
                className={styles.more}
                href="https://www.avalo.mx/servicios/proteccion-de-rentas"
                rel="noopener noreferrer"
                target="_blank"
              >
                Consultar el servicio de Ávalo ↗
              </a>
            </div>
          </section>
        </Experiencia>
      </main>
    </div>
  );
}
