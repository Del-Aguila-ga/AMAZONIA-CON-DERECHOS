import React, { useState } from 'react';
import { CONDORCANQUI_CASE } from '../data/platformData';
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
          <span>CASO EMBLEMÁTICO DE VULNERACIÓN SISTÉMICA DE DERECHOS HUMANOS</span>
        </div>

        <div className="section-header text-center">
          <span className="section-kicker kicker-urgent">FRONTERA AMAZONAS - LORETO</span>
          <h2 className="section-title text-white">{CONDORCANQUI_CASE.title}</h2>
          <p className="section-subtitle text-light">
            {CONDORCANQUI_CASE.summary}
          </p>
        </div>

        {/* Big numbers summary */}
        <div className="condorcanqui-metrics-row">
          {CONDORCANQUI_CASE.keyMetrics.map((metric, i) => (
            <div key={i} className="case-metric-box">
              <span className="case-metric-number">{metric.value}</span>
              <span className="case-metric-label">{metric.label}</span>
            </div>
          ))}
        </div>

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
                  No son favores ni promesas: son derechos fundamentales que el Estado peruano debe cumplir hoy.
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
            <strong>¿Eres docente, estudiante o líder comunal en la Amazonía?</strong>
            <span>Conoce tus derechos ante la ley peruana o reporta de inmediato cualquier situación de riesgo.</span>
          </div>
          <div className="callout-actions">
            <a href="#derechos" className="btn btn-primary">
              Conoce tus Derechos <IconChevronRight size={18} />
            </a>
            <a href="#ayuda" className="btn btn-outline-light">
              Canales de Auxilio y Salud
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
