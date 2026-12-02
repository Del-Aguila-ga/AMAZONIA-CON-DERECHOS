import React, { useState, useEffect } from 'react';
import { useCms } from '../context/CmsContext';
import { IconPhone, IconScale, IconUsers, IconAlertCircle, IconShield } from './Icons';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { openCmsPortal, cmsSession } = useCms();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="site-header">
      {/* Top emergency ribbon (ultra-compact on mobile) */}
      <div className="emergency-ribbon">
        <div className="container ribbon-content">
          <div className="ribbon-alert">
            <IconAlertCircle size={14} />
            <span className="ribbon-text-full">Región Loreto • ¿En situación de violencia o emergencia médica?</span>
            <span className="ribbon-text-short">Auxilio 24/7:</span>
          </div>
          <div className="ribbon-links">
            <a href="tel:100" className="ribbon-btn urgent">
              <IconPhone size={13} /> <span>Línea 100</span> <span className="ribbon-btn-sub">(Violencia)</span>
            </a>
            <a href="tel:113" className="ribbon-btn health">
              <IconPhone size={13} /> <span>Línea 113</span> <span className="ribbon-btn-sub">(VIH / Salud)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="main-nav">
        <div className="container nav-content">
          <a href="#inicio" className="brand-logo" onClick={() => setMenuOpen(false)}>
            <span className="logo-badge">
              <IconScale size={24} />
            </span>
            <div className="logo-text">
              <span className="logo-title">AMAZONÍA LORETANA CON DERECHOS</span>
              <span className="logo-subtitle">Región Loreto & Cuencas Amazónicas • Perú</span>
            </div>
          </a>

          {/* Animated Hamburger -> X Toggle Button (Desktop Web & Mobile) */}
          <button
            type="button"
            className={`mobile-toggle ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={menuOpen}
          >
            <span className="hamburger-box" aria-hidden="true">
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </span>
            <span className="menu-toggle-label">{menuOpen ? 'Cerrar' : 'Menú'}</span>
          </button>

          {/* Smooth Backdrop Overlay for Mobile Menu */}
          <div
            className={`mobile-nav-backdrop ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Navigation links */}
          <ul className={`nav-menu ${menuOpen ? 'is-open' : ''}`}>
            <li>
              <a href="#pobreza" className="nav-btn-link" onClick={() => setMenuOpen(false)}>
                <span className="nav-item-index">01</span>
                <span>Pobreza Multidimensional</span>
              </a>
            </li>
            <li>
              <a href="#derechos" className="nav-btn-link" onClick={() => setMenuOpen(false)}>
                <span className="nav-item-index">02</span>
                <span>Derechos</span>
              </a>
            </li>
            <li>
              <a href="#ayuda" className="nav-btn-link nav-btn-urgent" onClick={() => setMenuOpen(false)}>
                <span className="nav-item-index">03</span>
                <span>Ayuda Urgente</span>
              </a>
            </li>
            <li>
              <a href="#actividades" className="nav-btn-link" onClick={() => setMenuOpen(false)}>
                <span className="nav-item-index">04</span>
                <span>Actividades Solidarias</span>
              </a>
            </li>
            <li>
              <a href="#voluntariado" className="nav-cta" onClick={() => setMenuOpen(false)}>
                <IconUsers size={16} /> Registro Voluntariado
              </a>
            </li>
            <li>
              <button
                type="button"
                className="nav-cms-btn"
                onClick={() => {
                  setMenuOpen(false);
                  openCmsPortal(cmsSession.role === 'admin' ? 'admin' : 'coordinator');
                }}
              >
                <IconShield size={16} />
                <span>
                  {cmsSession.role === 'admin'
                    ? 'Panel Administradora (Activo)'
                    : cmsSession.role === 'coordinator'
                    ? 'Mi Panel de Vocero / Org'
                    : 'Portal Voceros / Coordinadores'}
                </span>
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
