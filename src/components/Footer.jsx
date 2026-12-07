import React from 'react';
import { useCms } from '../context/CmsContext';
import { IconScale, IconPhone, IconShield, IconUsers, IconAlertCircle } from './Icons';

export default function Footer() {
  const { openCmsLogin, cmsSession } = useCms();
  return (
    <footer className="site-footer">
      <div className="container footer-content-summarized">
        {/* Brand & Purpose in a concise, high-contrast summary */}
        <div className="footer-summary-top">
          <div className="footer-brand-simple">
            <span className="footer-logo-badge">
              <IconScale size={24} />
            </span>
            <div>
              <h3 className="footer-title-bold">AMAZONÍA LORETANA CON DERECHOS</h3>
              <p className="footer-subtitle-concise">
                Observatorio cívico por la niñez y las cuencas de Loreto • Frente a la pobreza multidimensional y por justicia social.
              </p>
            </div>
          </div>

          {/* Quick Access to the 4 Core Sections */}
          <nav className="footer-nav-simple" aria-label="Navegación del pie de página">
            <a href="#pobreza" className="footer-quick-link">Pobreza Multidimensional</a>
            <a href="#derechos" className="footer-quick-link">Derechos</a>
            <a href="#becas" className="footer-quick-link">Becas y Oportunidades</a>
            <a href="#ayuda" className="footer-quick-link urgent-link">Ayuda Urgente</a>
            <a href="#voluntariado" className="footer-quick-link">Registro Voluntariado</a>
          </nav>
        </div>

        {/* Compact Emergency Hotlines Banner */}
        <div className="footer-emergency-strip">
          <div className="emergency-strip-label">
            <IconAlertCircle size={18} />
            <span>Auxilio Gratuito 24/7:</span>
          </div>
          <div className="emergency-strip-pills">
            <a href="tel:100" className="footer-pill-btn hotline-100">
              <IconPhone size={14} /> Línea 100 (Violencia)
            </a>
            <a href="tel:113" className="footer-pill-btn hotline-113">
              <IconPhone size={14} /> Línea 113 (Salud y VIH)
            </a>
            <a href="tel:080015170" className="footer-pill-btn hotline-defensoria">
              <IconShield size={14} /> Defensoría: 0800-15170
            </a>
          </div>
        </div>

        {/* CMS Intranet Login Strip (Separated from public coordinator registration) */}
        <div className="footer-cms-box">
          <div className="footer-cms-copy">
            <strong>🔐 CMS e Intranet de Gestión</strong>
            <span>
              Acceso exclusivo para la Administradora y Coordinadores con cuenta aprobada.
            </span>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm footer-cms-login-btn"
            onClick={openCmsLogin}
          >
            {cmsSession.role !== 'guest'
              ? 'Ir a la Intranet Activa →'
              : 'Iniciar Sesión CMS / Intranet'}
          </button>
        </div>

        {/* Clean bottom line with copyright & source reference */}
        <div className="footer-summary-bottom">
          <p className="footer-copy-text">
            © {new Date().getFullYear()} Amazonía Loretana con Derechos • Respaldado con datos oficiales de INEI, ENDES, SUNASS, Defensoría del Pueblo y CDC Perú.
          </p>
          <div className="footer-simple-tags">
            <span className="footer-tag-clean">Región Loreto</span>
            <span className="footer-tag-clean">Pueblos Originarios</span>
            <span className="footer-tag-clean">Derechos de la Niñez</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
