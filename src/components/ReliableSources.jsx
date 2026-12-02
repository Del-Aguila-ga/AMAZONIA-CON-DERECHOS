import React from 'react';
import { IconScale, IconCheckCircle2, IconExternalLink, IconBookOpen } from './Icons';
import CardCarousel from './CardCarousel';
import { OFFICIAL_SOURCES } from '../data/platformData';

export default function ReliableSources() {
  const sourcesList = [
    {
      institution: "INEI - Instituto Nacional de Estadística e Informática",
      report: "Informe Técnico: Evolución de la Pobreza Monetaria y Multidimensional en el Perú (ENAHO)",
      badge: "Pobreza Multidimensional y Monetaria",
      certifiedData: [
        "81.2% de pobreza multidimensional en el área rural de la Región Loreto.",
        "39.8% de pobreza monetaria departamental en Loreto.",
        "62.4% de pobreza multidimensional general en todo el departamento."
      ],
      legalBasis: "Encuesta Nacional de Hogares (ENAHO) - Metodología Alkire-Foster / INEI Perú.",
      color: "#34d399"
    },
    {
      institution: "INEI - ENDES (Encuesta Demográfica y de Salud Familiar)",
      report: "Resultados de Salud Materno Infantil, Anemia y Nutrición Crónica en el Perú",
      badge: "Salud y Nutrición Infantil",
      certifiedData: [
        "61.3% de niñas y niños de 6 a 35 meses con anemia en Loreto (tasa más alta a nivel nacional).",
        "24.1% de desnutrición crónica en menores de 5 años en cuencas rurales de Loreto y frontera."
      ],
      legalBasis: "Boletín Anual ENDES - Instituto Nacional de Estadística e Informática.",
      color: "#f87171"
    },
    {
      institution: "SUNASS y Programa Nacional de Saneamiento Rural (PNSR)",
      report: "Diagnóstico Nacional de Acceso a Servicios de Agua Potable y Alcantarillado en la Amazonía",
      badge: "Agua y Saneamiento Básico",
      certifiedData: [
        "84.7% de familias rurales en Loreto consumen agua sin tratamiento de red pública (ríos y cochas).",
        "Solo el 5.2% de comunidades nativas loretanas cuenta con red de alcantarillado adecuada."
      ],
      legalBasis: "Superintendencia Nacional de Servicios de Saneamiento (SUNASS) / Ministerio de Vivienda.",
      color: "#38bdf8"
    },
    {
      institution: "Defensoría del Pueblo del Perú",
      report: "Informe Especial de Supervisión a la UGEL Condorcanqui y Albergues Escolares Rurales",
      badge: "Violencia Sexual e Impunidad Escolar",
      certifiedData: [
        "+524 denuncias formales documentadas por abusos sexuales a niñas y adolescentes escolares Awajún y Wampís.",
        "Falta de separación preventiva oportuna y prescripción de procesos a docentes agresores."
      ],
      legalBasis: "Adjuntía para la Niñez y la Adolescencia y Módulo Defensorial de Santa María de Nieva.",
      color: "#fb923c"
    },
    {
      institution: "MINSA - Centro Nacional de Epidemiología, Prevención y Control de Enfermedades (CDC Perú)",
      report: "Boletín Epidemiológico Nacional: Vigilancia Epidemiológica de VIH e ITS en Poblaciones Originarias",
      badge: "Epidemiología y VIH",
      certifiedData: [
        "+1,200 casos de VIH diagnosticados en cuencas de los ríos Nieva, Cenepa, Santiago y Marañón.",
        "48% de los nuevos diagnósticos corresponden a mujeres y adolescentes en edad reproductiva."
      ],
      legalBasis: "Dirección de Prevención y Control de VIH/SIDA - Ministerio de Salud del Perú.",
      color: "#a78bfa"
    },
    {
      institution: "MCLCP Loreto (Mesa de Concertación para la Lucha contra la Pobreza)",
      report: "Reporte de Seguimiento Concertado al Desarrollo Infantil Temprano en la Región Loreto",
      badge: "Infancia y Deserción Escolar",
      certifiedData: [
        "36.2% de tasa de embarazo adolescente en la provincia de Datem del Marañón (Loreto).",
        "43.2% de deserción escolar secundaria en adolescentes indígenas vinculada a maternidad temprana."
      ],
      legalBasis: "MCLCP Loreto en coordinación con Direcciones Regionales de Educación y Salud (DIRESA).",
      color: "#fbbf24"
    }
  ];

  return (
    <section id="fuentes" className="section-padding reliable-sources-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-kicker kicker-green">RESPALDO CIENTÍFICO E INSTITUCIONAL</span>
          <h2 className="section-title">
            Fuentes Confiables y Oficiales de los Porcentajes
          </h2>
          <p className="section-subtitle">
            Cada cifra, porcentaje y diagnóstico expuesto en <strong>Amazonía Loretana con Derechos</strong> proviene 
            de encuestas oficiales del Estado peruano, informes técnicos de organismos rectores y supervisiones de derechos humanos.
          </p>
        </div>

        {/* Sources Cards Carousel */}
        <CardCarousel itemCount={sourcesList.length} ariaLabel="Fuentes oficiales confiables">
          {sourcesList.map((source, index) => (
            <div key={index} className="source-official-card">
              <div className="source-card-header" style={{ borderLeftColor: source.color }}>
                <span className="source-badge" style={{ backgroundColor: `${source.color}15`, color: source.color }}>
                  {source.badge}
                </span>
                <h3 className="source-institution-title">{source.institution}</h3>
                <p className="source-report-name">
                  <IconBookOpen size={16} /> {source.report}
                </p>
              </div>

              <div className="source-card-body">
                <h4 className="data-certified-heading">Datos y Porcentajes Certificados:</h4>
                <ul className="source-data-list">
                  {source.certifiedData.map((data, i) => (
                    <li key={i}>
                      <IconCheckCircle2 size={16} className="text-green flex-shrink-0" />
                      <span>{data}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="source-card-footer">
                <div className="source-legal-basis">
                  <strong>Base técnica:</strong> {source.legalBasis}
                </div>
              </div>
            </div>
          ))}
        </CardCarousel>

        {/* Institutional Guarantee Banner */}
        <div className="sources-guarantee-banner">
          <div className="guarantee-icon">
            <IconScale size={32} />
          </div>
          <div className="guarantee-text">
            <h4>Compromiso de Transparencia y Rigor Técnico</h4>
            <p>
              Rechazamos las afirmaciones infundadas. La emergencia de la <strong>pobreza multidimensional en Loreto</strong> y el caso de las niñas 
              en <strong>Condorcanqui</strong> están plenamente documentados por el <strong>INEI</strong>, la <strong>Defensoría del Pueblo</strong> y el <strong>MINSA</strong>. 
              La evidencia técnica demuestra que la solución requiere políticas de Estado urgentes y presupuesto intercultural descentralizado.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
