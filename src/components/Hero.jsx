import React, { useState } from 'react';
import { useCms } from '../context/CmsContext';
import { IconAlertCircle, IconDroplets, IconHeartPulse, IconShield } from './Icons';
import CardCarousel from './CardCarousel';
import { MULTIDIMENSIONAL_POVERTY } from '../data/platformData';
import realBelenPalafitos from '../assets/real-belen-palafitos.jpg';
import realFloatingBelen from '../assets/real/real-floating-belen.jpg';
import realNautaLoreto from '../assets/real/real-nauta-loreto.jpg';

const HERO_SCENES = [
  {
    id: 'belen-canoas',
    tabLabel: '01 · Puerto de Belén',
    badge: 'FOTOGRAFÍA REAL • PUERTO DE BELÉN, IQUITOS (LORETO)',
    captionTitle: 'Belén • Iquitos (Maynas):',
    captionText:
      'Familias y transportistas fluviales rodeados por el río Itaya y Amazonas, donde el 84.7% de zonas rurales aún carece de red de agua potable.',
    tags: [
      { label: '84.7% Sin Agua Potable', urgent: true },
      { label: 'Foto Real • Wikimedia Commons', urgent: false },
    ],
    img: realBelenPalafitos,
  },
  {
    id: 'belen-flotante',
    tabLabel: '02 · Belén Flotante',
    badge: 'FOTOGRAFÍA REAL • COMUNIDAD FLOTANTE DE BELÉN, IQUITOS',
    captionTitle: 'Barrio Flotante de Belén:',
    captionText:
      'Viviendas sobre balsas expuestas a crecidas extremas del río y contaminación hídrica sin saneamiento básico.',
    tags: [
      { label: '81.2% Pobreza Multidimensional', urgent: true },
      { label: 'Foto Real • Sascha Grabow', urgent: false },
    ],
    img: realFloatingBelen,
  },
  {
    id: 'nauta',
    tabLabel: '03 · Puerto de Nauta',
    badge: 'FOTOGRAFÍA REAL • NAUTA, PROVINCIA DE LORETO',
    captionTitle: 'Puerto Fluvial de Nauta • Río Marañón:',
    captionText:
      'Punto de conexión de comunidades ribereñas que viajan entre 8 y 24 horas en bote para acceder a hospitales o defensa legal.',
    tags: [
      { label: '61.3% Anemia Infantil', urgent: true },
      { label: 'Foto Real • Nauta, Loreto', urgent: false },
    ],
    img: realNautaLoreto,
  },
];

export default function Hero() {
  const { siteConfig } = useCms();
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const scene = HERO_SCENES[activeSceneIdx];

  const handlePhotoTilt = (e) => {
    if (window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -(y * 4), ry: x * 5 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section id="inicio" className="hero-section">
      <div className="container hero-container">
        <div className="hero-badge">
          <span className="pulse-dot"></span>
          {siteConfig.heroBadge || 'OBSERVATORIO DOCUMENTAL • REGIÓN LORETO, PERÚ'}
        </div>

        <h1 className="hero-title">
          En la Región Loreto, la pobreza se mide en <span className="highlight-text">derechos vulnerados</span>, no solo en soles.
        </h1>

        <p className="hero-description">
          Más del <strong>81% de las cuencas rurales de Loreto</strong> carecen de agua segura, salud y protección.
          El caso de <strong>Condorcanqui y la frontera con Datem del Marañón</strong> expone el abandono estatal sobre
          niñas y escolares <strong>Awajún y Wampís</strong>.
        </p>

        <div className="hero-actions-organized">
          <div className="hero-primary-btns">
            <a href="#galeria" className="btn btn-primary-clean">
              📷 Galería Real de Loreto
            </a>
            <a href="#ayuda" className="btn btn-urgent-clean">
              🚨 Líneas de Ayuda Urgente 24/7
            </a>
          </div>

          <div className="hero-shortcuts-row">
            <span className="shortcuts-label">Índice directo:</span>
            <a href="#pobreza" className="hero-shortcut-chip">
              03 · Pobreza 5D
            </a>
            <a href="#mapa" className="hero-shortcut-chip">
              07 · Mapa Loreto
            </a>
            <a href="#condorcanqui" className="hero-shortcut-chip">
              05 · Condorcanqui
            </a>
            <a href="#actividades" className="hero-shortcut-chip">
              11 · Actividades Solidarias
            </a>
            <a href="#voluntariado" className="hero-shortcut-chip">
              12 · Voluntariado
            </a>
          </div>
        </div>

        {/* REAL PHOTOGRAPHY SHOWCASE WITH INTERACTIVE SCENE SWITCHER */}
        <div className="hero-photo-showcase">
          <div className="hero-scene-tabs" role="tablist" aria-label="Fotografías reales de Loreto">
            {HERO_SCENES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === activeSceneIdx}
                className={`hero-scene-tab ${idx === activeSceneIdx ? 'active' : ''}`}
                onClick={() => setActiveSceneIdx(idx)}
              >
                {s.tabLabel}
              </button>
            ))}
          </div>

          <div
            className="photo-frame interactive-3d-frame"
            onMouseMove={handlePhotoTilt}
            onMouseLeave={resetTilt}
            style={{
              transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <img
              src={scene.img}
              alt={scene.captionText}
              className="hero-loreto-image"
              loading="eager"
            />
            <div className="photo-overlay-badge">
              <span className="live-dot"></span>
              {scene.badge}
            </div>
            <div className="photo-caption-bar">
              <div className="caption-text">
                <strong>{scene.captionTitle}</strong> {scene.captionText}
              </div>
              <div className="caption-tags">
                {scene.tags.map((t, i) => (
                  <span key={i} className={`cap-tag ${t.urgent ? 'urgent' : ''}`}>
                    {t.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Key Alarm Metrics Carousel with Reliable Sources */}
        <CardCarousel itemCount={4} ariaLabel="Cifras críticas de Loreto" compact>
          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-icon red"><IconAlertCircle size={22} /></span>
              <span className="metric-tag">Brecha Loretana</span>
            </div>
            <div className="metric-val">{MULTIDIMENSIONAL_POVERTY.general.ruralLoretoMultidimensionalRate}</div>
            <div className="metric-title">Pobreza Multidimensional Rural</div>
            <p className="metric-note">
              Más de 8 de cada 10 familias rurales en Loreto carecen a la vez de agua, salud y luz.
            </p>
            <div className="metric-source-badge">
              📋 <strong>Fuente:</strong> INEI - ENAHO (Pobreza Multidimensional)
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-icon blue"><IconDroplets size={22} /></span>
              <span className="metric-tag">Cuencas Loreto</span>
            </div>
            <div className="metric-val">84.7%</div>
            <div className="metric-title">Sin Red de Agua Potable</div>
            <p className="metric-note">
              Consumo directo de ríos expuestos a metales pesados y parásitos crónicos.
            </p>
            <div className="metric-source-badge">
              📋 <strong>Fuente:</strong> SUNASS / PNSR (Saneamiento Rural)
            </div>
          </div>

          <div className="metric-card highlight-card">
            <div className="metric-header">
              <span className="metric-icon amber"><IconHeartPulse size={22} /></span>
              <span className="metric-tag urgent">Caso Frontera</span>
            </div>
            <div className="metric-val">+500</div>
            <div className="metric-title">Denuncias en Albergues Escolares</div>
            <p className="metric-note">
              Condorcanqui / Datem del Marañón: niñas Awajún víctimas de abuso y VIH sin justicia.
            </p>
            <div className="metric-source-badge">
              📋 <strong>Fuente:</strong> Defensoría del Pueblo / CDC - MINSA
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-icon green"><IconShield size={22} /></span>
              <span className="metric-tag">Infancia Loreto</span>
            </div>
            <div className="metric-val">61.3%</div>
            <div className="metric-title">Anemia en Menores de 3 Años</div>
            <p className="metric-note">
              La tasa de anemia más alta de todo el país, hipotecando el desarrollo de la niñez.
            </p>
            <div className="metric-source-badge">
              📋 <strong>Fuente:</strong> INEI - Encuesta Demográfica (ENDES)
            </div>
          </div>
        </CardCarousel>
      </div>
    </section>
  );
}
