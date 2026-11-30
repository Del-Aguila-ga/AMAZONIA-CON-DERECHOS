import React, { useState } from 'react';
import { MULTIDIMENSIONAL_POVERTY } from '../data/platformData';
import { 
  IconHeartPulse, 
  IconDroplets, 
  IconShieldAlert, 
  IconBookOpen, 
  IconRadio, 
  IconCheckCircle2, 
  IconAlertCircle 
} from './Icons';

export default function MultidimensionalPoverty() {
  const [selectedDimension, setSelectedDimension] = useState(MULTIDIMENSIONAL_POVERTY.dimensions[0]);
  const [activeTab, setActiveTab] = useState('dimensiones'); // 'dimensiones' | 'comparador'

  const getDimensionIcon = (id) => {
    switch (id) {
      case 'salud': return <IconHeartPulse size={24} />;
      case 'agua': return <IconDroplets size={24} />;
      case 'violencia': return <IconShieldAlert size={24} />;
      case 'educacion': return <IconBookOpen size={24} />;
      case 'conectividad': return <IconRadio size={24} />;
      default: return <IconAlertCircle size={24} />;
    }
  };

  return (
    <section id="pobreza" className="section-padding bg-light">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-kicker">ENFOQUE MULTIDIMENSIONAL</span>
          <h2 className="section-title">¿Qué significa la Pobreza Real en Loreto?</h2>
          <p className="section-subtitle">
            Durante décadas, las estadísticas oficiales han dicho que quien gane más de 446 soles ya no es pobre. 
            Pero si tienes dinero para arroz y no tienes agua limpia, si tu hija es violentada y no hay fiscalía, 
            o si enfermas de VIH y la posta no tiene medicinas, <strong>sigues atrapado en la pobreza más brutal</strong>.
          </p>
        </div>

        {/* Selector de Vista Limpio y Organizado */}
        <div className="tab-pills-wrapper-organized">
          <button 
            type="button"
            className={`tab-pill-clean ${activeTab === 'dimensiones' ? 'active' : ''}`}
            onClick={() => setActiveTab('dimensiones')}
          >
            <span className="tab-pill-icon">📊</span>
            <span className="tab-pill-text">1. Las 5 Dimensiones en Loreto</span>
          </button>
          <button 
            type="button"
            className={`tab-pill-clean ${activeTab === 'comparador' ? 'active' : ''}`}
            onClick={() => setActiveTab('comparador')}
          >
            <span className="tab-pill-icon">⚖️</span>
            <span className="tab-pill-text">2. Comparativa Loreto vs. Lima</span>
          </button>
        </div>

        {activeTab === 'dimensiones' ? (
          <div className="multidimensional-grid">
            {/* Dimensions Selector Buttons */}
            <div className="dimensions-menu">
              {MULTIDIMENSIONAL_POVERTY.dimensions.map((dim) => {
                const isSelected = selectedDimension.id === dim.id;
                return (
                  <button
                    key={dim.id}
                    type="button"
                    className={`dimension-btn ${isSelected ? 'selected' : ''}`}
                    onClick={() => setSelectedDimension(dim)}
                  >
                    <div className="dim-btn-icon" style={{ color: dim.color }}>
                      {getDimensionIcon(dim.id)}
                    </div>
                    <div className="dim-btn-text">
                      <strong>{dim.name}</strong>
                      <span className="dim-stat-preview">{dim.stat} • {dim.statLabel.slice(0, 32)}...</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dimension Detail Card */}
            <div className="dimension-detail-card">
              <div className="detail-top" style={{ borderLeftColor: selectedDimension.color }}>
                <div className="detail-badge" style={{ backgroundColor: `${selectedDimension.color}15`, color: selectedDimension.color }}>
                  {getDimensionIcon(selectedDimension.id)}
                  <span>Dimensión Evaluada</span>
                </div>
                <h3 className="detail-title">{selectedDimension.name}</h3>
              </div>

              <div className="detail-stat-box" style={{ borderColor: `${selectedDimension.color}40` }}>
                <div className="stat-number" style={{ color: selectedDimension.color }}>
                  {selectedDimension.stat}
                </div>
                <div className="stat-label">
                  {selectedDimension.statLabel}
                  <div className="stat-source-tag">
                    📋 {selectedDimension.source || "Fuente oficial: INEI - ENAHO"}
                  </div>
                </div>
              </div>

              <div className="detail-list-wrapper">
                <h4>Manifestaciones concretas en las cuencas:</h4>
                <ul className="detail-items">
                  {selectedDimension.details.map((item, idx) => (
                    <li key={idx} className="detail-item">
                      <span className="check-bullet" style={{ color: selectedDimension.color }}>
                        <IconCheckCircle2 size={18} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="detail-footer-note">
                <IconAlertCircle size={16} />
                <span>
                  Esta privación no se resuelve únicamente con bonos económicos asistenciales; requiere presencia territorial del Estado e inversión estructural intercultural.
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="comparator-container">
            <div className="comparator-cards">
              <div className="comp-card monetary">
                <div className="comp-header">
                  <span className="comp-badge">Medición Tradicional</span>
                  <h3>Pobreza Monetaria (INEI)</h3>
                </div>
                <div className="comp-body">
                  <div className="comp-stat-row">
                    <span className="lbl">Línea de Pobreza:</span>
                    <span className="val">~S/ 446 / mes por persona</span>
                  </div>
                  <div className="comp-stat-row">
                    <span className="lbl">Tasa oficial en Loreto:</span>
                    <span className="val highlight">39.8%</span>
                  </div>
                  <div className="comp-explanation">
                    <p>
                      <strong>El sesgo monetario:</strong> En muchas comunidades nativas de los ríos Pastaza, Tigre o Marañón, 
                      las familias cultivan plátano y pescan. No manejan efectivo diario, o si reciben un bono superan artificialmente 
                      el umbral de S/ 446, <em>"dejando de ser pobres en el papel"</em>.
                    </p>
                    <p className="comp-fail">
                      ❌ Ignora si el agua del río contiene hidrocarburos, si hay médico o si la escuela se cae a pedazos.
                    </p>
                  </div>
                </div>
              </div>

              <div className="comp-card multidimensional">
                <div className="comp-header">
                  <span className="comp-badge active">Medición Integral y Digna</span>
                  <h3>Pobreza Multidimensional (IPM)</h3>
                </div>
                <div className="comp-body">
                  <div className="comp-stat-row">
                    <span className="lbl">Criterio:</span>
                    <span className="val">Privación de 5 derechos básicos</span>
                  </div>
                  <div className="comp-stat-row">
                    <span className="lbl">Tasa real rural Loreto:</span>
                    <span className="val urgent">81.2%</span>
                  </div>
                  <div className="comp-explanation">
                    <p>
                      <strong>La verdad sobre el terreno:</strong> Considera si la familia tiene acceso a agua no contaminada, 
                      escuelas con docentes estables, protección ante delitos sexuales, tratamiento médico de emergencia y telecomunicaciones.
                    </p>
                    <p className="comp-success">
                      ✅ Refleja con precisión la emergencia humanitaria que padecen los pueblos originarios de la Amazonía.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="comparator-summary-banner">
              <strong>Conclusión Urgente:</strong> Más de 8 de cada 10 habitantes de zonas rurales en Loreto viven en pobreza multidimensional. 
              El debate no es cuánto dinero tienen en el bolsillo, sino <em>por qué el Estado ha abandonado la garantía de sus derechos humanos más básicos</em>.
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
