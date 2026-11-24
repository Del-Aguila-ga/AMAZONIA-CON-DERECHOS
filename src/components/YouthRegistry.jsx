import React, { useState, useEffect } from 'react';
import { INITIAL_YOUTH_ORGS } from '../data/platformData';
import { 
  IconUsers, 
  IconAward, 
  IconCheckCircle2, 
  IconMapPin, 
  IconPhone, 
  IconSearch, 
  IconFilter, 
  IconSparkles, 
  IconShield, 
  IconBuilding, 
  IconShare2 
} from './Icons';

export default function YouthRegistry() {
  const [activeTab, setActiveTab] = useState('directorio'); // 'directorio' | 'registro' | 'carnet'
  
  // Load from localStorage or fallback to INITIAL_YOUTH_ORGS
  const [organizations, setOrganizations] = useState(() => {
    try {
      const saved = localStorage.getItem('amazonia_youth_orgs');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_YOUTH_ORGS;
  });

  // Filter & Search states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProvinceFilter, setSelectedProvinceFilter] = useState('all');
  const [selectedFocusFilter, setSelectedFocusFilter] = useState('all');

  // Form State
  const [formData, setFormData] = useState({
    type: 'Organización Juvenil',
    name: '',
    leader: '',
    email: '',
    phone: '',
    province: 'Condorcanqui (Santa María de Nieva)',
    focusArea: 'Sensibilización en Derechos Humanos y Ley 30364',
    membersCount: 15,
    description: '',
  });

  const [lastRegistered, setLastRegistered] = useState(INITIAL_YOUTH_ORGS[0]);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Sync with localStorage
  useEffect(() => {
    try {
      localStorage.setItem('amazonia_youth_orgs', JSON.stringify(organizations));
    } catch (e) {
      console.error(e);
    }
  }, [organizations]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.leader.trim()) return;

    const newOrg = {
      id: `org-${Date.now()}`,
      name: formData.name,
      type: formData.type,
      leader: formData.leader,
      email: formData.email,
      phone: formData.phone || '+51 900 000 000',
      province: formData.province,
      focusArea: formData.focusArea,
      membersCount: parseInt(formData.membersCount, 10) || 1,
      description: formData.description || 'Comprometidos con la sensibilización y defensa de los derechos de la persona en comunidades amazónicas.',
      verified: true,
      badges: ['Defensoría Juvenil', 'Sensibilización DDHH', 'Amazonía Unida']
    };

    setOrganizations([newOrg, ...organizations]);
    setLastRegistered(newOrg);
    setShowSuccessToast(true);
    setActiveTab('carnet'); // Switch to credential view to show the result

    // Reset form
    setFormData({
      type: 'Organización Juvenil',
      name: '',
      leader: '',
      email: '',
      phone: '',
      province: 'Condorcanqui (Santa María de Nieva)',
      focusArea: 'Sensibilización en Derechos Humanos y Ley 30364',
      membersCount: 15,
      description: '',
    });

    setTimeout(() => setShowSuccessToast(false), 5000);
  };

  // Filtered orgs
  const filteredOrgs = organizations.filter(org => {
    const matchesSearch = 
      org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.leader.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.province.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.focusArea.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesProvince = 
      selectedProvinceFilter === 'all' || 
      org.province.toLowerCase().includes(selectedProvinceFilter.toLowerCase());

    const matchesFocus = 
      selectedFocusFilter === 'all' || 
      org.focusArea.toLowerCase().includes(selectedFocusFilter.toLowerCase());

    return matchesSearch && matchesProvince && matchesFocus;
  });

  return (
    <section id="voluntariado" className="section-padding youth-registry-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-kicker kicker-green">RED DE ACCIÓN CIUDADANA</span>
          <h2 className="section-title">
            Registro de Organizaciones Juveniles y Voluntariados
          </h2>
          <p className="section-subtitle">
            La transformación nace de las juventudes organizadas. Esta plataforma conecta a colectivos, voluntariados 
            estudiantiles y promotores comunitarios dedicados a <strong>sensibilizar y dar a conocer los derechos humanos</strong> en 
            Loreto, Amazonas y cada rincón de nuestra Amazonía.
          </p>
        </div>

        {/* Success toast */}
        {showSuccessToast && (
          <div className="registry-success-toast">
            <IconCheckCircle2 size={24} className="text-green" />
            <div>
              <strong>¡Registro completado con éxito!</strong>
              <p>Tu colectivo ha sido incorporado al Directorio Activo y se ha generado tu Credencial Digital de Defensor/a.</p>
            </div>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="registry-nav-tabs">
          <button
            type="button"
            className={`reg-tab-btn ${activeTab === 'directorio' ? 'active' : ''}`}
            onClick={() => setActiveTab('directorio')}
          >
            <IconBuilding size={18} /> Directorio Activo ({organizations.length})
          </button>
          <button
            type="button"
            className={`reg-tab-btn highlight ${activeTab === 'registro' ? 'active' : ''}`}
            onClick={() => setActiveTab('registro')}
          >
            <IconSparkles size={18} /> Registrar mi Organización / Voluntariado
          </button>
          <button
            type="button"
            className={`reg-tab-btn ${activeTab === 'carnet' ? 'active' : ''}`}
            onClick={() => setActiveTab('carnet')}
          >
            <IconAward size={18} /> Credencial Digital de Defensor/a
          </button>
        </div>

        {/* VIEW 1: DIRECTORY */}
        {activeTab === 'directorio' && (
          <div className="registry-directory-view">
            {/* Filters Bar */}
            <div className="registry-filters-bar">
              <div className="search-box">
                <IconSearch size={18} className="search-icon" />
                <input 
                  type="text"
                  placeholder="Buscar por nombre, líder, provincia o tema..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>

              <div className="dropdowns-row">
                <div className="select-wrap">
                  <IconMapPin size={16} />
                  <select 
                    value={selectedProvinceFilter}
                    onChange={(e) => setSelectedProvinceFilter(e.target.value)}
                  >
                    <option value="all">Todas las Provincias</option>
                    <option value="Condorcanqui">Condorcanqui (Amazonas)</option>
                    <option value="Maynas">Maynas (Iquitos)</option>
                    <option value="Datem del Marañón">Datem del Marañón</option>
                    <option value="Alto Amazonas">Alto Amazonas (Yurimaguas)</option>
                    <option value="Loreto">Loreto (Nauta)</option>
                    <option value="Castilla">Mariscal Ramón Castilla</option>
                  </select>
                </div>

                <div className="select-wrap">
                  <IconFilter size={16} />
                  <select
                    value={selectedFocusFilter}
                    onChange={(e) => setSelectedFocusFilter(e.target.value)}
                  >
                    <option value="all">Todas las Líneas de Acción</option>
                    <option value="Sensibilización">Sensibilización en Derechos Humanos</option>
                    <option value="Salud">Salud y Prevención de VIH</option>
                    <option value="Escolar">Protección Escolar y Albergues</option>
                    <option value="Agua">Agua Limpia y Ambiente</option>
                    <option value="Legal">Asesoría Legal e Incidencia</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Organizations Grid */}
            <div className="orgs-cards-grid">
              {filteredOrgs.length === 0 ? (
                <div className="no-orgs-found">
                  <IconUsers size={40} />
                  <h3>No se encontraron iniciativas con estos filtros</h3>
                  <p>¿Perteneces a un colectivo en esta zona? Sé el primero en registrarlo.</p>
                  <button 
                    type="button" 
                    className="btn btn-primary"
                    onClick={() => setActiveTab('registro')}
                  >
                    Inscribir Colectivo Ahora
                  </button>
                </div>
              ) : (
                filteredOrgs.map((org) => (
                  <div key={org.id} className="org-card">
                    <div className="org-card-top">
                      <div className="org-type-badge">
                        {org.type}
                      </div>
                      <span className="org-verified-tag">
                        <IconCheckCircle2 size={14} /> Verificado
                      </span>
                    </div>

                    <h3 className="org-title">{org.name}</h3>

                    <div className="org-location-row">
                      <IconMapPin size={16} className="loc-icon" />
                      <span>{org.province}</span>
                    </div>

                    <div className="org-focus-badge">
                      🎯 {org.focusArea}
                    </div>

                    <p className="org-desc-text">{org.description}</p>

                    <div className="org-badges-wrap">
                      {org.badges && org.badges.map((b, i) => (
                        <span key={i} className="mini-badge">#{b}</span>
                      ))}
                    </div>

                    <div className="org-card-bottom">
                      <div className="org-leader-info">
                        <strong>Líder / Vocero:</strong>
                        <span>{org.leader}</span>
                      </div>
                      <div className="org-members-count">
                        <IconUsers size={16} />
                        <span>{org.membersCount} activistas</span>
                      </div>
                    </div>

                    <div className="org-contact-bar">
                      <a href={`mailto:${org.email}`} className="btn-contact email" title="Enviar correo">
                        ✉️ Contactar
                      </a>
                      <a href={`tel:${org.phone}`} className="btn-contact phone" title="Llamar o WhatsApp">
                        <IconPhone size={14} /> {org.phone}
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* VIEW 2: REGISTRATION FORM */}
        {activeTab === 'registro' && (
          <div className="registry-form-view">
            <div className="form-card-wrapper">
              <div className="form-header-box">
                <span className="badge-tag">CONVOCATORIA ABIERTA</span>
                <h3>Formulario de Inscripción: Defensores y Defensoras Amazónicas</h3>
                <p>
                  Inscribe a tu colectivo juvenil, voluntariado universitario, brigada comunitaria o postúlate como voluntario/a individual. 
                  Tu labor ayudará a llevar información vital de derechos humanos y prevención a las comunidades.
                </p>
              </div>

              <form onSubmit={handleFormSubmit} className="youth-reg-form">
                <div className="form-grid-two">
                  {/* Tipo de Registro */}
                  <div className="form-group">
                    <label>Tipo de Participación *</label>
                    <select 
                      name="type" 
                      value={formData.type} 
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    >
                      <option value="Organización Juvenil">Organización Juvenil / Colectivo</option>
                      <option value="Voluntariado Estudiantil">Voluntariado Universitario / Escolar</option>
                      <option value="Brigada Indígena Comunitaria">Brigada Indígena Comunitaria</option>
                      <option value="Voluntario/a Individual">Voluntario/a Individual Activo</option>
                    </select>
                  </div>

                  {/* Nombre del Colectivo */}
                  <div className="form-group">
                    <label>Nombre de la Organización o Voluntario/a *</label>
                    <input 
                      type="text"
                      name="name"
                      placeholder="Ej. Juventudes por los Derechos del Cenepa"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>

                  {/* Persona Responsable */}
                  <div className="form-group">
                    <label>Persona Responsable / Coordinador(a) *</label>
                    <input 
                      type="text"
                      name="leader"
                      placeholder="Nombre y apellidos del representante"
                      value={formData.leader}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>

                  {/* Correo Electrónico */}
                  <div className="form-group">
                    <label>Correo Electrónico de Contacto *</label>
                    <input 
                      type="email"
                      name="email"
                      placeholder="correo@ejemplo.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>

                  {/* Teléfono / WhatsApp */}
                  <div className="form-group">
                    <label>Teléfono / WhatsApp de Enlace *</label>
                    <input 
                      type="tel"
                      name="phone"
                      placeholder="+51 987 654 321"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>

                  {/* Provincia / Localidad */}
                  <div className="form-group">
                    <label>Provincia / Cuenca de Incidencia *</label>
                    <select 
                      name="province" 
                      value={formData.province} 
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    >
                      <option value="Condorcanqui (Santa María de Nieva)">Condorcanqui (Amazonas)</option>
                      <option value="Datem del Marañón (San Lorenzo)">Datem del Marañón (Loreto)</option>
                      <option value="Maynas (Iquitos / Belén)">Maynas (Iquitos)</option>
                      <option value="Alto Amazonas (Yurimaguas)">Alto Amazonas (Yurimaguas)</option>
                      <option value="Loreto (Nauta)">Loreto (Nauta)</option>
                      <option value="Mariscal Ramón Castilla (Caballococha)">Mariscal Ramón Castilla</option>
                      <option value="Requena">Requena</option>
                      <option value="Ucayali (Contamana)">Ucayali (Contamana)</option>
                      <option value="Putumayo (El Estrecho)">Putumayo</option>
                      <option value="Nivel Nacional / Interregional">Nivel Nacional / Virtual</option>
                    </select>
                  </div>

                  {/* Línea de Acción */}
                  <div className="form-group">
                    <label>Línea Principal de Sensibilización *</label>
                    <select 
                      name="focusArea" 
                      value={formData.focusArea} 
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    >
                      <option value="Sensibilización en Derechos Humanos y Ley 30364">
                        Sensibilización en Derechos Humanos y Ley 30364
                      </option>
                      <option value="Educación Sexual Integral (ESI) y Prevención de VIH">
                        Educación Sexual Integral (ESI) y Prevención de VIH
                      </option>
                      <option value="Vigilancia y Protección en Residencias Escolares">
                        Vigilancia y Protección en Residencias Escolares
                      </option>
                      <option value="Talleres de Derechos en Lenguas Originarias (Awajún/Wampís)">
                        Talleres de Derechos en Lenguas Originarias (Awajún/Wampís)
                      </option>
                      <option value="Agua Segura y Salud Comunitaria">
                        Agua Segura y Salud Comunitaria
                      </option>
                      <option value="Asesoría Legal e Incidencia Política">
                        Asesoría Legal e Incidencia Política
                      </option>
                    </select>
                  </div>

                  {/* Número de miembros */}
                  <div className="form-group">
                    <label>Número Estimado de Voluntarios Activos</label>
                    <input 
                      type="number"
                      name="membersCount"
                      min="1"
                      max="1000"
                      value={formData.membersCount}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                </div>

                {/* Descripción de actividades */}
                <div className="form-group full-width">
                  <label>¿Qué actividades de sensibilización o ayuda realizan o planean realizar? *</label>
                  <textarea 
                    name="description"
                    rows="4"
                    placeholder="Describe tus talleres, charlas, visitas a colegios rurales o apoyo comunitario a niñas, mujeres y familias en la Amazonía..."
                    value={formData.description}
                    onChange={handleInputChange}
                    className="form-control"
                    required
                  ></textarea>
                </div>

                <div className="form-footer-action">
                  <div className="terms-checkbox">
                    <input type="checkbox" id="terms" required defaultChecked />
                    <label htmlFor="terms">
                      Nos comprometemos a actuar con respeto a la dignidad humana, pertinencia intercultural y salvaguarda estricta de la niñez.
                    </label>
                  </div>

                  <button type="submit" className="btn btn-primary btn-large">
                    <IconSparkles size={20} /> Registrar y Generar Credencial Digital
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* VIEW 3: DIGITAL BADGE / CREDENTIAL */}
        {activeTab === 'carnet' && (
          <div className="registry-credential-view">
            <div className="credential-container">
              <div className="credential-instructions">
                <span className="badge-kicker">HERRAMIENTA DIGITAL</span>
                <h3>Tu Credencial Oficial de Defensor/a Juvenil Amazónico</h3>
                <p>
                  Esta credencial simboliza tu compromiso ético y ciudadano con la defensa de los derechos 
                  de la niñez y las mujeres en Loreto y Amazonas. Puedes compartirla en tus redes y presentarla 
                  en tus actividades de sensibilización comunitaria.
                </p>
                <div className="credential-actions-btns">
                  <button 
                    type="button" 
                    className="btn btn-outline"
                    onClick={() => window.print()}
                  >
                    🖨️ Imprimir / Guardar en PDF
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-primary"
                    onClick={() => setActiveTab('directorio')}
                  >
                    Ver Directorio Completo
                  </button>
                </div>
              </div>

              {/* The Physical Card Rendering */}
              <div className="id-card-element">
                <div className="id-card-header">
                  <div className="id-header-top">
                    <span className="id-flag">🇵🇪 RED AMAZONÍA CON DERECHOS</span>
                    <span className="id-serial">N° DEF-{lastRegistered.id.slice(-6).toUpperCase()}</span>
                  </div>
                  <h4 className="id-org-title">CREDENCIAL DE VOLUNTARIADO Y SENSIBILIZACIÓN</h4>
                </div>

                <div className="id-card-body">
                  <div className="id-avatar-box">
                    <div className="id-avatar-circle">
                      <IconAward size={48} className="text-gold" />
                    </div>
                    <span className="id-role-tag">{lastRegistered.type}</span>
                  </div>

                  <div className="id-fields-box">
                    <div className="id-field">
                      <span className="lbl">ORGANIZACIÓN / VOLUNTARIO:</span>
                      <strong className="val">{lastRegistered.name}</strong>
                    </div>

                    <div className="id-field">
                      <span className="lbl">COORDINADOR(A) ACREDITADO(A):</span>
                      <span className="val">{lastRegistered.leader}</span>
                    </div>

                    <div className="id-field">
                      <span className="lbl">ÁMBITO TERRITORIAL:</span>
                      <span className="val">{lastRegistered.province}</span>
                    </div>

                    <div className="id-field">
                      <span className="lbl">MISIÓN PRINCIPAL:</span>
                      <span className="val accent">{lastRegistered.focusArea}</span>
                    </div>
                  </div>
                </div>

                <div className="id-card-footer">
                  <div className="id-commitment">
                    "Por una Amazonía con justicia, salud intercultural y sin violencia hacia las niñas Awajún y Wampís."
                  </div>
                  <div className="id-seal">
                    <IconShield size={24} />
                    <span>ACREDITACIÓN CIUDADANA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
