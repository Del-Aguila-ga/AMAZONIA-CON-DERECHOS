import React, { useState } from 'react';
import { IconAward, IconCheckCircle2, IconUsers, IconMapPin } from './Icons';

const SCHOLARSHIPS_DATA = [
  {
    id: 'beca-18-ordinaria',
    category: 'superior',
    badge: 'PRONABEC · MINEDU',
    title: 'Beca 18 — Modalidad Ordinaria (Pobreza y Pobreza Extrema)',
    target: 'Jóvenes de escasos recursos (SISFOH) que culminan o egresaron de secundaria',
    coverage:
      'Cubre matrícula, pensiones de universidad o instituto, alimentación, alojamiento, movilidad local, materiales de estudio y titulación.',
    requirements: [
      'Acreditar condición de pobreza o pobreza extrema en el SISFOH (MIDIS).',
      'Tercio superior en los dos últimos años de secundaria.',
      'Ingresar a una universidad o instituto elegible (incluye UNAP e institutos públicos de Loreto).',
    ],
    location: 'Todo el Perú y Región Loreto',
    url: 'https://www.pronabec.gob.pe/beca-18/',
    linkLabel: 'Ver bases oficiales Beca 18 ↗',
  },
  {
    id: 'beca-18-cna',
    category: 'nativas',
    badge: 'PRONABEC · SIN LÍMITE DE EDAD',
    title: 'Beca 18 — Modalidad Comunidades Nativas Amazónicas (CNA)',
    target: 'Jóvenes y adultos pertenecientes a pueblos y comunidades nativas amazónicas de Loreto',
    coverage:
      'Beca integral para estudiar una carrera universitaria o técnica completa con gastos académicos y de manutención cubiertos por el Estado.',
    requirements: [
      'No tiene límite de edad para postular.',
      'Medio superior en los dos últimos grados concluidos de secundaria (EBR, EBA o EBE).',
      'Constancia de pertenencia a una Comunidad Nativa Amazónica emitida por el representante comunal o federación indígena.',
    ],
    location: 'Cuencas y comunidades nativas de Loreto',
    url: 'https://www.pronabec.gob.pe/beca-18/',
    linkLabel: 'Postular en portal oficial Beca 18 ↗',
  },
  {
    id: 'beca-permanencia',
    category: 'superior',
    badge: 'PRONABEC · UNIVERSIDAD PÚBLICA',
    title: 'Beca Permanencia de Estudios Nacional (UNAP y Univ. Públicas)',
    target: 'Estudiantes de universidades públicas en situación de pobreza o pobreza extrema',
    coverage:
      'Subvención económica mensual para alimentación, movilidad local y útiles de escritorio hasta terminar la carrera universitaria.',
    requirements: [
      'Estar matriculado en una universidad pública elegible (como la UNAP en Loreto) desde el 2.° ciclo hasta el antepenúltimo/último ciclo.',
      'Clasificación de pobreza o pobreza extrema vigente en el SISFOH.',
      'Acreditar como mínimo medio superior en el último periodo académico.',
    ],
    location: 'UNAP (Iquitos / sedes Loreto) y universidades públicas',
    url: 'https://www.pronabec.gob.pe/beca-permanencia/',
    linkLabel: 'Ver requisitos Beca Permanencia ↗',
  },
  {
    id: 'coar-loreto',
    category: 'escolar',
    badge: 'MINEDU · RESIDENCIA GRATUITA',
    title: 'COAR Loreto — Colegio de Alto Rendimiento',
    target: 'Estudiantes sobresalientes de 2.° de secundaria de colegios públicos de Loreto',
    coverage:
      'Formación secundaria de excelencia (3.°, 4.° y 5.° año) con Bachillerato Internacional, residencia estudiantil, alimentación, uniformes y materiales 100% gratuitos.',
    requirements: [
      'Haber ocupado uno de los 10 primeros puestos en 1.° de secundaria en un colegio público o ganado concursos oficiales del MINEDU.',
      'Participar en el Proceso Único de Admisión (PUA) gratuito del MINEDU.',
      'Sede regional ubicada en San Juan Bautista (Iquitos).',
    ],
    location: 'San Juan Bautista, Iquitos (recibe escolares de toda Loreto)',
    url: 'https://www.minedu.gob.pe/colegios-de-alto-rendimiento/',
    linkLabel: 'Ver admisión COAR MINEDU ↗',
  },
  {
    id: 'jovenes-productivos',
    category: 'empleo',
    badge: 'MTPE · CAPACITACIÓN GRATUITA',
    title: 'Programa Nacional de Empleo "Jóvenes Productivos"',
    target: 'Jóvenes desde los 15 años en situación de pobreza o vulnerabilidad sociolaboral',
    coverage:
      'Capacitación técnica laboral 100% gratuita, certificación oficial de competencias laborales y vinculación directa con empresas formales.',
    requirements: [
      'Tener 15 años a más y encontrarse en situación de pobreza, pobreza extrema o vulnerabilidad.',
      'Contar con DNI vigente e inscribirse gratuitamente en los cursos y bolsa de empleo.',
      'No requiere estudios universitarios previos.',
    ],
    location: 'Modalidad presencial y aula virtual nacional',
    url: 'https://www.gob.pe/jovenes-productivos',
    linkLabel: 'Ir a Jóvenes Productivos Gob.pe ↗',
  },
  {
    id: 'senaju-oportunidades',
    category: 'empleo',
    badge: 'SENAJU · MINEDU',
    title: 'SENAJU — Becas de Cursos Digitales, Idiomas y Voluntariado Juvenil',
    target: 'Jóvenes peruanos de 15 a 29 años que buscan formación complementaria gratuita',
    coverage:
      'Convocatorias periódicas de becas para cursos de competencias digitales, liderazgo, empleabilidad, idiomas y voluntariado con certificación.',
    requirements: [
      'Tener entre 15 y 29 años.',
      'Inscribirse en las convocatorias abiertas publicadas en el portal oficial de la SENAJU.',
      'También disponible en la app oficial gratuita ApliJoven.',
    ],
    location: 'Virtual / Nacional (acceso desde todo Loreto)',
    url: 'https://juventud.gob.pe/',
    linkLabel: 'Explorar oportunidades en SENAJU ↗',
  },
];

const CATEGORIES = [
  { id: 'all', label: 'Todas las oportunidades (6)' },
  { id: 'superior', label: 'Universidad e Institutos' },
  { id: 'nativas', label: 'Comunidades Nativas' },
  { id: 'escolar', label: 'Secundaria (COAR)' },
  { id: 'empleo', label: 'Capacitación y Empleo' },
];

export default function ScholarshipsSection() {
  const [activeCat, setActiveCat] = useState('all');

  const visibleItems =
    activeCat === 'all'
      ? SCHOLARSHIPS_DATA
      : SCHOLARSHIPS_DATA.filter((item) => item.category === activeCat);

  return (
    <section id="becas" className="section-padding scholarships-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-kicker kicker-green">
            OPORTUNIDADES REALES Y GRATUITAS DEL ESTADO PERUANO
          </span>
          <h2 className="section-title">
            Becas y Oportunidades para Jóvenes de Escasos Recursos
          </h2>
          <p className="section-subtitle">
            Romper la pobreza multidimensional empieza por acceder a educación superior, secundaria de excelencia y empleo digno. Aquí reunimos{' '}
            <strong>becas y programas 100% reales y gratuitos</strong> con enlace directo a sus portales oficiales verificados.
          </p>
        </div>

        <div className="activity-topic-filters" role="tablist" aria-label="Filtrar becas y oportunidades">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`activity-filter-pill ${activeCat === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCat(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="scholarships-grid">
          {visibleItems.map((item) => (
            <article key={item.id} className="scholarship-card">
              <div className="scholarship-card-top">
                <span className="official-inst-badge">
                  <IconAward size={13} /> {item.badge}
                </span>
                <span className="official-loc-badge">
                  <IconMapPin size={13} /> {item.location}
                </span>
              </div>

              <h3 className="scholarship-card-title">{item.title}</h3>
              <p className="scholarship-target">
                <IconUsers size={14} /> <strong>Dirigido a:</strong> {item.target}
              </p>
              <p className="scholarship-coverage">{item.coverage}</p>

              <ul className="scholarship-req-list">
                {item.requirements.map((req, idx) => (
                  <li key={idx}>
                    <IconCheckCircle2 size={14} />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>

              <div className="scholarship-card-foot">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  {item.linkLabel}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="scholarships-portal-banner">
          <div>
            <strong>¿Buscas más convocatorias vigentes del PRONABEC?</strong>
            <p>
              Revisa todas las becas integrales y créditos educativos actualizados directamente en el portal oficial del Estado.
            </p>
          </div>
          <a
            href="https://www.gob.pe/pronabec"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
            Ir al Portal Oficial PRONABEC (Gob.pe) ↗
          </a>
        </div>
      </div>
    </section>
  );
}
