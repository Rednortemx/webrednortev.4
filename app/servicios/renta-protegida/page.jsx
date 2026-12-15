import Experiencia from './Ejemplo';
import TrustindexWidget from '@/components/TrustindexWidget';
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
    '¿Necesito darles la exclusiva?',
    'Puedes seguir anunciando tu vivienda. Rednorte cubre la diferencia del primer contrato cuando conseguimos al inquilino, cerramos la operación y Ávalo aprueba la protección. Confirmamos la participación por escrito antes de contratar.',
  ],
  [
    '¿Qué pasa si consigo al inquilino o renuevo?',
    'Puedes contratar con Ávalo por separado. En esos casos, el costo adicional de la protección corre por tu cuenta si decides conservarla.',
  ],
  [
    '¿Y si solo se aprueba la Garantía Jurídica?',
    'Tú decides si quieres seguir con ese candidato sin protección económica o si prefieres que busquemos otra opción.',
  ],
  [
    '¿Cuándo comienza la protección?',
    'Ávalo confirma la activación después de la aprobación específica del candidato, la entrega de documentos, la firma y el pago. El contrato de prestación de servicios establece la vigencia, las exclusiones y los requisitos.',
  ],
  [
    '¿Qué hago si el inquilino se atrasa?',
    'Reporta el atraso a Ávalo y confirma el incumplimiento dentro del plazo de tu contrato. Si no lo confirmas a tiempo, puedes perder la protección de esa mensualidad. Ávalo gestiona la cobranza y, si corresponde, paga a mes vencido.',
  ],
];

export default function RentaProtegida() {
  return (
    <div className="page-content">
      <main className={styles.shell}>
        <Experiencia preview={process.env.VERCEL_ENV !== 'production'}>
          <section className={styles.proof} aria-label="Experiencia de Rednorte">
            <strong>331</strong>
            <div>
              <h2>Propiedades rentadas por Rednorte</h2>
              <p>
                Del 1 de enero al 22 de agosto de 2026 ·{' '}
                <a href="/servicios/rentar-propiedad#rent-results-title">Ver resultados de renta</a>
              </p>
            </div>
            <a
              className={styles.reviews}
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Reseñas en Google ↗
            </a>
          </section>
          <section className={styles.service}>
            <p className={styles.eyebrow}>El servicio de Rednorte</p>
            <h2>Del anuncio a la entrega de llaves.</h2>
            <ol className={styles.steps}>
              <li>
                <h3>Preparamos tu vivienda</h3>
                <p>
                  Comparamos precios en tu zona, te sugerimos una renta y tomamos fotografías
                  profesionales.
                </p>
              </li>
              <li>
                <h3>Buscamos inquilino</h3>
                <p>
                  Difundimos el anuncio en portales y con asesores. Atendemos consultas y coordinamos
                  visitas en tus horarios.
                </p>
              </li>
              <li>
                <h3>Te acompañamos a la firma</h3>
                <p>
                  Ávalo investiga al candidato. Tú decides con quién rentar y nosotros coordinamos el
                  contrato y la entrega.
                </p>
              </li>
            </ol>
            <details className={styles.comparison}>
              <summary>Compara rentar por tu cuenta y con Rednorte</summary>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Etapa</th>
                    <th scope="col">Por tu cuenta</th>
                    <th scope="col">Con Rednorte</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Promoción</th>
                    <td>Tú eliges el precio y publicas.</td>
                    <td>Estimación, fotos, portales y red de asesores.</td>
                  </tr>
                  <tr>
                    <th scope="row">Visitas</th>
                    <td>Tú respondes y agendas.</td>
                    <td>Filtramos consultas y coordinamos citas contigo.</td>
                  </tr>
                  <tr>
                    <th scope="row">Candidato</th>
                    <td>Tú gestionas la revisión.</td>
                    <td>Coordinamos la investigación con Ávalo.</td>
                  </tr>
                  <tr>
                    <th scope="row">Protección</th>
                    <td>Puedes contratarla por separado.</td>
                    <td>Cubrimos la diferencia si la operación califica.</td>
                  </tr>
                </tbody>
              </table>
            </details>
          </section>
          <section className={styles.conditions} id="condiciones">
            <div>
              <p className={styles.eyebrow}>Primer contrato de vivienda</p>
              <h2>¿Quién paga qué?</h2>
              <dl>
                <div>
                  <dt>Tú, como propietario</dt>
                  <dd>Un mes de renta de comisión al cerrar la operación.</dd>
                </div>
                <div>
                  <dt>El inquilino</dt>
                  <dd>La investigación y el importe de la Garantía Jurídica.</dd>
                </div>
                <div>
                  <dt>Rednorte</dt>
                  <dd>
                    La diferencia entre la Garantía Jurídica y la Protección de Rentas de Ávalo en
                    operaciones participantes.
                  </dd>
                </div>
              </dl>
            </div>
            <div>
              <p className={styles.eyebrow}>Condiciones y preguntas</p>
              <h2>Antes de decidir</h2>
              {questions.map(([q, a]) => (
                <details key={q}>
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
                Consulta el servicio de Ávalo ↗
              </a>
            </div>
          </section>
          <section className={styles.opinions} aria-label="Opiniones sobre Rednorte">
            <p className={styles.eyebrow}>Experiencias con Rednorte</p>
            <TrustindexWidget />
          </section>
        </Experiencia>
      </main>
    </div>
  );
}
