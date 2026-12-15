'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import HoneypotField from '@/components/HoneypotField';
import WhatsAppGateButton from '@/components/WhatsAppGateButton';
import { createLeadSubmitter } from '@/lib/conversions';
import { money, monthlyCents, illustration } from './calculo.mjs';
import s from './protegida.module.css';

const submitLead = createLeadSubmitter('rentar');
// Fotografías editoriales de NocNok. No se anuncia disponibilidad.
const photos = [
  [
    'https://s3.amazonaws.com/nocnok-img/pp-261209150701-89693cfb7ea147ff8fd2bd7a138e6797l.webp',
    'Sala con ventanales y vista a la ciudad',
    'Haciendas de la Sierra',
  ],
  [
    'https://s3.amazonaws.com/nocnok-img/pp-261120163140-eef1ed75e2194beb998f39acc3871240l.webp',
    'Estancia con detalles en madera',
    'Lomas del Campestre',
  ],
  [
    'https://s3.amazonaws.com/nocnok-img/pp-261124101420-fbd485f1d81f48be8950e5662486d8c4l.webp',
    'Comedor y cocina con barra',
    'Haciendas de la Sierra',
  ],
];

function Portfolio() {
  const [active, setActive] = useState(0);
  const [lost, setLost] = useState([]);
  const choices = photos.filter(([url]) => !lost.includes(url));
  const index = active % (choices.length || 1);
  if (!choices.length) return <div className={s.fallback}>Rednorte Inmobiliaria · Nuevo León</div>;
  const [url, alt, location] = choices[index];
  return (
    <figure className={s.gallery}>
      <Image
        key={url}
        src={url}
        alt={alt}
        fill
        sizes="(max-width: 760px) 100vw, 53vw"
        priority={index === 0}
        onError={() => setLost((old) => [...old, url])}
      />
      <figcaption>
        <div aria-live="polite">
          <span>{location}</span>San Pedro Garza García
        </div>
        {choices.length > 1 && (
          <div className={s.arrows}>
            {[-1, 1].map((step) => (
              <button
                type="button"
                key={step}
                aria-label={step === 1 ? 'Foto siguiente' : 'Foto anterior'}
                onClick={() => setActive((index + step + choices.length) % choices.length)}
              >
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <path d={step === 1 ? 'M4 12H20M13 5L20 12L13 19' : 'M20 12H4M11 5L4 12L11 19'} />
                </svg>
              </button>
            ))}
          </div>
        )}
      </figcaption>
    </figure>
  );
}

function RentInput({ id, label, raw, setRaw }) {
  return (
    <label className={s.rentInput}>
      <span>{label}</span>
      <span className={s.field}>
        $
        <input
          id={id}
          aria-label={label}
          autoComplete="off"
          inputMode="decimal"
          maxLength={18}
          value={raw}
          placeholder="Ej. 25,000"
          onFocus={(e) => e.target.select()}
          onChange={(e) => setRaw(e.target.value)}
          onBlur={() => {
            const cents = monthlyCents(raw);
            if (cents) setRaw(money(cents).replace('$', ''));
          }}
        />{' '}
        <small>MXN</small>
      </span>
    </label>
  );
}

function Form({ raw, setRaw, formRef, preview }) {
  const sending = useRef(false);
  const [status, setStatus] = useState('');
  const [demoWA, setDemoWA] = useState(false);
  const [error, setError] = useState('');
  async function handleSubmit(event) {
    event.preventDefault();
    if (sending.current) return;
    const values = new FormData(event.currentTarget);
    const read = (key) => String(values.get(key) || '').trim();
    const name = read('name'),
      phone = read('phone'),
      area = read('zone');
    const cents = monthlyCents(raw);
    if (name.length < 2 || area.length < 2) return setError('Revisa tu nombre y la ubicación.');
    if (!/^\+?[\d ()-]+$/.test(phone) || !/^\d{10,15}$/.test(phone.replace(/\D/g, '')))
      return setError(
        'Escribe tu WhatsApp con lada, por ejemplo los 10 dígitos de tu número en México.',
      );
    if (raw.trim() && !cents) return setError('Revisa el importe de la renta o déjalo vacío.');
    if (!values.has('privacy')) return setError('Confirma el aviso de privacidad para continuar.');
    setError('');
    setStatus('sending');
    sending.current = true;
    if (preview) {
      setStatus('done');
      return;
    }
    try {
      const response = await submitLead('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tipo: 'Rentar propiedad',
          nombre: name,
          telefono: phone,
          email: '',
          detalle: 'Renta Protegida · Revisión de vivienda',
          notas: [
            'Zona: ' + area,
            'Renta mensual: ' + (cents ? money(cents) + ' MXN' : 'Por definir'),
            'Solicita contacto. Verificar condiciones antes de ofrecer la protección.',
          ].join('\n'),
          website: read('website'),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error();
      setStatus('done');
    } catch {
      setStatus('');
      setError('No pudimos confirmar tu solicitud. Puedes comunicarte con Rednorte por WhatsApp.');
      sending.current = false;
    }
  }

  return (
    <section ref={formRef} id="solicitud" className={s.contact}>
      <div>
        <p className={s.eyebrow}>Hablemos de tu propiedad</p>
        <h2>¿La rentamos juntos?</h2>
        <p>
          Te contactaremos para revisar el precio, confirmar si tu vivienda participa y acordar los
          siguientes pasos.
        </p>
        {preview ? (
          <>
            <button type="button" className={s.whatsapp} onClick={() => setDemoWA(true)}>
              Prefiero hablar por WhatsApp ↗
            </button>
            <p className={s.demo} aria-live="polite">
              {demoWA
                ? 'Aquí se abriría la opción de contacto por WhatsApp. No se ha enviado nada.'
                : 'Vista previa · Envíos desactivados.'}
            </p>
          </>
        ) : (
          <WhatsAppGateButton
            className={s.whatsapp}
            source="Renta Protegida"
            message="Hola, quiero rentar mi vivienda con Rednorte y conocer Renta Protegida."
          >
            Prefiero hablar por WhatsApp ↗
          </WhatsAppGateButton>
        )}
      </div>
      {status === 'done' ? (
        <div className={s.thanks} role="status">
          <h3>{preview ? 'Simulación completada.' : 'Recibimos tu solicitud.'}</h3>
          <p>
            {preview
              ? 'No se enviaron datos.'
              : 'El equipo de Rednorte te contactará para conocer tu propiedad.'}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={s.form} method="post">
          <HoneypotField />
          <fieldset disabled={status === 'sending'}>
            <label>
              Nombre
              <input name="name" autoComplete="name" minLength={2} maxLength={120} required />
            </label>
            <label>
              WhatsApp
              <input name="phone" type="tel" autoComplete="tel" maxLength={30} required />
            </label>
            <label>
              Municipio o colonia
              <input name="zone" minLength={2} maxLength={100} required />
            </label>
            <RentInput label="Renta mensual (opcional)" id="renta-solicitud" raw={raw} setRaw={setRaw} />
            <label className={s.privacy}>
              <input type="checkbox" name="privacy" required />
              <span>
                Leí el{' '}
                <Link href="/aviso-de-privacidad" target="_blank" rel="noopener noreferrer">
                  aviso de privacidad
                </Link>{' '}
                y autorizo el uso de mis datos para atender esta solicitud.
              </span>
            </label>
            {error && <p role="alert">{error}</p>}
            <button type="submit" className={s.cta}>
              {status === 'sending' ? 'Enviando…' : 'Quiero que me contacten'}{' '}
              <span aria-hidden="true">→</span>
            </button>
          </fieldset>
        </form>
      )}
    </section>
  );
}

export default function Experiencia({ children, preview }) {
  const [amount, setAmount] = useState(null);
  const [dock, setDock] = useState(false);
  const heroRef = useRef(null),
    formRef = useRef(null);
  const example = amount === null;
  const raw = amount ?? '25,000';
  const cents = monthlyCents(raw);
  const estimate = illustration(cents);
  useEffect(() => {
    function update() {
      setDock(
        heroRef.current.getBoundingClientRect().bottom < 72 &&
          formRef.current.getBoundingClientRect().top > window.innerHeight,
      );
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <>
      <header className={s.hero} ref={heroRef}>
        <div className={s.intro}>
          <p className={s.eyebrow}>Renta protegida · Nuevo León</p>
          <h1>
            Encontramos al inquilino.
            <br />
            <em>Protegemos tu renta.</em>
          </h1>
          <p>
            Promovemos tu casa o departamento. Si el inquilino deja de pagar, Ávalo puede cubrir{' '}
            <b>hasta 4 rentas vencidas.</b>
          </p>
          <p>
            <b>Rednorte paga el costo adicional</b> de la protección del primer contrato si conseguimos
            al inquilino y Ávalo lo aprueba.
          </p>
          <div className={s.links}>
            <a className={s.cta} href="#solicitud">
              Quiero rentar mi propiedad <span aria-hidden="true">→</span>
            </a>
            <a className={s.more} href="#calcular">
              Calcular protección ↓
            </a>
          </div>
          <small>
            Sin exclusiva obligatoria · <a href="#condiciones">Costos y condiciones</a>
          </small>
        </div>
        <Portfolio />
      </header>
      <section className={s.calc} id="calcular" aria-label="Calculadora de Renta Protegida">
        <div>
          <p className={s.eyebrow}>{example ? 'Ejemplo editable' : 'Tu cálculo'}</p>
          <RentInput id="mensualidad" label="¿Cuánto pides al mes?" raw={raw} setRaw={setAmount} />
        </div>
        <div className={s.output} aria-live="polite" aria-atomic="true">
          {estimate ? (
            <>
              <div>
                <span>Protección de hasta</span>
                <strong>{money(estimate.maximum)}</strong>
                <small>Por cuatro rentas vencidas</small>
              </div>
              <div>
                <span>Rednorte aporta</span>
                <strong>{money(estimate.difference)}</strong>
                <small>Tú pagas $0 por la diferencia</small>
              </div>
            </>
          ) : (
            <p>
              {cents
                ? 'Revisemos tu caso. Podemos orientarte sobre la renta y las opciones de Ávalo sin asumir que aplica el beneficio.'
                : 'Escribe una renta mensual en pesos. Usa punto para los centavos.'}
            </p>
          )}
        </div>
        <div className={s.calcFooter}>
          <p>
            Estimación en MXN. Ávalo paga a mes vencido según el contrato. Comisión inmobiliaria al
            cierre: un mes de renta.
          </p>
          <a href="#solicitud">Revisar mi propiedad →</a>
        </div>
      </section>
      {children}
      <Form raw={amount ?? ''} setRaw={setAmount} formRef={formRef} preview={preview} />
      {dock && (
        <a className={s.dock} href="#solicitud">
          Quiero rentar mi propiedad →
        </a>
      )}
    </>
  );
}
