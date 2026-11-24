import React, { useState } from 'react';
import { PROVINCES_DATA } from '../data/platformData';
import { 
  IconMapPin, 
  IconDroplets, 
  IconHeartPulse, 
  IconAlertCircle, 
  IconFilter, 
  IconScale, 
  IconUsers 
} from './Icons';

export default function InequalityMap() {
  const [selectedMetric, setSelectedMetric] = useState('pobrezaMultidimensional');
  const [selectedProvince, setSelectedProvince] = useState(PROVINCES_DATA[0]);
  const [filterRegion, setFilterRegion] = useState('all');

  const metrics = [
    { id: 'pobrezaMultidimensional', label: 'Pobreza Multidimensional (%)', unit: '%' },
    { id: 'sinAguaPotable', label: 'Sin Agua Potable de Red (%)', unit: '%' },
    { id: 'anemiaInfantil', label: 'Anemia en Menores de 3 años (%)', unit: '%' },
  ];

  const filteredProvinces = PROVINCES_DATA.filter((p) => {
    if (filterRegion === 'all') return true;
    return p.region === filterRegion;
  });

  return (
    <section id="mapa" className="section-padding">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-kicker">OBSERVATORIO TERRITORIAL</span>
          <h2 className="section-title">Mapa de Desigualdades Amazónicas</h2>
          <p className="section-subtitle">
            Compara la realidad de las 8 provincias de Loreto y la provincia de Condorcanqui (Amazonas). 
            Selecciona un indicador o pulsa sobre una provincia para analizar sus cuencas, pueblos originarios y brechas de supervivencia.
          </p>
        </div>

        {/* Metric Selector & Filter Bar */}
        <div className="map-toolbar">
          <div className="metric-toggle-group">
            <span className="toolbar-label">Indicador a comparar:</span>
            {metrics.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`metric-toggle-btn ${selectedMetric === m.id ? 'active' : ''}`}
                onClick={() => setSelectedMetric(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="region-filter-group">
            <IconFilter size={16} />
            <select 
              value={filterRegion} 
              onChange={(e) => setFilterRegion(e.target.value)}
              className="region-select"
            >
              <option value="all">Todas las Regiones (Loreto + Amazonas)</option>
              <option value="Loreto">Solo Provincias de Loreto (8)</option>
              <option value="Amazonas">Solo Condorcanqui (Amazonas)</option>
            </select>
          </div>
        </div>

        {/* Interactive Dashboard Grid */}
        <div className="map-dashboard-grid">
          {/* Provinces Comparative Cards List */}
          <div className="provinces-cards-list">
            <div className="list-heading">
              <span>Provincias Amazónicas ({filteredProvinces.length})</span>
              <span className="sub">Haz clic para ver el diagnóstico territorial</span>
            </div>

            <div className="provinces-scroll-area">
              {filteredProvinces.map((prov) => {
                const isSelected = selectedProvince.id === prov.id;
                const metricValue = prov[selectedMetric];
                
                // Color scale based on percentage
                let barColor = '#2a9d8f';
                if (metricValue >= 80) barColor = '#d9383a';
                else if (metricValue >= 65) barColor = '#e76f51';
                else if (metricValue >= 50) barColor = '#e9c46a';

                return (
                  <div
                    key={prov.id}
                    className={`province-card-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => setSelectedProvince(prov)}
                  >
                    <div className="item-header">
                      <div className="item-title-wrap">
                        <IconMapPin size={16} className="pin-icon" />
                        <strong className="item-name">{prov.name}</strong>
                      </div>
                      <span className={`priority-badge ${prov.prioridad.toLowerCase().includes('emergencia') ? 'urgent' : ''}`}>
                        {prov.prioridad}
                      </span>
                    </div>

                    <div className="item-metric-row">
                      <span className="metric-name-txt">
                        {metrics.find(m => m.id === selectedMetric)?.label}:
                      </span>
                      <strong className="metric-number-txt" style={{ color: barColor }}>
                        {metricValue}%
                      </strong>
                    </div>

                    {/* Progress visual bar */}
                    <div className="item-bar-bg">
                      <div 
                        className="item-bar-fill"
                        style={{ width: `${Math.min(metricValue, 100)}%`, backgroundColor: barColor }}
                      ></div>
                    </div>

                    <div className="item-tags-row">
                      <span className="item-pueblos">
                        👥 {prov.pueblos.slice(0, 3).join(', ')} {prov.pueblos.length > 3 ? '...' : ''}
                      </span>
                      <span className="item-vih">
                        🚨 {prov.vihAlarm.slice(0, 24)}...
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Province Deep Inspection Panel */}
          <div className="province-inspector-panel">
            {selectedProvince ? (
              <div className="inspector-card">
                <div className="inspector-header">
                  <div className="header-meta">
                    <span className="inspector-region-tag">{selectedProvince.region} • Frontera Amazónica</span>
                    <h3 className="inspector-title">{selectedProvince.name}</h3>
                  </div>
                  <span className="inspector-status-badge">
                    {selectedProvince.prioridad}
                  </span>
                </div>

                <div className="inspector-kpis">
                  <div className="kpi-box">
                    <span className="kpi-val red">{selectedProvince.pobrezaMultidimensional}%</span>
                    <span className="kpi-lbl">Pobreza Multidimensional</span>
                  </div>
                  <div className="kpi-box">
                    <span className="kpi-val blue">{selectedProvince.sinAguaPotable}%</span>
                    <span className="kpi-lbl">Sin Red de Agua</span>
                  </div>
                  <div className="kpi-box">
                    <span className="kpi-val amber">{selectedProvince.anemiaInfantil}%</span>
                    <span className="kpi-lbl">Anemia Infantil</span>
                  </div>
                  <div className="kpi-box">
                    <span className="kpi-val orange">{selectedProvince.embarazoAdolescente}</span>
                    <span className="kpi-lbl">Embarazo Adolescente</span>
                  </div>
                </div>

                <div className="inspector-section">
                  <h4><IconAlertCircle size={18} className="text-red" /> Diagnóstico y Desafíos Críticos:</h4>
                  <p className="inspector-text">{selectedProvince.situacion}</p>
                </div>

                <div className="inspector-details-grid">
                  <div className="detail-field">
                    <span className="field-lbl">👥 Naciones Originarias que la habitan:</span>
                    <div className="pueblos-tags-wrap">
                      {selectedProvince.pueblos.map((p, i) => (
                        <span key={i} className="pueblo-tag">{p}</span>
                      ))}
                    </div>
                  </div>

                  <div className="detail-field">
                    <span className="field-lbl">🚤 Conectividad y Vías de Acceso:</span>
                    <span className="field-val">{selectedProvince.vias}</span>
                  </div>

                  <div className="detail-field full-width">
                    <span className="field-lbl">🩸 Situación de VIH y Salud Sexual:</span>
                    <div className="vih-alert-callout">
                      {selectedProvince.vihAlarm}
                    </div>
                  </div>
                </div>

                <div className="inspector-footer">
                  <div className="inspector-footer-help">
                    <span>¿Vives o trabajas en {selectedProvince.name}?</span>
                    <a href="#voluntariado" className="btn btn-sm btn-primary">
                      Registrar Voluntariado aquí
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="empty-inspector">
                <p>Selecciona una provincia para ver el diagnóstico territorial.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
