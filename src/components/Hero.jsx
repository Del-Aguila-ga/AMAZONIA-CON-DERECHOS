import React from 'react';
import { IconAlertCircle, IconDroplets, IconHeartPulse, IconShield, IconUsers, IconChevronRight } from './Icons';
import { MULTIDIMENSIONAL_POVERTY } from '../data/platformData';

export default function Hero() {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-bg-overlay"></div>
      <div className="container hero-container">
        <div className="hero-badge">
          <span className="pulse-dot"></span>
          OBSERVATORIO Y ACCIÓN CIUDADANA • LORETO Y AMAZONAS
        </div>

        <h1 className="hero-title">
          La pobreza en la Amazonía <span className="highlight-text">no se mide solo en soles</span>, sino en vidas y derechos vulnerados.
        </h1>

        <p className="hero-description">
          En Loreto y en comunidades fronterizas como <strong>Condorcanqui</strong>, la pobreza multidimensional 
          significa beber agua de ríos contaminados, no tener postas médicas con medicamentos para el <strong>VIH</strong>, 
          y enfrentar una alarmante desprotección ante abusos que truncan la vida de niñas y adolescentes <strong>Awajún y Wampís</strong>.
        </p>

        {/* Quick CTA Actions */}
        <div className="hero-actions">
          <a href="#condorcanqui" className="btn btn-primary">
            Ver Caso Condorcanqui <IconChevronRight size={18} />
          </a>
          <a href="#mapa" className="btn btn-outline">
            Explorar Mapa de Desigualdades
          </a>
          <a href="#voluntariado" className="btn btn-accent">
            <IconUsers size={18} /> Súmate como Voluntario/a
          </a>
        </div>

        {/* Key Alarm Metrics Grid */}
        <div className="hero-metrics-grid">
          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-icon red"><IconAlertCircle size={22} /></span>
              <span className="metric-tag">Brecha Real</span>
            </div>
            <div className="metric-val">{MULTIDIMENSIONAL_POVERTY.general.ruralLoretoMultidimensionalRate}</div>
            <div className="metric-title">Pobreza Multidimensional Rural</div>
            <p className="metric-note">
              Más del 80% de familias en cuencas de Loreto carecen simultáneamente de agua segura, salud y luz continua.
            </p>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-icon blue"><IconDroplets size={22} /></span>
              <span className="metric-tag">Agua y Salud</span>
            </div>
            <div className="metric-val">84.7%</div>
            <div className="metric-title">Sin Agua de Red Pública</div>
            <p className="metric-note">
              Consumo forzado de agua fluvial expuesta a metales pesados, derrames y parásitos crónicos.
            </p>
          </div>

          <div className="metric-card highlight-card">
            <div className="metric-header">
              <span className="metric-icon amber"><IconHeartPulse size={22} /></span>
              <span className="metric-tag urgent">Crisis Condorcanqui</span>
            </div>
            <div className="metric-val">+500</div>
            <div className="metric-title">Denuncias en Residencias Escolares</div>
            <p className="metric-note">
              Niñas y escolares Awajún contagiadas con VIH y obligadas a maternar en impunidad.
            </p>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-icon green"><IconShield size={22} /></span>
              <span className="metric-tag">Infancia</span>
            </div>
            <div className="metric-val">61.3%</div>
            <div className="metric-title">Anemia Infantil en Loreto</div>
            <p className="metric-note">
              La tasa más alta del Perú, comprometiendo el desarrollo cognitivo y el futuro de una generación.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
