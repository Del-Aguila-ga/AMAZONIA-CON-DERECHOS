import React, { useState } from 'react';
import { CONDORCANQUI_CASE } from '../data/platformData';
import CardCarousel from './CardCarousel';
import imgEscuela from '../assets/real/real-colegio-awajun.jpg';
import { 
  IconAlertCircle, 
  IconShieldAlert, 
  IconHeartPulse, 
  IconCheckCircle2, 
  IconChevronRight 
} from './Icons';

export default function CondorcanquiCase() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section id="condorcanqui" className="section-padding condorcanqui-section">
      <div className="container">
        {/* Warning / Focus Ribbon */}
        <div className="case-spotlight-ribbon">
          <IconShieldAlert size={20} />
          <span>EJEMPLO VIVO DE LA POBREZA MULTIDIMENSIONAL EN LA FRONTERA LORETO - AMAZONAS</span>
        </div>

        <div className="section-header text-center">
          <span className="section-kicker kicker-urgent">EJEMPLO EMBLEMÁTICO EN TODOS LOS SENTIDOS</span>
          <h2 className="section-title case-section-title">
            Condorcanqui: El Reflejo de la Pobreza Multidimensional en la Niñez Indígena
          </h2>
          <p className="section-subtitle case-section-subtitle">
            ¿Por qué la pobreza no es solo dinero? Porque en la provincia de Condorcanqui (limítrofe y conectada con la provincia de <strong>Datem del Marañón en Loreto</strong>), 
            la pobreza se manifiesta en su forma más brutal: <strong>escuelas sin protección</strong> donde docentes abusaron de más de 500 niñas escolares Awajún y Wampís, 
            <strong>postas sin kits de profilaxis ni antirretrovirales</strong> que provocaron contagios masivos de VIH, y la <strong>falta total de justicia en lengua originaria</strong>.
          </p>
        </div>

        {/* Visual Evidence Banner */}
        <div className="case-visual-dossier">
          <img
            src={imgEscuela}
            alt="Residencia y escuela rural en frontera amazónica Loreto - Condorcanqui"
            className="case-dossier-img"
            loading="lazy"
          />
          <div className="case-dossier-overlay">
            <span className="hud-coord-pill">📡 SECTOR FRONTERIZO • DATEM DEL MARAÑÓN / CONDORCANQUI</span>
            <p>
              Residencias escolares en zonas de difícil acceso fluvial donde la ausencia de supervisión y de postas médicas equipadas agravó la crisis.
            </p>
          </div>
        </div>

        {/* Big numbers summary carousel */}
        <CardCarousel itemCount={CONDORCANQUI_CASE.keyMetrics.length} ariaLabel="Métricas del caso Condorcanqui" compact>
          {CONDORCANQUI_CASE.keyMetrics.map((metric, i) => (
            <div key={i} className="case-metric-box">
              <span className="case-metric-number">{metric.value}</span>
              <span className="case-metric-label">{metric.label}</span>
              {metric.source && (
                <span className="case-metric-source">📋 {metric.source}</span>
              )}
            </div>
          ))}
        </CardCarousel>

        {/* Narrative & Timeline Grid */}
        <div className="case-content-grid">
          {/* Timeline / Chronology */}
          <div className="case-timeline-wrapper">
            <h3 className="case-box-title">
              <IconAlertCircle size={22} className="text-accent-amber" />
              Cronología de la Impunidad y la Resistencia
            </h3>
            <div className="timeline-items">
              {CONDORCANQUI_CASE.chronology.map((item, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div 
                    key={idx} 
                    className={`timeline-step ${isActive ? 'active-step' : ''}`}
                    onClick={() => setActiveStep(idx)}
                  >
                    <div className="step-bullet">
                      <span>{idx + 1}</span>
                    </div>
                    <div className="step-body">
                      <div className="step-meta">
                        <span className="step-year">{item.year}</span>
                        <h4 className="step-title">{item.title}</h4>
                      </div>
                      <p className="step-desc">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Demands & Structural Solutions */}
          <div className="case-demands-wrapper">
            <div className="demands-box">
              <div className="demands-header">
                <span className="demands-badge">
                  <IconHeartPulse size={18} /> Acción Inmediata
                </span>
                <h3>Exigencias de las Madres y Lideresas Awajún y Wampís</h3>
                <p>
                  Estas demandas son el camino para superar la pobreza multidimensional en cuencas de Loreto y Amazonas:
                </p>
              </div>

              <ul className="demands-list">
                {CONDORCANQUI_CASE.communityDemands.map((demand, idx) => (
                  <li key={idx} className="demand-item">
                    <span className="demand-number">{idx + 1}</span>
                    <span className="demand-text">{demand}</span>
                  </li>
                ))}
              </ul>

              <div className="quote-spotlight">
                <blockquote className="quote-text">
                  "No permitiremos que sigan llamando 'costumbre' al abuso y al contagio de nuestras hijas. 
                  En la cosmovisión Awajún y Wampís, proteger la vida de una niña es proteger la existencia misma de nuestro pueblo."
                </blockquote>
                <div className="quote-author">
                  — Rosemary Pioc, Presidenta del Consejo de Mujeres Awajún
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Callout bar */}
        <div className="case-action-callout">
          <div className="callout-text">
            <strong>¿Vives o trabajas en Loreto o zonas de frontera amazónica?</strong>
            <span>Conoce tus derechos ante la ley peruana o reporta de inmediato cualquier situación de riesgo o desabastecimiento de salud.</span>
          </div>
          <div className="callout-actions">
            <a href="#derechos" className="btn btn-primary">
              Conoce tus Derechos <IconChevronRight size={18} />
            </a>
            <a href="#ayuda" className="btn btn-urgent-solid">
              Canales de Auxilio y Salud
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
