'use client';

import { useState } from 'react';
import styles from './protegida.module.css';

const pesos = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 });

export default function Ejemplo() {
  const [amount, setAmount] = useState('25000');
  const [editing, setEditing] = useState(false);
  const rent = Number(amount);
  const valid = Number.isSafeInteger(rent) && rent > 0 && Number.isSafeInteger(rent * 4);
  return (
    <section className={styles.example} aria-label="Ejemplo de protección">
      <svg viewBox="0 0 480 136" fill="none" aria-hidden="true" className={styles.art}>
        <circle cx="364" cy="46" r="29" fill="#f5ca9b"/>
        <path fill="#ce7970" d="M0 94L38 67 52 73 111 45 152 69 200 51 228 63 272 38 324 65 340 61 369 76 425 53 480 77V136H0Z"/>
        <path fill="#a54448" d="M0 60L54 80 83 75 113 95 166 79 208 43 219 41 243 13 257 26 274 56 302 58 330 33 341 60 359 67 379 91 427 81 480 56V136H0Z"/>
        <path stroke="#f3b690" opacity=".65" d="M131 101L210 52 243 13 226 53 178 97M233 57L248 28 260 56M294 88L330 33 316 79M333 54L345 78"/>
        <path fill="#78202e" d="M0 105L34 90 69 97 120 80 181 92 235 74 270 86 318 76 388 89 434 67 480 64V136H0Z"/>
        <g stroke="#f7ddbe" strokeWidth="1.4" fill="#702030" strokeLinejoin="round">
          <path d="M0 131H480M86 131V88H177V131M78 88H209V82H78ZM131 82V54L197 27 261 52V131H131ZM122 52L197 21 270 50V56L197 27 122 59Z"/>
          <path d="M151 82V58H190V82ZM159 58V82M178 58V82M206 78V57H243V78ZM224 57V78M99 131V99H156V131M118 99V131M137 99V131M177 131V94H202V131M215 131V92H366V131M205 92V85H375V92ZM254 92V131M299 92V131M337 92V131M281 131V101H349V131M316 101V131M252 85V69H350V85M261 69V85M339 69V85"/>
          <path d="M56 131V97M50 116C24 110 48 67 55 65C62 69 79 119 61 116M399 131V93M394 117C366 116 390 52 398 48C405 50 430 115 404 117M425 131V111M421 123C402 121 418 90 425 86C433 92 446 123 429 123"/>
        </g>
      </svg>
      <label htmlFor="mensualidad">¿En cuánto rentas tu propiedad?</label>
      <div className={styles.field}>
        <span aria-hidden="true">$</span>
        <input id="mensualidad" inputMode="numeric" autoComplete="off" maxLength={13}
          aria-describedby="nota-renta" value={editing || !amount ? amount : rent.toLocaleString('es-MX')}
          onFocus={(e) => {setEditing(true); e.target.select();}} onBlur={() => setEditing(false)}
          onChange={(e) => setAmount(e.target.value.split('.')[0].replace(/[^0-9]/g, '').slice(0, 10))} />
        <span>MXN / mes</span>
      </div>
      <p className={styles.result} aria-live="polite" aria-atomic="true">
        {valid ? <>Hasta <strong>{pesos.format(rent * 4)}</strong> por cuatro rentas vencidas</> : 'Escribe la renta mensual en pesos.'}
      </p>
      <p className={styles.note} id="nota-renta">Ejemplo sujeto a aprobación. Ávalo paga a mes vencido según el contrato. Tu cálculo es privado.</p>
    </section>
  );
}
