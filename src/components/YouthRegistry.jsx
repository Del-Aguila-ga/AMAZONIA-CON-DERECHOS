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
    legalDocType: LEGAL_DOCUMENT_TYPES[0],
    legalDocFileName: '',
    legalDocFileSizeKb: null,
    legalDocFileData: '',
    legalDocFilterStatus: 'pendiente',
    description: '',
  });
  const [legalFileError, setLegalFileError] = useState('');
  const legalFileInputRef = useRef(null);

  const [submittedEmail, setSubmittedEmail] = useState('');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLegalFileChange = (e) => {
    setLegalFileError('');
    const file = e.target.files?.[0];
    if (!file) {
      setFormData((prev) => ({
        ...prev,
        legalDocFileName: '',
        legalDocFileSizeKb: null,
        legalDocFileData: '',
        legalDocFilterStatus: 'pendiente',
      }));
      return;
    }

    const allowedTypes = [
      'application/pdf',
      'image/jpeg',
      'image/png',
      'image/webp',
    ];
    const allowedExt = /\.(pdf|jpe?g|png|webp)$/i.test(file.name);
    if (!allowedTypes.includes(file.type) && !allowedExt) {
      setLegalFileError('Formato no válido. Solo se aceptan documentos en PDF, JPG, PNG o WEBP.');
      e.target.value = '';
      return;
    }

    const minBytes = 5 * 1024; // 5 KB minimum to avoid empty/corrupted files
    const maxBytes = 2 * 1024 * 1024; // 2 MB
    if (file.size < minBytes) {
      setLegalFileError('El archivo parece estar vacío o incompleto (mínimo 5 KB). Sube el documento legal legible.');
      e.target.value = '';
      return;
    }
    if (file.size > maxBytes) {
      setLegalFileError('El archivo supera los 2 MB. Sube un PDF o imagen más liviana.');
      e.target.value = '';
      setFormData((prev) => ({
        ...prev,
        legalDocFileName: '',
        legalDocFileSizeKb: null,
        legalDocFileData: '',
        legalDocFilterStatus: 'pendiente',
      }));
      return;
    }

    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({
        ...prev,
        legalDocFileName: file.name,
        legalDocFileSizeKb: sizeKb,
        legalDocFileData: typeof reader.result === 'string' ? reader.result : '',
        legalDocFilterStatus: 'pre_verificado',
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
    if (!formData.legalDocFileName || formData.legalDocFilterStatus !== 'pre_verificado') {
      setLegalFileError('Debes adjuntar un documento legal válido (PDF o imagen) que supere el filtro de verificación.');
      return;
    }

    const resolvedFocusArea =
      formData.focusArea === '__otra__'
        ? formData.customFocusArea.trim() || 'Sensibilización Comunitaria Multidimensional'
        : formData.focusArea;

    const registeredEmail = formData.email.trim();
    registerOrganizationWithCoordinator({
      ...formData,
      focusArea: resolvedFocusArea,
      description:
        formData.extraLines.length > 0
          ? `${formData.description.trim()} | Líneas complementarias: ${formData.extraLines.join(', ')}.`
          : formData.description,
    });

    setSubmittedEmail(registeredEmail);
    setShowSuccessToast(true);
    setActiveTab('directorio');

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
      legalDocType: LEGAL_DOCUMENT_TYPES[0],
      legalDocFileName: '',
      legalDocFileSizeKb: null,
      legalDocFileData: '',
      legalDocFilterStatus: 'pendiente',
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
              <strong>¡Inscripción y documento legal enviados a verificación!</strong>
              <p>
                Tu documento legal superó el filtro preliminar. Cuando la <strong>Administradora valide tu documento y apruebe tu cuenta</strong>, recibirás directamente en tu correo electrónico{' '}
                {submittedEmail ? <strong>({submittedEmail})</strong> : ''} tu{' '}
                <strong>Credencial Digital Loretana oficial</strong> y tu <strong>clave única de coordinador</strong>.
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
                  <div className="form-group full-width">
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

                {/* Documento Legal de Acreditación con Filtro */}
                <div className="legal-doc-fieldset">
                  <div className="legal-doc-fieldset-head">
                    <IconShield size={18} />
                    <div>
                      <strong>Acreditación Legal de Organización o Voluntariado Confiable *</strong>
                      <p>
                        Tu documento pasará por un filtro de verificación y validación de la Administradora. Una vez verificado, la plataforma generará y enviará automáticamente tu clave de coordinador al correo electrónico que registraste.
                      </p>
                    </div>
                  </div>

                  <div className="form-group full-width">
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

                  <div className="form-group full-width">
                    <label>Adjuntar Documento Legal (PDF, JPG o PNG — entre 5 KB y 2 MB) *</label>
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
                        ✓ Filtro preliminar superado: <strong>{formData.legalDocFileName}</strong> ({formData.legalDocFileSizeKb} KB)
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
                    <IconSparkles size={20} /> Enviar Inscripción y Documento Legal a Verificación
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* VIEW 3: DIGITAL BADGE / CREDENTIAL (MODELO DE REFERENCIA — SE ENTREGA POR CORREO TRAS VERIFICACIÓN) */}
        {activeTab === 'carnet' && (
          <div className="registry-credential-view">
            <div className="credential-container credential-container-pro">
              {/* Left Column: Delivery Flow & Alliances */}
              <div className="credential-instructions">
                <span className="badge-kicker">ENTREGA EXCLUSIVA POR CORREO TRAS VERIFICACIÓN</span>
                <h3>Credencial Digital Loretana de Coordinación y Voluntariado</h3>
                <p>
                  Para proteger la autenticidad y seguridad de la red en la <strong>Región Loreto</strong>, la credencial oficial <strong>no se genera públicamente sin revisión</strong>. Se entrega directamente al <strong>correo electrónico del coordinador</strong> una vez inscrita la organización y verificado su documento legal por la Administradora.
                </p>

                <div className="legal-doc-fieldset" style={{ margin: '14px 0 18px' }}>
                  <div className="legal-doc-fieldset-head" style={{ marginBottom: '6px' }}>
                    <IconCheckCircle2 size={18} />
                    <div>
                      <strong>¿Cómo recibes tu Credencial Digital oficial?</strong>
                      <p>
                        1) Inscribe tu organización y adjunta tu documento legal · 2) La Administradora verifica el documento en la Intranet · 3) Te enviamos a tu correo tu <strong>Credencial Digital Loretana oficial</strong> + tu <strong>clave única</strong> para descargarla en PDF cuando la necesites.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="credential-actions-btns">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setActiveTab('registro')}
                  >
                    <IconSparkles size={16} /> Inscribir Organización para Recibir Credencial →
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setActiveTab('directorio')}
                  >
                    Ver Directorio Loretano
                  </button>
                </div>

                {/* Strategic Alliances & Institutional Value */}
                <div className="credential-alliances-box">
                  <div className="credential-alliances-head">
                    <IconShield size={18} />
                    <strong>Alianzas Estratégicas que dan valor real a esta Credencial</strong>
                  </div>
                  <p className="credential-alliances-intro">
                    Para que la credencial tenga peso real en Loreto (certificación de horas, acceso a espacios y puntaje académico/laboral), nuestra ruta de articulación institucional prioriza alianzas con:
                  </p>
                  <ul className="credential-alliances-list">
                    <li>
                      <strong>Registro Nacional de Voluntariado (MIMP — Ley N° 28238):</strong> La verificación legal prepara a cada colectivo para certificar horas oficiales de voluntariado (útiles para becas y convocatorias estatales).
                    </li>
                    <li>
                      <strong>UNAP e Institutos Públicos de Loreto:</strong> Articulación para reconocimiento de horas de responsabilidad social universitaria y uso de auditorios/aulas en campañas.
                    </li>
                    <li>
                      <strong>Municipalidades de Loreto (DEMUNA / Juventud) y GREL/DREL:</strong> Respaldo para autorizar jornadas en plazas, colegios y comunidades ribereñas.
                    </li>
                    <li>
                      <strong>SENAJU (RENAJU) y Defensoría del Pueblo:</strong> Participación en mesas juveniles, capacitación certificada y rutas de protección de derechos.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Column: Official Sample Preview Card */}
              <div className="id-card-pro-wrap">
                <div className="id-card-element id-card-pro">
                  <div className="id-card-pro-header">
                    <div className="id-pro-top-row">
                      <div className="id-pro-brand">
                        <span className="id-pro-emblem">
                          <IconShield size={18} />
                        </span>
                        <div>
                          <span className="id-pro-org-kicker">MODELO OFICIAL · ENTREGA POR CORREO</span>
                          <h4 className="id-pro-title">AMAZONÍA LORETANA CON DERECHOS</h4>
                        </div>
                      </div>
                      <span className="id-pro-status-pill is-verified">
                        ✉️ ENVÍO POST-FILTRO
                      </span>
                    </div>

                    <div className="id-pro-subbar">
                      <span>CREDENCIAL DIGITAL DE COORDINACIÓN Y VOLUNTARIADO</span>
                      <span className="id-pro-serial">ID: LOR-2026-XXXXXX</span>
                    </div>
                  </div>

                  <div className="id-card-pro-body">
                    <div className="id-pro-identity-col">
                      <div className="id-pro-monogram">
                        <span>AL</span>
                        <span className="id-pro-verified-dot" title="Acreditación digital">
                          <IconAward size={14} />
                        </span>
                      </div>
                      <span className="id-pro-role-badge">Organización Juvenil</span>
                      <div className="id-pro-validity">
                        <span>VIGENCIA</span>
                        <strong>2026 – 2027</strong>
                      </div>
                    </div>

                    <div className="id-pro-details-col">
                      <div className="id-pro-field">
                        <span className="lbl">ORGANIZACIÓN / VOLUNTARIADO</span>
                        <strong className="val val-org">Tu Organización Juvenil o Voluntariado</strong>
                      </div>

                      <div className="id-pro-field-grid">
                        <div className="id-pro-field">
                          <span className="lbl">COORDINADOR(A) TITULAR</span>
                          <span className="val">Nombre del Coordinador(a)</span>
                        </div>
                        <div className="id-pro-field">
                          <span className="lbl">ÁMBITO TERRITORIAL</span>
                          <span className="val">Provincia de Loreto</span>
                        </div>
                      </div>

                      <div className="id-pro-field">
                        <span className="lbl">LÍNEA PRINCIPAL DE SENSIBILIZACIÓN</span>
                        <span className="val accent">Salud Integral, ESI y Derechos Humanos</span>
                      </div>

                      <div className="id-pro-field">
                        <span className="lbl">ACREDITACIÓN LEGAL</span>
                        <span className="val val-legal">
                          Documento legal verificado por la Administradora
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="id-pro-alliance-strip">
                    <span>MARCO DE ARTICULACIÓN:</span>
                    <div className="id-pro-alliance-tags">
                      <span>Ley N° 28238 (Voluntariado)</span>
                      <span>Ley N° 30364</span>
                      <span>Red Juvenil Loreto</span>
                      <span>Enfoque Intercultural</span>
                    </div>
                  </div>

                  <div className="id-card-pro-footer">
                    <div className="id-pro-qr-box" aria-label="Código visual de muestra">
                      <svg viewBox="0 0 64 64" width="54" height="54" role="img">
                        <rect width="64" height="64" rx="6" fill="#ffffff" />
                        <rect x="6" y="6" width="16" height="16" fill="#06281e" />
                        <rect x="9" y="9" width="10" height="10" fill="#ffffff" />
                        <rect x="12" y="12" width="4" height="4" fill="#06281e" />
                        <rect x="42" y="6" width="16" height="16" fill="#06281e" />
                        <rect x="45" y="9" width="10" height="10" fill="#ffffff" />
                        <rect x="48" y="12" width="4" height="4" fill="#06281e" />
                        <rect x="6" y="42" width="16" height="16" fill="#06281e" />
                        <rect x="9" y="45" width="10" height="10" fill="#ffffff" />
                        <rect x="12" y="48" width="4" height="4" fill="#06281e" />
                        <rect x="26" y="8" width="4" height="4" fill="#0f766e" />
                        <rect x="34" y="8" width="4" height="8" fill="#06281e" />
                        <rect x="26" y="16" width="8" height="4" fill="#06281e" />
                        <rect x="8" y="26" width="8" height="4" fill="#06281e" />
                        <rect x="20" y="26" width="12" height="4" fill="#0f766e" />
                        <rect x="36" y="24" width="6" height="6" fill="#06281e" />
                        <rect x="46" y="26" width="12" height="4" fill="#06281e" />
                        <rect x="12" y="34" width="10" height="4" fill="#06281e" />
                        <rect x="28" y="34" width="8" height="8" fill="#06281e" />
                        <rect x="42" y="34" width="6" height="4" fill="#0f766e" />
                        <rect x="52" y="34" width="6" height="10" fill="#06281e" />
                        <rect x="26" y="46" width="6" height="12" fill="#06281e" />
                        <rect x="36" y="44" width="10" height="6" fill="#0f766e" />
                        <rect x="36" y="54" width="14" height="4" fill="#06281e" />
                        <rect x="50" y="48" width="8" height="4" fill="#06281e" />
                      </svg>
                      <small>MUESTRA</small>
                    </div>

                    <div className="id-pro-sign-box">
                      <div className="id-pro-sign-line">Administración Red Loreto</div>
                      <small>Enviada por correo tras aprobación</small>
                    </div>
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
