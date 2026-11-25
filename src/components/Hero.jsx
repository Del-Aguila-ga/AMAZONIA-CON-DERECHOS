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
          OBSERVATORIO Y ACCIÓN CIUDADANA • REGIÓN LORETO, PERÚ
        </div>

        <h1 className="hero-title">
          En la <span className="highlight-text">Región Loreto</span>, la pobreza no se mide solo en soles, sino en derechos vulnerados.
        </h1>

        <p className="hero-description">
          La <strong>pobreza multidimensional en Loreto</strong> significa carecer de agua potable, postas sin medicinas para el <strong>VIH</strong>, 
          escuelas desprotegidas y aislamiento fluvial extremo. Como ejemplo desgarrador de esta desprotección total, el caso de <strong>Condorcanqui</strong> (en la frontera con Datem del Marañón, Loreto) 
          demuestra cómo la ausencia del Estado termina en abusos sistemáticos, embarazos forzados y contagios de VIH en niñas y adolescentes <strong>Awajún y Wampís</strong>.
        </p>

        {/* Quick CTA Actions */}
        <div className="hero-actions">
          <a href="#condorcanqui" className="btn btn-primary">
            Ver Ejemplo Emblemático (Condorcanqui) <IconChevronRight size={18} />
          </a>
          <a href="#mapa" className="btn btn-outline">
            Explorar Mapa de Provincias de Loreto
          </a>
          <a href="#juego" className="btn btn-accent">
            🎮 Jugar Misión Fluvial con el Cursor
          </a>
          <a href="#voluntariado" className="btn btn-outline-light">
            <IconUsers size={18} /> Súmate al Voluntariado Loretano
          </a>
        </div>

        {/* FEATURED DOCUMENTARY PHOTOGRAPHY OF LORETO */}
        <div className="hero-photo-showcase">
          <div className="photo-frame">
            <img 
              src={loretoHeroImg} 
              alt="Pobreza multidimensional en Loreto: palafitos en el río y canoas de madera sin agua potable" 
              className="hero-loreto-image"
            />
            <div className="photo-overlay-badge">
              <span className="live-dot"></span>
              FOTOGRAFÍA DOCUMENTAL • COMUNIDAD FLUVIAL EN LORETO
            </div>
            <div className="photo-caption-bar">
              <div className="caption-text">
                <strong>La paradoja de Loreto:</strong> Familias que viven sobre las aguas más caudalosas del planeta, 
                pero obligadas a consumir agua de río sin tratar ni clorar, expuestas a diarreas, parásitos y metales pesados.
              </div>
              <div className="caption-tags">
                <span className="cap-tag urgent">84.7% Sin Agua Potable</span>
                <span className="cap-tag">Palafitos sobre el Río</span>
                <span className="cap-tag">Aislamiento Fluvial</span>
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
              Más del 80% de familias en cuencas de Loreto carecen simultáneamente de agua potable, salud continua y justicia.
            </p>
            <div className="metric-source-badge">
              📋 <strong>Fuente oficial:</strong> INEI - ENAHO (Informe Técnico Pobreza Multidimensional)
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-icon blue"><IconDroplets size={22} /></span>
              <span className="metric-tag">Cuencas de Loreto</span>
            </div>
            <div className="metric-val">84.7%</div>
            <div className="metric-title">Sin Red Pública de Agua</div>
            <p className="metric-note">
              Consumo forzado de agua fluvial expuesta a metales pesados, derrames y parásitos crónicos en comunidades nativas.
            </p>
            <div className="metric-source-badge">
              📋 <strong>Fuente oficial:</strong> SUNASS / PNSR (Programa Nacional de Saneamiento Rural)
            </div>
          </div>

          <div className="metric-card highlight-card">
            <div className="metric-header">
              <span className="metric-icon amber"><IconHeartPulse size={22} /></span>
              <span className="metric-tag urgent">Ejemplo Emblemático</span>
            </div>
            <div className="metric-val">+500</div>
            <div className="metric-title">Denuncias en Residencias Escolares</div>
            <p className="metric-note">
              El caso Condorcanqui / Datem del Marañón: niñas Awajún víctimas de abuso y VIH por abandono del Estado.
            </p>
            <div className="metric-source-badge">
              📋 <strong>Fuente oficial:</strong> Defensoría del Pueblo / CDC Perú - MINSA
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-icon green"><IconShield size={22} /></span>
              <span className="metric-tag">Infancia Loretana</span>
            </div>
            <div className="metric-val">61.3%</div>
            <div className="metric-title">Anemia Infantil en Loreto</div>
            <p className="metric-note">
              La tasa de anemia más alta de todo el Perú, comprometiendo el desarrollo y futuro de una generación entera.
            </p>
            <div className="metric-source-badge">
              📋 <strong>Fuente oficial:</strong> INEI - Encuesta Demográfica y de Salud Familiar (ENDES)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
