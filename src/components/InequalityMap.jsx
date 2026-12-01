import React, { useState } from 'react';
import { PROVINCES_DATA } from '../data/platformData';
import imgRios from '../assets/real-rio-tigre-loreto.jpg';
import imgBelen from '../assets/real-belen-palafitos.jpg';
import imgPosta from '../assets/real/real-nauta-loreto.jpg';
import imgEscuela from '../assets/real/real-colegio-awajun.jpg';
import imgLancha from '../assets/real/real-yurimaguas-lancha.jpg';
import imgMaranon from '../assets/real/real-maranon-river.jpg';
import { 
  IconMapPin, 
  IconDroplets, 
  IconHeartPulse, 
  IconAlertCircle, 
  IconFilter, 
  IconScale, 
  IconUsers,
  IconCheckCircle2 
} from './Icons';

const MAP_NODE_COORDS = {
  putumayo: { x: 245, y: 52, short: 'Putumayo' },
  condorcanqui: { x: 64, y: 125, short: 'Condorcanqui' },
  datem: { x: 132, y: 148, short: 'Datem' },
  maynas: { x: 282, y: 152, short: 'Maynas (Iquitos)' },
  'mariscal-ramon-castilla': { x: 382, y: 148, short: 'M. R. Castilla' },
  'alto-amazonas': { x: 130, y: 238, short: 'Alto Amazonas' },
  'loreto-nauta': { x: 222, y: 208, short: 'Loreto (Nauta)' },
  requena: { x: 278, y: 268, short: 'Requena' },
  'ucayali-contamana': { x: 220, y: 340, short: 'Ucayali (Contamana)' },
};

const PROVINCE_PHOTOS = {
  maynas: imgBelen,
  condorcanqui: imgEscuela,
  datem: imgMaranon,
  'alto-amazonas': imgLancha,
  'loreto-nauta': imgPosta,
};

export default function InequalityMap() {
  const [selectedMetric, setSelectedMetric] = useState('pobrezaMultidimensional');
  const [selectedProvince, setSelectedProvince] = useState(PROVINCES_DATA[0]);
  const [filterRegion, setFilterRegion] = useState('all');

  const metrics = [
    { 
      id: 'pobrezaMultidimensional', 
      label: 'Pobreza Multidimensional (%)', 
      unit: '%',
      source: 'INEI - Encuesta Nacional de Hogares (ENAHO) / Informe Técnico de Pobreza Multidimensional'
    },
    { 
      id: 'sinAguaPotable', 
      label: 'Sin Agua Potable de Red (%)', 
      unit: '%',
      source: 'SUNASS / Programa Nacional de Saneamiento Rural (PNSR) & Censo Nacional INEI'
    },
    { 
      id: 'anemiaInfantil', 
      label: 'Anemia en Menores de 3 años (%)', 
      unit: '%',
      source: 'INEI - Encuesta Demográfica y de Salud Familiar (ENDES 2023-2024)'
    },
  ];

  const filteredProvinces = PROVINCES_DATA.filter((p) => {
    if (filterRegion === 'all') return true;
    return p.region === filterRegion;
  });

  const activeMetricObj = metrics.find(m => m.id === selectedMetric) || metrics[0];

  return (
    <section id="mapa" className="section-padding">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-kicker">OBSERVATORIO TERRITORIAL DE LORETO</span>
          <h2 className="section-title">Mapa de Desigualdades Amazónicas</h2>
          <p className="section-subtitle">
            Compara la realidad de las 8 provincias de Loreto y la provincia de Condorcanqui (Amazonas). 
            Selecciona un indicador o pulsa sobre una provincia para analizar sus cuencas, pueblos originarios y brechas de supervivencia.
          </p>
        </div>

        {/* Selector de Indicador Organizado y Limpio */}
        <div className="map-toolbar-organized">
          <div className="metric-step-header">
            <span className="step-number-tag">Paso 1</span>
            <span className="toolbar-label">Elige qué indicador deseas comparar:</span>
          </div>
          <div className="metric-toggle-group-clean">
            {metrics.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`metric-toggle-btn-clean ${selectedMetric === m.id ? 'active' : ''}`}
                onClick={() => setSelectedMetric(m.id)}
              >
                <span className="metric-btn-label">{m.label}</span>
              </button>
            ))}
          </div>

          <div className="region-filter-wrap">
            <label htmlFor="region-filter" className="region-filter-lbl">
              <IconFilter size={16} /> Filtrar zona:
            </label>
            <select 
              id="region-filter"
              value={filterRegion} 
              onChange={(e) => setFilterRegion(e.target.value)}
              className="region-select-clean"
            >
              <option value="all">Todas las Regiones (Loreto + Condorcanqui)</option>
              <option value="Loreto">Solo Provincias de Loreto (8)</option>
              <option value="Amazonas">Solo Condorcanqui (Amazonas)</option>
            </select>
          </div>
        </div>

        {/* ACTIVE METRIC OFFICIAL SOURCE PILL */}
        <div className="map-active-source-banner">
          <span className="source-label-icon">📋</span>
          <span>
            <strong>Fuente oficial ({activeMetricObj.label}):</strong> {activeMetricObj.source}
          </span>
        </div>

        {/* SELECTOR RÁPIDO PARA CELULAR (Organizado e Inmediato) */}
        <div className="mobile-province-quickpicker">
          <div className="quickpicker-header">
            <span className="step-number-tag">Paso 2</span>
            <strong>Selecciona una provincia para ver su diagnóstico:</strong>
          </div>
          <select
            value={selectedProvince.id}
            onChange={(e) => {
              const found = PROVINCES_DATA.find(p => p.id === e.target.value);
              if (found) setSelectedProvince(found);
            }}
            className="mobile-province-select"
          >
            {filteredProvinces.map((prov) => (
              <option key={prov.id} value={prov.id}>
                📍 {prov.name} ({prov.region}) — {prov[selectedMetric]}%
              </option>
            ))}
          </select>
        </div>

        {/* INTERACTIVE SPATIAL RIVER CONSTELLATION MAP (Outreach Space Telemetry) */}
        <div className="loreto-spatial-map-card">
          <div className="spatial-map-header">
            <div>
              <span className="hud-coord-pill">🛰️ RADAR TERRITORIAL • RED FLUVIAL DE LORETO</span>
              <h3>Explora las 8 Provincias de Loreto y Condorcanqui en el Mapa Interactivo</h3>
            </div>
            <div className="spatial-legend">
              <span><i className="dot-critical" /> ≥80% Crítico</span>
              <span><i className="dot-high" /> 65–79% Alto</span>
              <span><i className="dot-mod" /> &lt;65% Moderado</span>
            </div>
          </div>

          <div className="spatial-map-svg-wrap">
            <svg viewBox="0 0 460 390" className="loreto-constellation-svg" role="img" aria-label="Mapa espacial interactivo de cuencas de Loreto">
              <defs>
                <radialGradient id="radarGlow" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="rgba(56, 189, 248, 0.2)" />
                  <stop offset="100%" stopColor="rgba(6, 13, 19, 0)" />
                </radialGradient>
              </defs>

              <circle cx="230" cy="195" r="175" fill="url(#radarGlow)" stroke="rgba(125,211,252,0.14)" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="230" cy="195" r="115" fill="none" stroke="rgba(125,211,252,0.12)" strokeWidth="1" />
              <circle cx="230" cy="195" r="55" fill="none" stroke="rgba(125,211,252,0.1)" strokeWidth="1" />

              {/* Stylized Amazonian Rivers Network */}
              <path d="M 64 125 Q 110 140 132 148 T 222 208 T 282 152 T 382 148" fill="none" stroke="rgba(56,189,248,0.45)" strokeWidth="2.5" />
              <path d="M 220 340 Q 250 300 278 268 T 222 208" fill="none" stroke="rgba(45,212,191,0.4)" strokeWidth="2" />
              <path d="M 130 238 Q 175 225 222 208" fill="none" stroke="rgba(56,189,248,0.35)" strokeWidth="1.8" />
              <path d="M 245 52 Q 268 100 282 152" fill="none" stroke="rgba(56,189,248,0.35)" strokeWidth="1.8" />

              {filteredProvinces.map((prov) => {
                const pos = MAP_NODE_COORDS[prov.id];
                if (!pos) return null;
                const val = prov[selectedMetric];
                const isSelected = selectedProvince?.id === prov.id;
                let nodeColor = '#38bdf8';
                if (val >= 80) nodeColor = '#f87171';
                else if (val >= 65) nodeColor = '#fb923c';
                else if (val >= 50) nodeColor = '#fbbf24';

                return (
                  <g
                    key={prov.id}
                    className={`spatial-node-group ${isSelected ? 'selected' : ''}`}
                    onClick={() => setSelectedProvince(prov)}
                    style={{ cursor: 'pointer' }}
                  >
                    {isSelected && (
                      <circle cx={pos.x} cy={pos.y} r="22" fill="none" stroke={nodeColor} strokeWidth="1.5" opacity="0.7" className="node-pulse-ring" />
                    )}
                    <circle cx={pos.x} cy={pos.y} r={isSelected ? 10 : 7} fill={nodeColor} stroke="#060d13" strokeWidth="2" />
                    <text
                      x={pos.x}
                      y={pos.y - 14}
                      textAnchor="middle"
                      fill={isSelected ? '#ffffff' : '#cbd5e1'}
                      fontSize={isSelected ? '11.5' : '10'}
                      fontWeight={isSelected ? '800' : '600'}
                    >
                      {pos.short} ({val}%)
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Interactive Dashboard Grid */}
        <div className="map-dashboard-grid">
          {/* Provinces Comparative Cards List */}
          <div className="provinces-cards-list">
            <div className="list-heading">
              <span>Provincias Evaluadas ({filteredProvinces.length})</span>
              <span className="sub">Haz clic para ver el diagnóstico territorial</span>
            </div>

            <div className="provinces-scroll-area">
              {filteredProvinces.map((prov) => {
                const isSelected = selectedProvince.id === prov.id;
                const metricValue = prov[selectedMetric];
                
                // Color scale based on percentage (high-contrast Loreto colors)
                let barColor = '#136143';
                if (metricValue >= 80) barColor = '#b91c1c';
                else if (metricValue >= 65) barColor = '#9a3412';
                else if (metricValue >= 50) barColor = '#a16207';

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
                        {activeMetricObj.label}:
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
                    <span className="inspector-region-tag">{selectedProvince.region} • Cuenca Amazónica</span>
                    <h3 className="inspector-title">{selectedProvince.name}</h3>
                  </div>
                  <span className="inspector-status-badge">
                    {selectedProvince.prioridad}
                  </span>
                </div>

                <div className="inspector-visual-strip">
                  <img
                    src={PROVINCE_PHOTOS[selectedProvince.id] || imgRios}
                    alt={`Territorio amazónico de ${selectedProvince.name}`}
                  />
                </div>

                <div className="inspector-kpis">
                  <div className="kpi-box">
                    <span className="kpi-val red">{selectedProvince.pobrezaMultidimensional}%</span>
                    <span className="kpi-lbl">Pobreza Multidimensional</span>
                    <span className="kpi-source-note">Fuente: INEI - ENAHO</span>
                  </div>
                  <div className="kpi-box">
                    <span className="kpi-val blue">{selectedProvince.sinAguaPotable}%</span>
                    <span className="kpi-lbl">Sin Red de Agua</span>
                    <span className="kpi-source-note">Fuente: SUNASS / PNSR</span>
                  </div>
                  <div className="kpi-box">
                    <span className="kpi-val amber">{selectedProvince.anemiaInfantil}%</span>
                    <span className="kpi-lbl">Anemia Infantil</span>
                    <span className="kpi-source-note">Fuente: INEI - ENDES</span>
                  </div>
                  <div className="kpi-box">
                    <span className="kpi-val orange">{selectedProvince.embarazoAdolescente}</span>
                    <span className="kpi-lbl">Embarazo Adolescente</span>
                    <span className="kpi-source-note">Fuente: MINSA / MCLCP</span>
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
                      <small className="vih-source-caption">Fuente: CDC Perú / MINSA - Vigilancia Epidemiológica</small>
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

        {/* METHODOLOGICAL SOURCES FOOTER BANNER FOR THE MAP */}
        <div className="map-methodology-footer">
          <div className="methodology-title">
            <IconScale size={18} />
            <strong>Fuentes institucionales certificadas del Mapa de Desigualdades:</strong>
          </div>
          <div className="methodology-sources-pills">
            <span className="method-pill">
              <strong>Pobreza Multidimensional:</strong> INEI - Encuesta Nacional de Hogares (ENAHO)
            </span>
            <span className="method-pill">
              <strong>Agua Potable y Saneamiento:</strong> SUNASS y Programa Nacional de Saneamiento Rural (PNSR)
            </span>
            <span className="method-pill">
              <strong>Anemia Infantil:</strong> INEI - Encuesta Demográfica y de Salud Familiar (ENDES)
            </span>
            <span className="method-pill">
              <strong>VIH y Salud Sexual:</strong> CDC Perú / DIRESA Loreto y DIRESA Amazonas
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
