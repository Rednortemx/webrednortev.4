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

const services = [
  [
    'Precio de salida',
    'Comparamos viviendas en tu zona y te recomendamos cuánto pedir.',
    'M3 3v18h18 M7 15l5-5 3 3 6-8 M16 5h5v5',
  ],
  [
    'Fotografía profesional',
    'Mostramos los espacios y detalles que distinguen a tu propiedad.',
    'M3 6h4l2-3h6l2 3h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  ],
  [
    'Difusión del anuncio',
    'Publicamos en portales y compartimos la ficha con nuestra red de asesores.',
    'M3 9h5L19 4v16L8 15H3z M8 9v6 M5 15l2 6h3l-2-6 M22 10v4',
  ],
  [
    'Atención y visitas',
    'Respondemos consultas y agendamos recorridos en los horarios que elijas.',
    'M4 5h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z M7 3v4 M17 3v4 M3 10h18 M8 15l3 3 5-5',
  ],
  [
    'Selección del inquilino',
    'Ávalo investiga al candidato. Tú decides a quién rentarle.',
    'M15 8a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M2 21a8 8 0 0 1 11-7 M15 17l2 2 5-6',
  ],
  [
    'Firma y entrega',
    'Coordinamos el contrato, la firma y la entrega de llaves contigo.',
    'M13 11a6 6 0 1 1 3 3l-2 2h-3v3H8v3H3v-5z M19 7h.01',
  ],
];

const questions = [
  [
    '¿Qué pasa si el inquilino deja de pagar?',
    'Reporta el atraso a Ávalo y confirma el incumplimiento dentro del plazo de tu contrato. Si no lo confirmas a tiempo, puedes perder la protección de esa mensualidad. Ávalo gestiona la cobranza y, cuando corresponde, paga a mes vencido hasta cuatro rentas.',
  ],
  [
    '¿Qué requisitos tiene Renta Protegida?',
    'Para el primer contrato de casa o departamento, Rednorte debe conseguir al inquilino y cerrar la operación. Confirmamos por escrito si tu vivienda participa. Ávalo debe aprobar al candidato para la protección y confirma la activación tras recibir la documentación, la firma y el pago. Tu contrato de prestación de servicios especifica la vigencia, los requisitos y las exclusiones.',
  ],
  [
    '¿Necesito darles la exclusiva?',
    'Puedes seguir anunciando tu propiedad mientras trabajamos en la promoción. La aportación aplica cuando Rednorte consigue al inquilino y se cumplen las condiciones del programa.',
  ],
  [
    '¿Quién paga la investigación y la garantía?',
    'El inquilino paga la investigación y la Garantía Jurídica. Rednorte cubre la diferencia para añadir la Protección de Rentas en operaciones participantes. Si Ávalo solo aprueba la Garantía Jurídica, puedes seguir sin protección económica o pedirnos que busquemos otro candidato.',
  ],
  [
    '¿Y si consigo al inquilino o renuevo?',
    'Puedes contratar el servicio directamente con Ávalo. En esos casos, el costo adicional de la protección corre por tu cuenta.',
  ],
];

export default function RentaProtegida() {
  return (
    <div className="page-content">
      <main className={styles.shell}>
        <Experiencia preview={process.env.VERCEL_ENV !== 'production'}>
          <section className={styles.services} aria-labelledby="servicios-titulo">
            <p className={styles.eyebrow}>El servicio de Rednorte</p>
            <h2 id="servicios-titulo">Del primer anuncio a la entrega de llaves.</h2>
            <ul className={styles.benefits}>
              {services.map(([title, description, path]) => (
                <li key={title}>
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={path} />
                  </svg>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section className={styles.team} aria-labelledby="equipo-titulo">
            <Image
              className={styles.photo}
              src="/equipo.jpg"
              alt="Equipo de Rednorte Inmobiliaria en la oficina"
              width={1254}
              height={1254}
              sizes="(max-width:800px) 94vw, 46vw"
            />
            <div>
              <div className={styles.brands}>
                <span>
                  <Image src="/logo.png" width={34} height={34} alt="" />
                  Rednorte
                </span>
                <span aria-hidden="true">×</span>
                <Image src="/aliados/avalo-renta.webp" width={100} height={29} alt="Ávalo" />
              </div>
              <h2 id="equipo-titulo">¿Quién te acompaña?</h2>
              <p>
                <b>Rednorte</b> se encarga de la promoción, las visitas y el cierre de tu renta.
              </p>
              <p>
                <b>Ávalo</b> investiga al candidato, brinda respaldo jurídico y gestiona la
                protección en caso de impago, conforme al contrato.
              </p>
              <div className={styles.track}>
                <strong>331</strong>
                <p>
                  propiedades rentadas por Rednorte
                  <small>Del 1 de enero al 22 de agosto de 2026</small>
                </p>
              </div>
              <div className={styles.sources}>
                <a href="/servicios/rentar-propiedad#rent-results-title">Ver resultados</a>
                <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
                  Reseñas en Google ↗︎
                </a>
              </div>
            </div>
          </section>
          <section
            className={styles.conditions}
            id="condiciones"
            aria-labelledby="condiciones-titulo"
          >
            <div className={styles.cost}>
              <p className={styles.eyebrow}>Comisión inmobiliaria</p>
              <h2 id="condiciones-titulo">Un mes de renta.</h2>
              <p>
                <b>Solo al cerrar la operación.</b> Incluye la comercialización y el acompañamiento
                hasta la entrega de tu vivienda.
              </p>
              <p>
                Si tu operación cumple los requisitos, Rednorte también paga el costo adicional de
                la protección del primer contrato.
              </p>
            </div>
            <div className={styles.info}>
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
                Consultar las condiciones de Ávalo ↗︎
              </a>
            </div>
          </section>
        </Experiencia>
      </main>
    </div>
  );
}
