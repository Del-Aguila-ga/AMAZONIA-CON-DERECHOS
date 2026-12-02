import React, { useState } from 'react';
import { IconScale, IconCheckCircle2, IconBookOpen } from './Icons';

const SOURCES_LIST = [
  {
    shortName: 'INEI · ENAHO',
    institution: 'INEI - Instituto Nacional de Estadística e Informática',
    report: 'Informe Técnico: Pobreza Monetaria y Multidimensional en el Perú (ENAHO)',
    badge: 'Pobreza Multidimensional',
    certifiedData: [
      '81.2% de pobreza multidimensional en el área rural de la Región Loreto.',
      '39.8% de pobreza monetaria departamental y 62.4% multidimensional general.',
    ],
    legalBasis: 'Encuesta Nacional de Hogares (ENAHO) - Metodología Alkire-Foster / INEI.',
    color: '#34d399',
  },
  {
    shortName: 'INEI · ENDES',
    institution: 'INEI - ENDES (Encuesta Demográfica y de Salud Familiar)',
    report: 'Resultados de Salud Materno Infantil, Anemia y Nutrición Crónica',
    badge: 'Salud y Nutrición Infantil',
    certifiedData: [
      '61.3% de niñas y niños de 6 a 35 meses con anemia en Loreto (tasa más alta del país).',
      '24.1% de desnutrición crónica en menores de 5 años en cuencas rurales.',
    ],
    legalBasis: 'Boletín Anual ENDES - Instituto Nacional de Estadística e Informática.',
    color: '#f87171',
  },
  {
    shortName: 'SUNASS / PNSR',
    institution: 'SUNASS y Programa Nacional de Saneamiento Rural (PNSR)',
    report: 'Diagnóstico Nacional de Acceso a Agua Potable y Alcantarillado en la Amazonía',
    badge: 'Agua y Saneamiento Básico',
    certifiedData: [
      '84.7% de familias rurales en Loreto consumen agua sin tratamiento de red pública.',
      'Solo 5.2% de comunidades nativas loretanas cuenta con red de alcantarillado adecuada.',
    ],
    legalBasis: 'Superintendencia Nacional de Servicios de Saneamiento (SUNASS) / MVCS.',
    color: '#38bdf8',
  },
  {
    shortName: 'Defensoría',
    institution: 'Defensoría del Pueblo del Perú',
    report: 'Informe Especial de Supervisión a la UGEL Condorcanqui y Albergues Escolares',
    badge: 'Violencia Sexual e Impunidad',
    certifiedData: [
      '+524 denuncias documentadas por abusos sexuales a escolares Awajún y Wampís.',
      'Falta de separación preventiva oportuna y prescripción de procesos a agresores.',
    ],
    legalBasis: 'Adjuntía para la Niñez y Adolescencia y Módulo Defensorial de Nieva.',
    color: '#fb923c',
  },
  {
    shortName: 'MINSA · CDC',
    institution: 'MINSA - Centro Nacional de Epidemiología (CDC Perú)',
    report: 'Vigilancia Epidemiológica de VIH e ITS en Poblaciones Originarias',
    badge: 'Epidemiología y VIH',
    certifiedData: [
      '+1,200 casos de VIH diagnosticados en cuencas del Nieva, Cenepa, Santiago y Marañón.',
      '48% de nuevos diagnósticos corresponden a mujeres y adolescentes en edad fértil.',
    ],
    legalBasis: 'Dirección de Prevención y Control de VIH/SIDA - Ministerio de Salud.',
    color: '#a78bfa',
  },
  {
    shortName: 'MCLCP Loreto',
    institution: 'MCLCP Loreto (Mesa de Concertación para la Lucha contra la Pobreza)',
    report: 'Seguimiento Concertado al Desarrollo Infantil Temprano en Loreto',
    badge: 'Infancia y Deserción Escolar',
    certifiedData: [
      '36.2% de embarazo adolescente en la provincia de Datem del Marañón (Loreto).',
      '43.2% de deserción escolar secundaria indígena vinculada a maternidad temprana.',
    ],
    legalBasis: 'MCLCP Loreto en coordinación con DIRESA y Dirección Regional de Educación.',
    color: '#fbbf24',
  },
];

export default function ReliableSources() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SOURCES_LIST[activeIdx];

  const handleStep = (dir) => {
    setActiveIdx((prev) => (prev + dir + SOURCES_LIST.length) % SOURCES_LIST.length);
  };

  return (
    <section id="fuentes" className="section-padding reliable-sources-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-kicker kicker-green">04 · RESPALDO CIENTÍFICO E INSTITUCIONAL</span>
          <h2 className="section-title">Fuentes Confiables y Oficiales</h2>
          <p className="section-subtitle">
            Cada porcentaje presentado proviene de encuestas e informes técnicos oficiales del Estado peruano y organismos de derechos humanos.
          </p>
        </div>

        {/* Compact Single-Slide Interactive Carousel */}
        <div className="sources-compact-carousel" role="region" aria-label="Carrusel de fuentes oficiales">
          {/* Quick Institution Pill Selectors */}
          <div className="sources-tabs-bar" role="tablist" aria-label="Seleccionar fuente oficial">
            {SOURCES_LIST.map((src, idx) => (
              <button
                key={src.shortName}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`source-tab-pill ${idx === activeIdx ? 'active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="source-tab-num">{String(idx + 1).padStart(2, '0')}</span>
                <span>{src.shortName}</span>
              </button>
            ))}
          </div>

          {/* Focused Slide Card with Prev/Next Arrows */}
          <div className="sources-carousel-stage">
            <button
              type="button"
              className="carousel-arrow-btn sources-stage-arrow"
              onClick={() => handleStep(-1)}
              aria-label="Fuente anterior"
            >
              ←
            </button>

            <article key={current.shortName} className="source-official-card source-slide-active">
              <div className="source-card-header" style={{ borderLeftColor: current.color }}>
                <div className="source-top-line">
                  <span className="source-badge" style={{ backgroundColor: `${current.color}15`, color: current.color }}>
                    {current.badge}
                  </span>
                  <span className="source-slide-counter">
                    {String(activeIdx + 1).padStart(2, '0')} / {String(SOURCES_LIST.length).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="source-institution-title">{current.institution}</h3>
                <p className="source-report-name">
                  <IconBookOpen size={15} /> {current.report}
                </p>
              </div>

              <div className="source-card-body">
                <ul className="source-data-list">
                  {current.certifiedData.map((data, i) => (
                    <li key={i}>
                      <IconCheckCircle2 size={16} className="text-green flex-shrink-0" />
                      <span>{data}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="source-card-footer">
                <div className="source-legal-basis">
                  <strong>Base técnica:</strong> {current.legalBasis}
                </div>
              </div>
            </article>

            <button
              type="button"
              className="carousel-arrow-btn sources-stage-arrow"
              onClick={() => handleStep(1)}
              aria-label="Siguiente fuente"
            >
              →
            </button>
          </div>

          {/* Mobile Controls + Dots */}
          <div className="sources-mobile-controls">
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={() => handleStep(-1)}
              aria-label="Fuente anterior"
            >
              ←
            </button>
            <div className="carousel-dots-row">
              {SOURCES_LIST.map((src, idx) => (
                <button
                  key={src.shortName}
                  type="button"
                  aria-label={`Fuente ${idx + 1}: ${src.shortName}`}
                  className={`carousel-dot-pill ${idx === activeIdx ? 'active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                />
              ))}
            </div>
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={() => handleStep(1)}
              aria-label="Siguiente fuente"
            >
              →
            </button>
          </div>
        </div>

        {/* Compact Institutional Guarantee Strip */}
        <div className="sources-guarantee-banner compact-guarantee">
          <div className="guarantee-icon">
            <IconScale size={24} />
          </div>
          <div className="guarantee-text">
            <strong>Respaldo Verificado:</strong> Datos documentados oficialmente por INEI, Defensoría del Pueblo, SUNASS y MINSA.
          </div>
        </div>
      </div>
    </section>
  );
}
