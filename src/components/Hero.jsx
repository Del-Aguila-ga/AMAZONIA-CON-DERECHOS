import React from 'react';
import { IconAlertCircle, IconDroplets, IconHeartPulse, IconShield, IconUsers, IconChevronRight } from './Icons';
import { MULTIDIMENSIONAL_POVERTY } from '../data/platformData';
import loretoHeroImg from '../assets/loreto-pobreza.jpg';

export default function Hero() {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-bg-overlay"></div>
      <div className="container hero-container">
        <div className="hero-badge">
          <span className="pulse-dot"></span>
          🌿 OBSERVATORIO DE LA NIÑEZ • REGIÓN LORETO, PERÚ
        </div>

        {/* Resumed & Impactful Title */}
        <h1 className="hero-title">
          En la Región Loreto, la pobreza se mide en <span className="highlight-text">derechos vulnerados</span>, no solo en soles.
        </h1>

        {/* Resumed & Punchy Description */}
        <p className="hero-description">
          Más del <strong>81% de las cuencas rurales de Loreto</strong> carecen de agua segura, salud y protección. 
          El caso de <strong>Condorcanqui y la frontera con Datem del Marañón</strong> es el testimonio más desgarrador 
          de este abandono estatal sobre niñas y escolares <strong>Awajún y Wampís</strong>.
        </p>

        {/* Botones Principales Claros y Organizados */}
        <div className="hero-actions-organized">
          <div className="hero-primary-btns">
            <a href="#pobreza" className="btn btn-primary-clean">
              📊 Ver Diagnóstico de Pobreza
            </a>
            <a href="#ayuda" className="btn btn-urgent-clean">
              🚨 Líneas de Ayuda Urgente 24/7
            </a>
          </div>

          {/* Accesos directos secundarios organizados */}
          <div className="hero-shortcuts-row">
            <span className="shortcuts-label">Accesos directos:</span>
            <a href="#mapa" className="hero-shortcut-chip">
              📍 Mapa de 8 Provincias
            </a>
            <a href="#condorcanqui" className="hero-shortcut-chip">
              ⚖️ Caso Condorcanqui
            </a>
            <a href="#juego" className="hero-shortcut-chip">
              🎮 Minijuego Fluvial
            </a>
            <a href="#voluntariado" className="hero-shortcut-chip">
              🤝 Voluntariado
            </a>
          </div>
        </div>

        {/* FEATURED DOCUMENTARY PHOTOGRAPHY OF LORETO (Responsive) */}
        <div className="hero-photo-showcase">
          <div className="photo-frame">
            <img 
              src={loretoHeroImg} 
              alt="Pobreza multidimensional en Loreto: palafitos en el río y canoas de madera sin agua potable" 
              className="hero-loreto-image"
              loading="eager"
            />
            <div className="photo-overlay-badge">
              <span className="live-dot"></span>
              FOTOGRAFÍA DOCUMENTAL • COMUNIDAD FLUVIAL EN LORETO
            </div>
            <div className="photo-caption-bar">
              <div className="caption-text">
                <strong>Bajo Belén • Iquitos:</strong> Familias rodeadas por los ríos más caudalosos del mundo, 
                pero sin una sola gota de agua potable en sus hogares.
              </div>
              <div className="caption-tags">
                <span className="cap-tag urgent">84.7% Sin Agua Potable</span>
                <span className="cap-tag">Palafitos sobre el Río</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key Alarm Metrics Grid with Reliable Sources */}
        <div className="hero-metrics-grid">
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
        </div>
      </div>
    </section>
  );
}
