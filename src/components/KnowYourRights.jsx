import React, { useState } from 'react';
import { RIGHTS_DIRECTORY } from '../data/platformData';
import { 
  IconScale, 
  IconShield, 
  IconHeartPulse, 
  IconBookOpen, 
  IconSearch, 
  IconCheckCircle2, 
  IconPhone, 
  IconAlertCircle 
} from './Icons';

export default function KnowYourRights() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedId, setExpandedId] = useState(RIGHTS_DIRECTORY[0].id);

  const categories = [
    { id: 'all', label: 'Todos los Derechos' },
    { id: 'violencia-sexual', label: 'Vida Libre de Violencia (Ley 30364)' },
    { id: 'salud-vih', label: 'Salud, PEP y Gratuidad TARV' },
    { id: 'pueblos-indigenas', label: 'Pueblos Indígenas (Convenio 169)' },
    { id: 'ninez-educacion', label: 'Escuelas y Residencias Seguras' }
  ];

  const filteredRights = RIGHTS_DIRECTORY.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.id === selectedCategory;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.rules.some(r => r.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="derechos" className="section-padding bg-light">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-kicker">EMPODERAMIENTO LEGAL Y CIUDADANO</span>
          <h2 className="section-title">Conoce tus Derechos</h2>
          <p className="section-subtitle">
            El desconocimiento de las leyes perpetúa la impunidad. En cualquier comunidad, colegio o posta 
            de Loreto y Amazonas, <strong>estos derechos te asisten y el Estado tiene la obligación de cumplirlos</strong>.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="rights-controls-bar">
          <div className="search-input-wrapper">
            <IconSearch size={18} className="search-icon" />
            <input 
              type="text"
              placeholder="Buscar por palabra clave (ej. VIH, denuncia, escuela, intérprete)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-field"
            />
            {searchTerm && (
              <button 
                type="button" 
                className="clear-search-btn"
                onClick={() => setSearchTerm('')}
              >
                ×
              </button>
            )}
          </div>

          <div className="category-chips">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`chip-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Rights Cards List */}
        <div className="rights-cards-container">
          {filteredRights.length === 0 ? (
            <div className="no-results-box">
              <IconAlertCircle size={32} />
              <p>No se encontraron derechos con ese término de búsqueda.</p>
              <button 
                type="button" 
                className="btn btn-outline"
                onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}
              >
                Restablecer filtros
              </button>
            </div>
          ) : (
            filteredRights.map((right) => {
              const isExpanded = expandedId === right.id;
              return (
                <div key={right.id} className={`right-card ${isExpanded ? 'expanded' : ''}`}>
                  <div 
                    className="right-card-header"
                    onClick={() => setExpandedId(isExpanded ? null : right.id)}
                  >
                    <div className="right-header-left">
                      <span className="right-tag">{right.tag}</span>
                      <h3 className="right-title">{right.title}</h3>
                      <p className="right-summary">{right.category}</p>
                    </div>
                    <div className="right-header-toggle">
                      <span className="toggle-indicator">{isExpanded ? '−' : '+'}</span>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="right-card-body">
                      <div className="right-intro-text">
                        {right.content}
                      </div>

                      <div className="right-rules-box">
                        <h4 className="rules-heading">
                          <IconScale size={18} /> Puntos clave que debes saber y exigir:
                        </h4>
                        <ul className="rules-list">
                          {right.rules.map((rule, idx) => (
                            <li key={idx}>
                              <IconCheckCircle2 size={16} className="rule-check" />
                              <span>{rule}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="right-footer-channels">
                        <span className="channels-label">
                          <IconPhone size={14} /> ¿Dónde acudir o llamar?:
                        </span>
                        <div className="channels-tags">
                          {right.helplines.map((line, idx) => (
                            <span key={idx} className="channel-pill">{line}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Emergency reminder banner */}
        <div className="rights-alert-box">
          <div className="alert-icon-wrap">
            <IconHeartPulse size={24} />
          </div>
          <div className="alert-content">
            <h4>Importante: Kit de Emergencia para Víctimas de Violencia Sexual (dentro de las 72 horas)</h4>
            <p>
              Si tú o alguien que conoces sufrió una agresión sexual, acude de inmediato a la posta o centro de salud más cercano. 
              Tienes derecho irrestricto y gratuito a la <strong>Profilaxis Post-Exposición (PEP)</strong> para prevenir la transmisión del VIH 
              y a la <strong>Anticoncepción Oral de Emergencia (AOE)</strong>. Cada hora cuenta.
            </p>
          </div>
          <a href="#ayuda" className="btn btn-urgent-solid">
            Ver Canales de Ayuda
          </a>
        </div>
      </div>
    </section>
  );
}
