import React from 'react';
import { IconScale, IconPhone, IconShield, IconHeartPulse, IconUsers } from './Icons';

export default function Footer({ onQuickExit }) {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-main-grid">
          {/* Brand Col */}
          <div className="footer-col brand-col">
            <div className="footer-brand">
              <span className="footer-logo-badge">
                <IconScale size={24} />
              </span>
              <span className="footer-brand-title">AMAZONÍA LORETANA CON DERECHOS</span>
            </div>
            <p className="footer-mission">
              Plataforma cívica independiente para la visibilización de la pobreza multidimensional en la 
              <strong> Región Loreto</strong>, la exigencia de justicia tomando como ejemplo emblemático el caso de Condorcanqui, 
              y la articulación de organizaciones juveniles en las cuencas de Loreto y la Amazonía peruana.
            </p>
            <div className="footer-emergency-pill">
              <IconPhone size={16} />
              <span>Línea 100 y Línea 113 gratuitas las 24 horas</span>
            </div>
          </div>

          {/* Quick Nav Col */}
          <div className="footer-col">
            <h4 className="footer-col-title">Secciones de la Plataforma</h4>
            <ul className="footer-links">
              <li><a href="#pobreza">Pobreza Multidimensional en Loreto</a></li>
              <li><a href="#condorcanqui">Ejemplo Emblemático: Condorcanqui</a></li>
              <li><a href="#juego">Minijuego Fluvial de los Derechos</a></li>
              <li><a href="#derechos">Conoce tus Derechos (Leyes)</a></li>
              <li><a href="#mapa">Mapa de las 8 Provincias de Loreto</a></li>
              <li><a href="#historias">Historias y Testimonios</a></li>
              <li><a href="#ayuda">Dónde Puedo Recibir Ayuda</a></li>
              <li><a href="#propuestas">Propuestas Ciudadanas Loretanas</a></li>
              <li><a href="#voluntariado">Registro de Voluntariados de Loreto</a></li>
            </ul>
          </div>

          {/* Emergency & Solidarity Col */}
          <div className="footer-col">
            <h4 className="footer-col-title">Líneas de Auxilio Urgente</h4>
            <ul className="footer-hotlines-list">
              <li>
                <strong>Línea 100:</strong> Violencia familiar y sexual (MIMP)
              </li>
              <li>
                <strong>Línea 113 (Op. 4):</strong> Salud, VIH y Tratamiento TARV (MINSA)
              </li>
              <li>
                <strong>0800-15170:</strong> Defensoría del Pueblo (Gratuito nacional)
              </li>
              <li>
                <strong>SíseVe (Minedu):</strong> Reporte contra violencia escolar
              </li>
            </ul>

            <div className="footer-quick-exit-box">
              <span>¿Necesitas salir de esta página rápidamente?</span>
              <button 
                type="button" 
                className="btn-exit-footer"
                onClick={onQuickExit}
              >
                🛡️ Botón de Salida Rápida
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom-bar">
          <p className="copyright-text">
            © {new Date().getFullYear()} Amazonía Loretana con Derechos. Desarrollado con pertinencia cultural en solidaridad con los pueblos 
            Kukama Kukamiria, Awajún, Wampís, Shawii, Kichwa, Matsés, Tikuna, Urarina, Murui y todas las familias de la Región Loreto.
          </p>
          <div className="bottom-badges">
            <span className="bottom-tag">Región Loreto</span>
            <span className="bottom-tag">Justicia Social</span>
            <span className="bottom-tag">Cero Violencia a la Niñez</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
