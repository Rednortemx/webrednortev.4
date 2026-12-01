'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import WhatsAppGateButton from '@/components/WhatsAppGateButton';
import styles from './nosotros.module.css';

const normalize = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const displayPhone = (phone) => phone.startsWith('81')
  ? phone.replace(/^(\d{2})(\d{4})(\d{4})$/, '$1 $2 $3')
  : phone.replace(/^(\d{3})(\d{3})(\d{4})$/, '$1 $2 $3');

function Card({ person }) {
  const words = person.name.split(' ');
  return <article className={styles.card}>
    {person.photo
      ? <Image className={styles.face} src={person.photo} alt="" width={240} height={240} sizes="(max-width: 640px) 40vw, 220px" />
      : <div className={styles.initials} aria-hidden="true">{words[0][0]}{words.at(-1)[0]}</div>}
    <div className={styles.bio}>
      <h4>{person.name}</h4>
      <p>{person.role}</p>
      {person.phone && <a className={styles.phone} href={'tel:+52' + person.phone}>{displayPhone(person.phone)}</a>}
      <div className={styles.links}>
        {person.phone && <WhatsAppGateButton phone={'52' + person.phone} source={'Equipo: ' + person.name}
          title={'Contactar a ' + person.name + ' por WhatsApp'} message="Hola, vi tu contacto en Rednorte y me gustaría recibir asesoría.">WhatsApp ↗</WhatsAppGateButton>}
        {person.profileSlug && <Link href={'/equipo/' + person.profileSlug}>Ver perfil →</Link>}
      </div>
    </div>
  </article>;
}

export default function Directory({ founder, coordinator, advisors }) {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const key = normalize(query);
  const results = advisors.filter((p) => normalize(p.name).includes(key)).sort((a, b) => a.name.localeCompare(b.name, 'es'));
  const shown = expanded || key ? results : results.slice(0, 6);
  return <section id="equipo" aria-labelledby="team-heading" className={styles.directory}>
    <div className={styles.shell}>
      <p className={styles.kicker}>Directorio Rednorte</p>
      <h2 id="team-heading">Conoce a nuestro equipo</h2>
      <h3>Dirección y coordinación</h3>
      <div className={styles.leaders}><Card person={founder} /><Card person={coordinator} /></div>
      <div className={styles.directoryBar}>
        <h3>Asesores inmobiliarios</h3>
        <label>Buscar por nombre<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nombre o apellido" /></label>
      </div>
      <p className={styles.status} role="status">{key ? (results.length ? 'Coincidencias: ' + results.length : 'No encontramos asesores con ese nombre.') : ''}</p>
      <div className={styles.grid} id="lista-asesores">{shown.map((person) => <Card key={person.phone} person={person} />)}</div>
      {!key && results.length > 6 && <button type="button" className={styles.moreButton} aria-expanded={expanded} aria-controls="lista-asesores" onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Ver menos asesores' : 'Ver todos los asesores'}
      </button>}
      {key && !results.length && <button className={styles.moreButton} type="button" onClick={() => setQuery('')}>Limpiar búsqueda</button>}
    </div>
  </section>;
}
