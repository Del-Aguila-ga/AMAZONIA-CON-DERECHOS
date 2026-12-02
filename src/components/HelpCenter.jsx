import React, { useState } from 'react';
import { HELP_DIRECTORIES } from '../data/platformData';
import CardCarousel from './CardCarousel';
import { 
  IconPhone, 
  IconMapPin, 
  IconShield, 
  IconHeartPulse, 
  IconCheckCircle2, 
  IconSearch, 
  IconFilter, 
  IconAlertCircle 
} from './Icons';

export default function HelpCenter() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const types = [
    { id: 'all', label: 'Todos los Canales' },
    { id: 'emergencia', label: 'Emergencia y Violencia (24/7)' },
    { id: 'salud', label: 'VIH y Salud Integral' },
    { id: 'legal', label: 'Defensa Legal y DDHH' },
    { id: 'indigena', label: 'Organizaciones Indígenas' }
  ];

  const filteredChannels = HELP_DIRECTORIES.filter((channel) => {
    let matchesType = true;
    if (filterType === 'emergencia') matchesType = channel.type.toLowerCase().includes('emergencia');
    else if (filterType === 'salud') matchesType = channel.type.toLowerCase().includes('salud');
    else if (filterType === 'legal') matchesType = channel.type.toLowerCase().includes('legal') || channel.type.toLowerCase().includes('defensa');
    else if (filterType === 'indigena') matchesType = channel.type.toLowerCase().includes('indígena') || channel.type.toLowerCase().includes('comunitario');

    const matchesSearch = 
      channel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      channel.scope.toLowerCase().includes(searchTerm.toLowerCase()) ||
      channel.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      channel.languages.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesType && matchesSearch;
  });

  return (
    <section id="ayuda" className="section-padding">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-kicker kicker-urgent">ORIENTACIÓN Y RESPUESTA URGENTE</span>
          <h2 className="section-title">Dónde Puedo Recibir Ayuda</h2>
          <p className="section-subtitle">
            Si estás viviendo una situación de violencia sexual, acoso escolar, necesitas atención médica de emergencia 
            por VIH o requieres asesoría legal gratuita en Loreto o Condorcanqui, <strong>estos son los canales oficiales y de base comunitaria</strong>.
          </p>
        </div>

        {/* Quick Emergency Highlights Carousel */}
        <CardCarousel itemCount={3} ariaLabel="Líneas urgentes 24/7" compact>
          <div className="hotline-card hotline-100">
            <div className="hotline-icon">
              <IconPhone size={28} />
            </div>
            <div className="hotline-details">
              <span className="hotline-tag">VIOLENCIA DE GÉNERO / ABUSO</span>
              <h3>Línea 100</h3>
              <p>Gratuita desde cualquier celular o teléfono fijo. Las 24 horas del día, los 7 días de la semana.</p>
            </div>
            <a href="tel:100" className="hotline-call-btn">
              Llamar al 100
            </a>
          </div>

          <div className="hotline-card hotline-113">
            <div className="hotline-icon">
              <IconHeartPulse size={28} />
            </div>
            <div className="hotline-details">
              <span className="hotline-tag">CONSULTAS DE VIH Y SALUD</span>
              <h3>Línea 113 (Opción 4)</h3>
              <p>Información confidencial sobre profilaxis de emergencia (PEP), pruebas gratuitas y centros de TARV.</p>
            </div>
            <a href="tel:113" className="hotline-call-btn">
              Llamar al 113
            </a>
          </div>

          <div className="hotline-card hotline-defensoria">
            <div className="hotline-icon">
              <IconShield size={28} />
            </div>
            <div className="hotline-details">
              <span className="hotline-tag">QUEJAS Y DERECHOS HUMANOS</span>
              <h3>Defensoría: 0800-15170</h3>
              <p>Para denunciar falta de atención en postas de salud, negligencia en la UGEL o desprotección policial.</p>
            </div>
            <a href="tel:080015170" className="hotline-call-btn">
              Llamar 0800
            </a>
          </div>
        </CardCarousel>

        {/* Search & Filter Toolbar */}
        <div className="help-search-bar">
          <div className="search-field-wrap">
            <IconSearch size={18} className="search-ico" />
            <input 
              type="text" 
              placeholder="Buscar por ciudad, institución, idioma o servicio..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="help-search-input"
            />
          </div>

          <div className="filter-chips-wrap">
            {types.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`help-chip ${filterType === t.id ? 'active' : ''}`}
                onClick={() => setFilterType(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Channels Carousel */}
        {filteredChannels.length === 0 ? (
          <div className="no-help-results">
            <IconAlertCircle size={32} />
            <p>No se encontraron instituciones con los términos seleccionados.</p>
          </div>
        ) : (
          <CardCarousel key={filterType + searchTerm} itemCount={filteredChannels.length} ariaLabel="Directorio de canales de ayuda">
            {filteredChannels.map((item) => (
              <div key={item.id} className="help-channel-card">
                <div className="channel-card-top" style={{ borderTopColor: item.color }}>
                  <div className="channel-type-badge" style={{ backgroundColor: `${item.color}15`, color: item.color }}>
                    {item.type}
                  </div>
                  <h3 className="channel-name">{item.name}</h3>
                  <div className="channel-entity">{item.entity}</div>
                </div>

                <div className="channel-card-middle">
                  <div className="channel-meta-item">
                    <IconMapPin size={16} className="meta-icon" />
                    <span><strong>Ámbito:</strong> {item.scope}</span>
                  </div>

                  <p className="channel-desc">{item.description}</p>

                  <div className="channel-languages">
                    <strong>Lenguas de atención:</strong> {item.languages}
                  </div>

                  <div className="channel-actions-list">
                    <strong>¿Qué pueden hacer por ti?:</strong>
                    <ul>
                      {item.actions.map((act, i) => (
                        <li key={i}>
                          <IconCheckCircle2 size={14} className="text-green" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="channel-card-bottom">
                  <div className="channel-phone-display">
                    <IconPhone size={18} />
                    <strong>{item.phone}</strong>
                  </div>
                  {item.localPhone && (
                    <div className="channel-local-phone">
                      <small>{item.localPhone}</small>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </CardCarousel>
        )}

        {/* Important Legal notice */}
        <div className="help-confidentiality-notice">
          <IconShield size={20} />
          <span>
            <strong>Tu seguridad y privacidad son lo primero:</strong> La atención en los Centros Emergencia Mujer (CEM), 
            la Línea 100 y las postas de salud está sujeta al deber de confidencialidad y secreto profesional. Tienes derecho a ser tratada con respeto y sin discriminación.
          </span>
        </div>
      </div>
    </section>
  );
}
