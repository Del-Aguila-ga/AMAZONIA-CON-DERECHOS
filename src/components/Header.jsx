import React, { useState } from 'react';
import { IconShieldAlert, IconPhone, IconScale, IconUsers, IconAlertCircle } from './Icons';

export default function Header({ onQuickExit }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      {/* Top emergency ribbon */}
      <div className="emergency-ribbon">
        <div className="container ribbon-content">
          <div className="ribbon-alert">
            <IconAlertCircle size={16} />
            <span>Región Loreto • ¿En situación de violencia o emergencia médica?</span>
          </div>
          <div className="ribbon-links">
            <a href="tel:100" className="ribbon-btn urgent">
              <IconPhone size={14} /> Línea 100 (Violencia)
            </a>
            <a href="tel:113" className="ribbon-btn health">
              <IconPhone size={14} /> Línea 113 (VIH / Salud)
            </a>
            <button 
              type="button" 
              className="quick-exit-btn"
              onClick={onQuickExit}
              title="Cierra esta página rápidamente y abre Google por seguridad"
            >
              🛡️ Salida Rápida
            </button>
          </div>
        </div>
      </div>

      {/* Main navigation with ONLY 4 BUTTONS */}
      <nav className="main-nav">
        <div className="container nav-content">
          <a href="#inicio" className="brand-logo">
            <span className="logo-badge">
              <IconScale size={24} />
            </span>
            <div className="logo-text">
              <span className="logo-title">AMAZONÍA LORETANA CON DERECHOS</span>
              <span className="logo-subtitle">Región Loreto & Cuencas Amazónicas • Perú</span>
            </div>
          </a>

          {/* Mobile hamburger */}
          <button 
            type="button" 
            className="mobile-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>

          {/* Navigation links - STRICTLY 4 BUTTONS */}
          <ul className={`nav-menu ${menuOpen ? 'is-open' : ''}`}>
            <li>
              <a href="#pobreza" className="nav-btn-link" onClick={() => setMenuOpen(false)}>
                Pobreza Multidimensional
              </a>
            </li>
            <li>
              <a href="#derechos" className="nav-btn-link" onClick={() => setMenuOpen(false)}>
                Derechos
              </a>
            </li>
            <li>
              <a href="#ayuda" className="nav-btn-link nav-btn-urgent" onClick={() => setMenuOpen(false)}>
                Ayuda Urgente
              </a>
            </li>
            <li>
              <a href="#voluntariado" className="nav-cta" onClick={() => setMenuOpen(false)}>
                <IconUsers size={16} /> Registro Voluntariado
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
