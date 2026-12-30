'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import HoneypotField from '@/components/HoneypotField';
import WhatsAppGateButton from '@/components/WhatsAppGateButton';
import { createLeadSubmitter } from '@/lib/conversions';
import { money, monthlyCents, illustration } from './calculo.mjs';
import s from './protegida.module.css';

const submitLead = createLeadSubmitter('rentar');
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
            if (cents && money(cents).slice(1) !== raw) setRaw(money(cents).slice(1));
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
    <dialog ref={formRef} className={s.contact} aria-labelledby="titulo-solicitud">
      <button
        type="button"
        className={s.close}
        onClick={() => formRef.current.close()}
        aria-label="Cerrar formulario"
      >
        ×
      </button>
      <p className={s.eyebrow}>Renta Protegida</p>
      <h2 id="titulo-solicitud">Cuéntanos de tu propiedad</h2>
      {status !== 'done' && (
        <p>Te contactaremos para revisar el precio y confirmar si tu vivienda participa.</p>
      )}
      {preview && status !== 'done' && <p className={s.demo}>Vista previa · Envíos desactivados</p>}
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
            <RentInput
              label="Renta mensual (opcional)"
              id="renta-solicitud"
              raw={raw}
              setRaw={setRaw}
            />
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
    </dialog>
  );
}

export default function Experiencia({ children, preview }) {
  const [amount, setAmount] = useState(null);
  const [demoWA, setDemoWA] = useState(false);
  const formRef = useRef(null);
  const raw = amount ?? '25,000';
  const cents = monthlyCents(raw);
  const estimate = illustration(cents);
  function requestReview() {
    formRef.current.showModal();
    formRef.current.scrollTop = 0;
  }

  return (
    <>
      <header className={s.hero}>
        <div className={s.intro}>
          <p className={s.eyebrow}>Renta Protegida · Nuevo León</p>
          <h1>
            Renta tu propiedad <em>con tranquilidad.</em>
          </h1>
          <p className={s.lead}>
            Promovemos tu vivienda y buscamos al inquilino. Si deja de pagar, Ávalo puede cubrir{' '}
            <b>hasta 4 rentas vencidas.</b>
          </p>
          <p className={s.promise}>Rednorte cubre el costo adicional de la protección.</p>
          <div className={s.links}>
            <span>
              <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M2 10l5 5L18 4" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              Sin exclusiva obligatoria
            </span>
            <a href="#condiciones">Ver condiciones ↓</a>
          </div>
        </div>
        <section className={s.calc} aria-label="Calculadora de Renta Protegida">
          <div className={s.calcHead}>
            <p>Tu renta mensual</p>
            <small>{amount === null ? 'Ejemplo editable' : 'Tu cálculo'}</small>
          </div>
          <RentInput id="mensualidad" label="Renta mensual en pesos" raw={raw} setRaw={setAmount} />
          <div className={s.result}>
            <svg
              className={s.skyline}
              preserveAspectRatio="xMaxYMax meet"
              viewBox="0 0 250 146"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="sierra-rp"
                  d="M0 138 L27 126 39 122 51 110 58 111 70 98 75 97 84 79 91 75 99 57 106 48 110 46 118 30 125 27 132 12 138 21 145 38 150 42 157 58 163 61 171 60 176 56 181 55 193 33 197 19 202 13 208 26 220 35 227 49 232 51 239 62 252 69"
                />
              </defs>
              {Array.from({ length: 16 }, (_, i) => (
                <use key={i} href="#sierra-rp" transform={`translate(${i * 1.35} ${i * 6})`} />
              ))}
            </svg>
            <div className={s.output} aria-live="polite" aria-atomic="true">
              {estimate ? (
                <>
                  <span>Protección de hasta</span>
                  <strong className={money(estimate.maximum).length > 10 ? s.long : undefined}>
                    {money(estimate.maximum)}
                  </strong>
                  <div className={s.extra}>
                    <span>
                      Costo adicional de protección <b>{money(estimate.difference)}</b>
                    </span>
                    <span>
                      Aportación de Rednorte <b>−{money(estimate.difference)}</b>
                    </span>
                    <span>
                      Costo adicional para ti <b>$0</b>
                    </span>
                  </div>
                </>
              ) : (
                <p>
                  {cents
                    ? 'Revisemos tu caso para conocer las opciones disponibles con Ávalo.'
                    : 'Escribe una renta mensual en pesos. Usa punto para los centavos.'}
                </p>
              )}
            </div>
          </div>
          <button className={s.cta} type="button" onClick={requestReview} aria-haspopup="dialog">
            Solicitar evaluación <span aria-hidden="true">→</span>
          </button>
          <p className={s.note}>
            Estimación en MXN. Aplica al primer contrato de vivienda si Rednorte consigue al
            inquilino y Ávalo aprueba la protección. Al cierre pagas un mes de renta de comisión.
          </p>
        </section>
      </header>
      {children}
      <div className={s.end}>
        <div className={s.closing}>
          <h2>¿Rentamos tu propiedad?</h2>
          <p>Revisemos el precio y las condiciones de tu vivienda.</p>
        </div>
        <div className={s.actions}>
          <button type="button" className={s.cta} onClick={requestReview} aria-haspopup="dialog">
            Solicitar evaluación <span aria-hidden="true">→</span>
          </button>
          {preview ? (
            <button type="button" className={s.whatsapp} onClick={() => setDemoWA(true)}>
              Hablar por WhatsApp ↗︎
            </button>
          ) : (
            <WhatsAppGateButton
              className={s.whatsapp}
              source="Renta Protegida"
              message="Hola, quiero rentar mi vivienda con Rednorte y conocer Renta Protegida."
            >
              Hablar por WhatsApp ↗︎
            </WhatsAppGateButton>
          )}
        </div>
        {preview && demoWA && (
          <p className={s.demo} role="status">
            Vista previa. No se abrió WhatsApp ni se enviaron mensajes.
          </p>
        )}
      </div>
      <Form raw={amount ?? ''} setRaw={setAmount} formRef={formRef} preview={preview} />
    </>
  );
}
