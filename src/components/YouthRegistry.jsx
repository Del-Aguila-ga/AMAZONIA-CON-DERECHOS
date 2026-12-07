import React, { useState, useRef } from 'react';
import {
  useCms,
  SENSITIZATION_LINE_GROUPS,
  ALL_SENSITIZATION_LINES,
  LEGAL_DOCUMENT_TYPES,
} from '../context/CmsContext';
import CardCarousel from './CardCarousel';
import imgJuventud from '../assets/real-awajun-wampis.jpg';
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
  const {
    organizations,
    registerOrganizationWithCoordinator,
  } = useCms();

  const [activeTab, setActiveTab] = useState('directorio'); // 'directorio' | 'registro' | 'carnet'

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
    province: 'Maynas (Iquitos)',
    focusArea: ALL_SENSITIZATION_LINES[0],
    customFocusArea: '',
    extraLines: [],
    membersCount: 15,
    accessCode: 'loreto2026',
    legalDocType: LEGAL_DOCUMENT_TYPES[0],
    legalDocNumber: '',
    legalDocFileName: '',
    legalDocFileData: '',
    description: '',
  });
  const [legalFileError, setLegalFileError] = useState('');
  const legalFileInputRef = useRef(null);

  const [lastRegistered, setLastRegistered] = useState(organizations[2] || organizations[0]);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLegalFileChange = (e) => {
    setLegalFileError('');
    const file = e.target.files?.[0];
    if (!file) {
      setFormData((prev) => ({ ...prev, legalDocFileName: '', legalDocFileData: '' }));
      return;
    }
    const maxBytes = 2 * 1024 * 1024; // 2 MB
    if (file.size > maxBytes) {
      setLegalFileError('El archivo supera los 2 MB. Sube un PDF o imagen más liviana.');
      e.target.value = '';
      setFormData((prev) => ({ ...prev, legalDocFileName: '', legalDocFileData: '' }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({
        ...prev,
        legalDocFileName: file.name,
        legalDocFileData: typeof reader.result === 'string' ? reader.result : '',
      }));
    };
    reader.onerror = () => {
      setLegalFileError('No se pudo leer el archivo. Intenta nuevamente.');
    };
    reader.readAsDataURL(file);
  };

  const toggleExtraLine = (line) => {
    setFormData((prev) => {
      const exists = prev.extraLines.includes(line);
      return {
        ...prev,
        extraLines: exists
          ? prev.extraLines.filter((item) => item !== line)
          : prev.extraLines.length < 4
          ? [...prev.extraLines, line]
          : prev.extraLines,
      };
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.leader.trim()) return;
    if (!formData.legalDocNumber.trim() || !formData.legalDocFileName) {
      setLegalFileError('Debes indicar el número y adjuntar el documento legal que respalda a tu organización o voluntariado.');
      return;
    }

    const resolvedFocusArea =
      formData.focusArea === '__otra__'
        ? formData.customFocusArea.trim() || 'Sensibilización Comunitaria Multidimensional'
        : formData.focusArea;

    const { org } = registerOrganizationWithCoordinator(
      {
        ...formData,
        focusArea: resolvedFocusArea,
        description:
          formData.extraLines.length > 0
            ? `${formData.description.trim()} | Líneas complementarias: ${formData.extraLines.join(', ')}.`
            : formData.description,
      },
      formData.accessCode || 'loreto2026'
    );

    setLastRegistered(org);
    setShowSuccessToast(true);
    setActiveTab('carnet'); // Switch to credential view to show the result

    // Reset form
    setFormData({
      type: 'Organización Juvenil',
      name: '',
      leader: '',
      email: '',
      phone: '',
      province: 'Maynas (Iquitos)',
      focusArea: ALL_SENSITIZATION_LINES[0],
      customFocusArea: '',
      extraLines: [],
      membersCount: 15,
      accessCode: 'loreto2026',
      legalDocType: LEGAL_DOCUMENT_TYPES[0],
      legalDocNumber: '',
      legalDocFileName: '',
      legalDocFileData: '',
      description: '',
    });
    setLegalFileError('');
    if (legalFileInputRef.current) {
      legalFileInputRef.current.value = '';
    }

    setTimeout(() => setShowSuccessToast(false), 6000);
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
      org.focusArea.toLowerCase().includes(selectedFocusFilter.toLowerCase()) ||
      org.description.toLowerCase().includes(selectedFocusFilter.toLowerCase()) ||
      (org.badges || []).some((b) =>
        b.toLowerCase().includes(selectedFocusFilter.toLowerCase())
      );

    return matchesSearch && matchesProvince && matchesFocus;
  });

  return (
    <section id="voluntariado" className="section-padding youth-registry-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-kicker kicker-green">RED LORETANA DE ACCIÓN CIUDADANA</span>
          <h2 className="section-title">
            Registro de Organizaciones Juveniles y Voluntariados de Loreto
          </h2>
          <p className="section-subtitle">
            La transformación de la Región Loreto nace de sus juventudes organizadas. Esta plataforma conecta a colectivos, voluntariados 
            estudiantiles y promotores comunitarios dedicados a <strong>sensibilizar y dar a conocer los derechos humanos</strong> en 
            Iquitos, Nauta, Yurimaguas, San Lorenzo, Requena, Contamana, el Putumayo y cuencas amazónicas.
          </p>
        </div>

        {/* Youth Documentary Showcase Banner */}
        <div className="youth-visual-banner">
          <img
            src={imgJuventud}
            alt="Jóvenes líderes de Loreto revisando mapas comunitarios en una maloca amazónica"
            loading="lazy"
          />
          <div className="youth-visual-caption">
            <span className="hud-coord-pill">🌿 RED LORETANA ACTIVA • 8 PROVINCIAS</span>
            <strong>Juventudes de Iquitos, Datem, Alto Amazonas, Nauta, Requena, Contamana y Putumayo en acción</strong>
          </div>
        </div>

        {/* Success toast */}
        {showSuccessToast && (
          <div className="registry-success-toast">
            <IconCheckCircle2 size={24} className="text-green" />
            <div>
              <strong>¡Inscripción de organización y coordinador enviada!</strong>
              <p>
                Tu colectivo quedó registrado en revisión. Cuando la <strong>Administradora apruebe tu cuenta de coordinador</strong>, podrás iniciar sesión desde el botón <strong>CMS / Intranet</strong> en el pie de página (Footer).
              </p>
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
            <IconBuilding size={18} /> Directorio Loretano Activo ({organizations.length})
          </button>
          <button
            type="button"
            className={`reg-tab-btn highlight ${activeTab === 'registro' ? 'active' : ''}`}
            onClick={() => setActiveTab('registro')}
          >
            <IconSparkles size={18} /> Inscribir Organización y Coordinador
          </button>
          <button
            type="button"
            className={`reg-tab-btn ${activeTab === 'carnet' ? 'active' : ''}`}
            onClick={() => setActiveTab('carnet')}
          >
            <IconAward size={18} /> Credencial Digital Loretana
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
                  placeholder="Buscar por nombre, líder, provincia de Loreto o tema..."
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
                    <option value="all">Todas las Provincias de Loreto</option>
                    <option value="Maynas">Maynas (Iquitos / Belén)</option>
                    <option value="Datem del Marañón">Datem del Marañón (San Lorenzo)</option>
                    <option value="Alto Amazonas">Alto Amazonas (Yurimaguas)</option>
                    <option value="Loreto">Loreto (Nauta)</option>
                    <option value="Castilla">Mariscal Ramón Castilla (Caballococha)</option>
                    <option value="Requena">Requena</option>
                    <option value="Ucayali">Ucayali (Contamana)</option>
                    <option value="Putumayo">Putumayo</option>
                    <option value="Condorcanqui">Frontera Condorcanqui</option>
                  </select>
                </div>

                <div className="select-wrap">
                  <IconFilter size={16} />
                  <select
                    value={selectedFocusFilter}
                    onChange={(e) => setSelectedFocusFilter(e.target.value)}
                  >
                    <option value="all">Todas las Líneas de Acción</option>
                    <option value="Salud Integral">Salud Integral y Salud Mental</option>
                    <option value="Educación Sexual">Educación Sexual Integral (ESI)</option>
                    <option value="VIH">Salud Intercultural y VIH / ITS</option>
                    <option value="Alimentaria">Seguridad Alimentaria y Nutrición</option>
                    <option value="Derechos Humanos">Derechos Humanos y Violencia</option>
                    <option value="Escolar">Protección Infantil y Escolar</option>
                    <option value="Legal">Asesoría Legal y Justicia</option>
                    <option value="Pobreza Multidimensional">Pobreza Multidimensional</option>
                    <option value="Educación Intercultural">Educación Intercultural</option>
                    <option value="Agua">Agua Segura y Servicios Básicos</option>
                    <option value="Ambiental">Derechos Ambientales y Territorio</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Organizations Carousel */}
            {filteredOrgs.length === 0 ? (
              <div className="no-orgs-found">
                <IconUsers size={40} />
                <h3>No se encontraron iniciativas con estos filtros</h3>
                <p>¿Perteneces a un colectivo en esta zona de Loreto? Sé el primero en registrarlo.</p>
                <button 
                  type="button" 
                  className="btn btn-primary"
                  onClick={() => setActiveTab('registro')}
                >
                  Inscribir Colectivo Ahora
                </button>
              </div>
            ) : (
              <CardCarousel key={searchTerm + selectedProvinceFilter + selectedFocusFilter} itemCount={filteredOrgs.length} ariaLabel="Directorio de organizaciones juveniles">
                {filteredOrgs.map((org) => (
                  <div key={org.id} className="org-card">
                    <div className="org-card-top">
                      <div className="org-type-badge">
                        {org.type}
                      </div>
                      <span className={`org-verified-tag ${org.verified ? '' : 'is-pending'}`}>
                        <IconCheckCircle2 size={14} /> {org.verified ? 'Verificado' : 'Pendiente Admin'}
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
                ))}
              </CardCarousel>
            )}
          </div>
        )}

        {/* VIEW 2: REGISTRATION FORM */}
        {activeTab === 'registro' && (
          <div className="registry-form-view">
            <div className="form-card-wrapper">
              <div className="form-header-box">
                <span className="badge-tag">CONVOCATORIA LORETO 2026</span>
                <h3>Formulario de Inscripción: Defensores y Defensoras de Loreto</h3>
                <p>
                  Inscribe a tu colectivo juvenil, voluntariado universitario loretano, brigada comunitaria o postúlate como voluntario/a individual. 
                  Tu labor ayudará a llevar información vital de derechos humanos y prevención a las comunidades ribereñas e indígenas de Loreto.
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
                      <option value="Organización Juvenil Loretana">Organización Juvenil / Colectivo Loretano</option>
                      <option value="Voluntariado Universitario Loreto">Voluntariado Universitario / Estudiantil</option>
                      <option value="Brigada Indígena Comunitaria">Brigada Indígena Comunitaria</option>
                      <option value="Comité Comunal / Parroquial de Defensa">Comité Comunal / Red de Defensa DDHH</option>
                    </select>
                  </div>

                  {/* Nombre del Colectivo */}
                  <div className="form-group">
                    <label>Nombre de la Organización o Voluntario/a *</label>
                    <input 
                      type="text"
                      name="name"
                      placeholder="Ej. Jóvenes por los Derechos de Belén e Iquitos"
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
                    <label>Provincia de Incidencia (Loreto) *</label>
                    <select 
                      name="province" 
                      value={formData.province} 
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    >
                      <option value="Maynas (Iquitos / Belén / Punchana)">Maynas (Iquitos)</option>
                      <option value="Datem del Marañón (San Lorenzo)">Datem del Marañón (San Lorenzo)</option>
                      <option value="Alto Amazonas (Yurimaguas)">Alto Amazonas (Yurimaguas)</option>
                      <option value="Loreto (Nauta)">Loreto (Nauta)</option>
                      <option value="Mariscal Ramón Castilla (Caballococha)">Mariscal Ramón Castilla</option>
                      <option value="Requena">Requena</option>
                      <option value="Ucayali (Contamana)">Ucayali (Contamana)</option>
                      <option value="Putumayo (San Antonio del Estrecho)">Putumayo</option>
                      <option value="Condorcanqui (Frontera Amazonas-Loreto)">Condorcanqui (Frontera)</option>
                    </select>
                  </div>

                  {/* Línea Principal de Sensibilización */}
                  <div className="form-group">
                    <label>Línea Principal de Sensibilización *</label>
                    <select 
                      name="focusArea" 
                      value={formData.focusArea} 
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    >
                      {SENSITIZATION_LINE_GROUPS.map((grp) => (
                        <optgroup key={grp.group} label={grp.group}>
                          {grp.items.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                      <option value="__otra__">Otra línea de sensibilización (especificar)...</option>
                    </select>
                  </div>

                  {formData.focusArea === '__otra__' && (
                    <div className="form-group full-width">
                      <label>Especifica tu línea de sensibilización *</label>
                      <input
                        type="text"
                        name="customFocusArea"
                        placeholder="Ej. Prevención del trabajo infantil o apoyo a adultos mayores en zonas ribereñas"
                        value={formData.customFocusArea}
                        onChange={handleInputChange}
                        className="form-control"
                        required
                      />
                    </div>
                  )}

                  {/* Líneas Secundarias (Opcional) */}
                  <div className="form-group full-width">
                    <label>Otras problemáticas que también atienden (opcional, hasta 4):</label>
                    <div className="extra-lines-pills">
                      {[
                        'Salud Integral y Salud Mental',
                        'Educación Sexual Integral (ESI)',
                        'Salud Intercultural y VIH / ITS',
                        'Seguridad Alimentaria y Nutrición',
                        'Derechos Humanos y Violencia',
                        'Protección Infantil y Escolar',
                        'Asesoría Legal y Justicia',
                        'Pobreza Multidimensional',
                        'Educación Intercultural',
                        'Agua Segura y Servicios Básicos',
                        'Derechos Ambientales',
                      ].map((tag) => {
                        const isSelected = formData.extraLines.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            className={`extra-line-chip ${isSelected ? 'active' : ''}`}
                            onClick={() => toggleExtraLine(tag)}
                          >
                            {isSelected ? '✓ ' : '+ '}
                            {tag}
                          </button>
                        );
                      })}
                    </div>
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

                  {/* Clave de Coordinador para CMS */}
                  <div className="form-group">
                    <label>Clave de Coordinador para publicar actividades (CMS)</label>
                    <input
                      type="text"
                      name="accessCode"
                      placeholder="Ej. loreto2026"
                      value={formData.accessCode}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>
                </div>

                {/* Documento Legal de Acreditación */}
                <div className="legal-doc-fieldset">
                  <div className="legal-doc-fieldset-head">
                    <IconShield size={18} />
                    <div>
                      <strong>Acreditación Legal de Organización o Voluntariado Confiable *</strong>
                      <p>
                        Para proteger a la ciudadanía y a la niñez, la Administradora verificará este documento antes de aprobar tu cuenta de coordinador.
                      </p>
                    </div>
                  </div>

                  <div className="form-grid-two">
                    <div className="form-group">
                      <label>Tipo de Documento Legal *</label>
                      <select
                        name="legalDocType"
                        value={formData.legalDocType}
                        onChange={handleInputChange}
                        className="form-control"
                        required
                      >
                        {LEGAL_DOCUMENT_TYPES.map((docType) => (
                          <option key={docType} value={docType}>
                            {docType}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label>N° de Partida, Resolución, RUC o Registro *</label>
                      <input
                        type="text"
                        name="legalDocNumber"
                        placeholder="Ej. Partida N° 11048291 / RUC 20601234567 / Res. N° 045-2026"
                        value={formData.legalDocNumber}
                        onChange={handleInputChange}
                        className="form-control"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group full-width">
                    <label>Adjuntar Documento Legal (PDF, JPG o PNG — máx. 2 MB) *</label>
                    <input
                      ref={legalFileInputRef}
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,.webp"
                      onChange={handleLegalFileChange}
                      className="form-control legal-file-input"
                      required
                    />
                    {formData.legalDocFileName && (
                      <div className="legal-file-chip">
                        📄 Archivo cargado: <strong>{formData.legalDocFileName}</strong>
                      </div>
                    )}
                    {legalFileError && (
                      <p className="legal-file-error">{legalFileError}</p>
                    )}
                  </div>
                </div>

                {/* Descripción de actividades */}
                <div className="form-group full-width">
                  <label>¿Qué actividades de sensibilización o ayuda realizan o planean realizar en Loreto? *</label>
                  <textarea 
                    name="description"
                    rows="4"
                    placeholder="Describe tus talleres, charlas, visitas a colegios de cuencas de Loreto o apoyo comunitario a niñas, mujeres y familias..."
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
                      Nos comprometemos a actuar con respeto a la dignidad humana, pertinencia intercultural y salvaguarda estricta de la niñez loretana.
                    </label>
                  </div>

                  <button type="submit" className="btn btn-primary btn-large">
                    <IconSparkles size={20} /> Registrar y Generar Credencial Digital de Loreto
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
                <span className="badge-kicker">HERRAMIENTA DIGITAL LORETO</span>
                <h3>Tu Credencial Oficial de Defensor/a Juvenil Loretano</h3>
                <p>
                  Esta credencial simboliza tu compromiso ético y ciudadano con la defensa de los derechos 
                  de la niñez y las mujeres en la <strong>Región Loreto</strong>. Puedes compartirla en tus redes y presentarla 
                  en tus actividades de sensibilización comunitaria en postas, colegios y cuencas.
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
                    Ver Directorio Loretano Completo
                  </button>
                </div>
              </div>

              {/* The Physical Card Rendering */}
              <div className="id-card-element">
                <div className="id-card-header">
                  <div className="id-header-top">
                    <span className="id-flag">🇵🇪 RED AMAZONÍA LORETANA CON DERECHOS</span>
                    <span className="id-serial">N° DEF-LOR-{lastRegistered.id.slice(-6).toUpperCase()}</span>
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
                      <span className="lbl">ÁMBITO TERRITORIAL (LORETO):</span>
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
                    "Por una Amazonía Loretana con justicia, salud intercultural y sin violencia hacia las niñas y mujeres."
                  </div>
                  <div className="id-seal">
                    <IconShield size={24} />
                    <span>ACREDITACIÓN LORETO</span>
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
