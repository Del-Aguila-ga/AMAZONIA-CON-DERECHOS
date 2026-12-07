import React, { useState } from 'react';
import {
  useCms,
  PROBLEM_TOPICS,
} from '../context/CmsContext';
import { usePersistentDraft } from '../hooks/usePersistentDraft';
import imgBelen from '../assets/real-belen-palafitos.jpg';
import imgEscuela from '../assets/real/real-colegio-awajun.jpg';
import imgPosta from '../assets/real/real-nauta-loreto.jpg';
import imgLancha from '../assets/real/real-yurimaguas-lancha.jpg';
import imgMaranon from '../assets/real-maranon-loreto.jpg';
import imgTigre from '../assets/real-rio-tigre-loreto.jpg';
import {
  IconShield,
  IconUsers,
  IconCheckCircle2,
  IconSparkles,
  IconAlertCircle,
  IconAward,
} from './Icons';

const SECTION_LABELS = [
  { key: 'galeria', label: '02 · Galería Real de Loreto' },
  { key: 'pobreza', label: '03 · Pobreza Multidimensional' },
  { key: 'fuentes', label: '04 · Fuentes Oficiales' },
  { key: 'condorcanqui', label: '05 · Caso Condorcanqui' },
  { key: 'derechos', label: '06 · Conoce tus Derechos' },
  { key: 'mapa', label: '07 · Mapa Provincial Loreto' },
  { key: 'historias', label: '08 · Historias que Necesitan ser Escuchadas' },
  { key: 'ayuda', label: '09 · Dónde Recibir Ayuda' },
  { key: 'propuestas', label: '10 · Propuestas Ciudadanas' },
  { key: 'actividades', label: '11 · Actividades Solidarias Abiertas' },
  { key: 'voluntariado', label: '12 · Inscripción de Coordinadores y Orgs' },
];

const PHOTO_OPTIONS = [
  { key: 'belen', label: 'Belén / Palafitos', src: imgBelen },
  { key: 'escuela', label: 'Escuela Amazónica', src: imgEscuela },
  { key: 'posta', label: 'Comunidad Nauta', src: imgPosta },
  { key: 'lancha', label: 'Lancha Fluvial', src: imgLancha },
  { key: 'maranon', label: 'Río Marañón', src: imgMaranon },
  { key: 'tigre', label: 'Río Tigre', src: imgTigre },
];

function exportToCsv(filename, headers, rows) {
  const escapeCell = (val) => {
    const str = String(val ?? '').replace(/"/g, '""');
    return `"${str}"`;
  };
  const csv = [
    headers.map(escapeCell).join(','),
    ...rows.map((row) => row.map(escapeCell).join(',')),
  ].join('\n');

  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function IntranetWorkspace() {
  const {
    organizations,
    coordinators,
    activities,
    activitySignups,
    citizenStories,
    proposals,
    siteConfig,
    attendanceFormConfig,
    cmsSession,
    cloudSyncStatus,
    refreshFromCloud,
    adminAccounts,
    activeCoordinator,
    exitIntranet,
    logoutCms,
    createAdminAccount,
    toggleAdminAccountStatus,
    deleteAdminAccount,
    updateCoordinatorStatus,
    deleteCoordinator,
    deleteOrganization,
    approveOrganizationDirect,
    createActivity,
    updateActivityStatus,
    toggleActivityFeatured,
    deleteActivity,
    toggleSignupRead,
    leaveActivitySignup,
    updateAttendanceFormConfig,
    resetAttendanceFormConfig,
    deleteCitizenStory,
    deleteProposal,
    updateSiteConfig,
    toggleSectionVisibility,
    resetSiteConfig,
  } = useCms();

  // Admin active tab
  const [adminTab, setAdminTab] = useState('solicitudes'); // 'solicitudes' | 'coordinadores' | 'voluntarios' | 'actividades' | 'pagina' | 'admins'
  // Coordinator active tab (starts directly on easy publish tab)
  const [coordTab, setCoordTab] = useState('publicar'); // 'publicar' | 'actividades' | 'mensajes' | 'credencial'

  // Coordinator filter in Admin tab + key dispatch feedback
  const [coordFilter, setCoordFilter] = useState('all'); // 'all' | 'pendiente' | 'aprobado' | 'rechazado'
  const [coordDispatchNotice, setCoordDispatchNotice] = useState(null);

  // Create additional administrator accounts/passwords (draft persisted)
  const INITIAL_NEW_ADMIN_FORM = {
    name: '',
    roleLabel: 'Co-Administrador(a)',
    password: '',
  };
  const [newAdminForm, setNewAdminForm, clearNewAdminDraft] = usePersistentDraft(
    'amazonia_draft_intranet_new_admin',
    INITIAL_NEW_ADMIN_FORM
  );
  const [newAdminMsg, setNewAdminMsg] = useState('');
  const [revealedAdminIds, setRevealedAdminIds] = useState({});

  // Coordinator create activity form (draft persisted)
  const INITIAL_ACTIVITY_FORM = {
    title: '',
    topic: PROBLEM_TOPICS[0],
    date: '2026-12-20',
    time: '09:00 AM',
    location: '',
    modality: 'Presencial abierta a ciudadanos',
    slots: 30,
    imageKey: 'belen',
    customImageUrl: '',
    customImageName: '',
    description: '',
  };
  const [activityForm, setActivityForm, clearActivityDraft] = usePersistentDraft(
    'amazonia_draft_intranet_activity',
    INITIAL_ACTIVITY_FORM
  );
  const [coordNotice, setCoordNotice] = useState('');
  const [coordError, setCoordError] = useState('');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const getPhotoSrcByKey = (key) =>
    PHOTO_OPTIONS.find((p) => p.key === key)?.src || imgBelen;

  const compressActivityImage = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxWidth = 960;
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const width = Math.round(img.width * scale);
          const height = Math.round(img.height * scale);
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.78);
          resolve(compressedDataUrl);
        };
        img.onerror = () => resolve(typeof reader.result === 'string' ? reader.result : '');
        img.src = typeof reader.result === 'string' ? reader.result : '';
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleActivityPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    setCoordError('');
    try {
      const compressed = await compressActivityImage(file);
      setActivityForm((prev) => ({
        ...prev,
        customImageUrl: compressed,
        customImageName: file.name,
      }));
    } catch {
      setCoordError('No se pudo procesar la imagen. Intenta con otra foto JPG o PNG.');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const getContactHref = (contact = '') => {
    const clean = contact.trim();
    if (clean.includes('@')) return `mailto:${clean}`;
    const digits = clean.replace(/[^\d]/g, '');
    if (digits.length >= 9) {
      const withCountry = digits.startsWith('51') ? digits : `51${digits}`;
      return `https://wa.me/${withCountry}`;
    }
    return `tel:${clean}`;
  };

  const statusLabel = (st) => {
    if (st === 'aprobado' || st === 'aprobada') return 'Aprobado';
    if (st === 'pendiente') return 'Pendiente';
    if (st === 'pausada') return 'Pausada';
    return 'Desaprobado';
  };

  const getActivityTitle = (actId) =>
    activities.find((a) => a.id === actId)?.title || 'Actividad eliminada';

  const handleExportVolunteersCsv = () => {
    exportToCsv(
      'inscripciones-voluntarios-asistencia-loreto.csv',
      ['Voluntario / Ciudadano', 'Actividad', 'Contacto', 'Distrito', 'Disponibilidad', 'Mensaje', 'Fecha'],
      activitySignups.map((s) => [
        s.fullName,
        getActivityTitle(s.activityId),
        s.contact,
        s.district,
        s.availability || 'Horario completo',
        s.note,
        s.createdAt,
      ])
    );
  };

  const handleExportOrgsCsv = () => {
    exportToCsv(
      'organizaciones-coordinadores-loreto.csv',
      ['Organización', 'Tipo', 'Coordinador', 'Correo', 'Teléfono', 'Provincia', 'Miembros', 'Tipo Documento Legal', 'Archivo Legal', 'Estado'],
      organizations.map((o) => [
        o.name,
        o.type,
        o.leader,
        o.email,
        o.phone,
        o.province,
        o.membersCount,
        o.legalDocType || 'Registrado',
        o.legalDocFileName || '—',
        o.verified ? 'Aprobada' : 'Pendiente / Desaprobada',
      ])
    );
  };

  const getCredentialSerial = (coord) =>
    `LOR-2026-${String(coord?.orgId || coord?.id || '000001').replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase()}`;

  const getInitials = (name = '') =>
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'AL';

  const buildCoordinatorMailto = (coord, code) => {
    const credSerial = getCredentialSerial(coord);
    const subject = encodeURIComponent(
      `[Amazonía Loretana con Derechos] Tu Credencial Digital Loretana y Clave de Coordinador — ${coord.orgName}`
    );
    const body = encodeURIComponent(
      `Hola ${coord.name},\n\n` +
        `Tu inscripción y documento legal de "${coord.orgName}" han sido verificados y aprobados por la Administradora de Amazonía Loretana con Derechos.\n\n` +
        `=== CREDENCIAL DIGITAL LORETANA OFICIAL ===\n` +
        `• Código oficial de Credencial: ${credSerial}\n` +
        `• Organización acreditada: ${coord.orgName}\n` +
        `• Coordinador(a) titular: ${coord.name}\n` +
        `• Ámbito territorial: ${coord.province}\n` +
        `• Estado: VERIFICADO LEGALMENTE (Vigencia 2026–2027)\n\n` +
        `=== ACCESO A TU INTRANET DE COORDINADOR ===\n` +
        `• Correo registrado: ${coord.email}\n` +
        `• Clave única de Coordinador: ${code}\n\n` +
        `Ingresa desde el botón "Iniciar Sesión CMS / Intranet" en el pie de página de la web para:\n` +
        `1) Descargar o imprimir en PDF tu Credencial Digital Loretana oficial (pestaña "Mi Credencial Digital Oficial").\n` +
        `2) Publicar actividades solidarias y recibir los mensajes de voluntarios.\n\n` +
        `Atentamente,\nAdministración — Amazonía Loretana con Derechos`
    );
    return `mailto:${encodeURIComponent(coord.email)}?subject=${subject}&body=${body}`;
  };

  const handleVerifyAndApproveCoordinator = (coordId) => {
    const result = updateCoordinatorStatus(coordId, 'aprobado');
    if (result?.coordinator && result?.generatedCode) {
      setCoordDispatchNotice({
        coord: result.coordinator,
        code: result.generatedCode,
      });
    }
  };

  const openLegalDocument = async (fileData, fileName) => {
    if (!fileData) return;
    try {
      const response = await fetch(fileData);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const win = window.open(blobUrl, '_blank', 'noopener,noreferrer');
      if (!win) {
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = fileName || 'documento-legal';
        a.click();
      }
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
    } catch {
      const a = document.createElement('a');
      a.href = fileData;
      a.download = fileName || 'documento-legal';
      a.click();
    }
  };

  const handleCreateActivity = (e) => {
    e.preventDefault();
    setCoordError('');
    if (activityForm.title.trim().length < 5 || activityForm.description.trim().length < 15) {
      setCoordError('Ingresa un título y una descripción clara de la actividad.');
      return;
    }
    if (!activityForm.location.trim()) {
      setCoordError('Especifica el lugar o cuenca donde se realizará.');
      return;
    }
    const res = createActivity(activityForm);
    if (!res.ok) {
      setCoordError(res.error);
      return;
    }
    setCoordNotice(
      `Actividad "${res.activity.title}" enviada en estado Pendiente para aprobación de la Administradora.`
    );
    clearActivityDraft();
    setTimeout(() => setCoordNotice(''), 6000);
  };

  const handleGenerateAdminPassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let generated = 'ADM-';
    for (let i = 0; i < 8; i += 1) {
      generated += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setNewAdminForm((p) => ({ ...p, password: generated }));
  };

  const handleCreateAdminAccount = (e) => {
    e.preventDefault();
    setNewAdminMsg('');
    const res = createAdminAccount(newAdminForm);
    if (!res.ok) {
      setNewAdminMsg(`⚠️ ${res.error}`);
      return;
    }
    clearNewAdminDraft();
    setNewAdminMsg(`✓ Contraseña creada para ${res.account.name}. Ya puede ingresar por el acceso de Administradora.`);
    setTimeout(() => setNewAdminMsg(''), 5500);
  };

  const toggleRevealAdminPass = (id) => {
    setRevealedAdminIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Coordinator filtered data
  const myActivities = activeCoordinator
    ? activities.filter(
        (a) =>
          a.coordinatorId === activeCoordinator.id ||
          a.orgId === activeCoordinator.orgId
      )
    : [];
  const myActivityIds = new Set(myActivities.map((a) => a.id));
  const myMessages = activitySignups.filter((s) => myActivityIds.has(s.activityId));
  const unreadMessagesCount = myMessages.filter((m) => !m.readByCoordinator).length;

  const pendingCoordsCount = coordinators.filter((c) => c.status === 'pendiente').length;
  const pendingActsCount = activities.filter((a) => a.status === 'pendiente').length;

  // Unified Admin Inbox of ALL incoming requests (orgs/coordinators, activities, volunteer signups, citizen stories)
  const unifiedInboxItems = [
    ...coordinators
      .filter((c) => c.status === 'pendiente')
      .map((c) => ({
        id: `req-coord-${c.id}`,
        kind: 'Organización Juvenil / Coordinador',
        badgeClass: 'pendiente',
        sender: `${c.name} (${c.orgName})`,
        detail: `${c.province} · ${c.legalDocType || 'Documento legal adjunto'}`,
        contact: `${c.email} · ${c.phone}`,
        date: c.createdAt || 'Hoy',
        rawType: 'coordinator',
        raw: c,
      })),
    ...activities
      .filter((a) => a.status === 'pendiente')
      .map((a) => ({
        id: `req-act-${a.id}`,
        kind: 'Actividad Solidaria',
        badgeClass: 'pendiente',
        sender: `${a.orgName} (${a.coordinatorName})`,
        detail: `${a.title} · ${a.location}`,
        contact: `${a.date} · ${a.time}`,
        date: a.createdAt || 'Hoy',
        rawType: 'activity',
        raw: a,
      })),
    ...activitySignups.map((s) => ({
      id: `req-sup-${s.id}`,
      kind: 'Voluntario Asistente',
      badgeClass: 'aprobado',
      sender: s.fullName,
      detail: `${getActivityTitle(s.activityId)} — "${s.note}"`,
      contact: `${s.contact} · ${s.district}`,
      date: s.createdAt || 'Hoy',
      rawType: 'signup',
      raw: s,
    })),
    ...citizenStories.map((st) => ({
      id: `req-story-${st.id}`,
      kind: 'Relato Ciudadano',
      badgeClass: 'aprobado',
      sender: st.author || 'Testigo anónimo',
      detail: `${st.title} (${st.province || 'Loreto'})`,
      contact: st.theme || 'Relato público',
      date: st.date || 'Reciente',
      rawType: 'story',
      raw: st,
    })),
  ];

  return (
    <div className="intranet-shell">
      {/* Intranet Top Header Bar */}
      <header className="intranet-topbar">
        <div className="container intranet-topbar-inner">
          <div className="intranet-brand">
            <span className="hud-coord-pill">
              <IconShield size={14} /> INTRANET CMS · AMAZONÍA LORETANA
            </span>
            <strong>
              {cmsSession.role === 'admin'
                ? cmsSession.adminName && cmsSession.adminName !== 'Administradora Principal'
                  ? `Panel Admin · ${cmsSession.adminName}`
                  : 'Panel de Administradora Única'
                : `Intranet Coordinador · ${activeCoordinator?.orgName || ''}`}
            </strong>
          </div>

          <div className="intranet-topbar-actions">
            <span
              className={`cms-status-pill ${
                cloudSyncStatus === 'connected'
                  ? 'aprobado'
                  : cloudSyncStatus === 'error'
                  ? 'rechazado'
                  : 'pendiente'
              }`}
              title="Estado de la base de datos centralizada en Supabase"
            >
              {cloudSyncStatus === 'connected'
                ? '☁️ Supabase en vivo'
                : cloudSyncStatus === 'connecting'
                ? '🔄 Conectando Supabase...'
                : cloudSyncStatus === 'error'
                ? '⚠️ Error Supabase'
                : '💻 Modo local (falta configurar Supabase)'}
            </span>
            {cloudSyncStatus !== 'local' && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={refreshFromCloud}
                title="Traer solicitudes nuevas desde Supabase ahora"
              >
                🔄 Sincronizar
              </button>
            )}
            <button type="button" className="btn btn-outline btn-sm" onClick={exitIntranet}>
              ← Volver a la Página Web
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={logoutCms}>
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <main className="container intranet-main">
        {/* =======================================================
            ADMIN INTRANET (ALL DATA IN TABLES)
           ======================================================= */}
        {cmsSession.role === 'admin' && (
          <div className="intranet-content">
            {/* Summary Metrics Table */}
            <div className="intranet-card">
              <h2 className="intranet-section-title">Resumen General de la Intranet</h2>
              <div className="intranet-table-wrap">
                <table className="intranet-table">
                  <thead>
                    <tr>
                      <th>Coordinadores Totales</th>
                      <th>Cuentas Pendientes</th>
                      <th>Actividades por Aprobar</th>
                      <th>Voluntarios / Asistentes</th>
                      <th>Organizaciones</th>
                      <th>Historias Ciudadanas</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>{coordinators.length}</strong></td>
                      <td>
                        <span className={`cms-status-pill ${pendingCoordsCount > 0 ? 'pendiente' : 'aprobado'}`}>
                          {pendingCoordsCount}
                        </span>
                      </td>
                      <td>
                        <span className={`cms-status-pill ${pendingActsCount > 0 ? 'pendiente' : 'aprobado'}`}>
                          {pendingActsCount}
                        </span>
                      </td>
                      <td><strong>{activitySignups.length}</strong></td>
                      <td><strong>{organizations.length}</strong></td>
                      <td><strong>{citizenStories.length}</strong></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Admin Navigation Tabs */}
            <div className="cms-admin-tabs">
              <button
                type="button"
                className={`cms-admin-tab ${adminTab === 'solicitudes' ? 'active' : ''}`}
                onClick={() => setAdminTab('solicitudes')}
              >
                📥 Bandeja de Solicitudes ({unifiedInboxItems.length})
              </button>
              <button
                type="button"
                className={`cms-admin-tab ${adminTab === 'coordinadores' ? 'active' : ''}`}
                onClick={() => setAdminTab('coordinadores')}
              >
                Coordinadores ({coordinators.length})
              </button>
              <button
                type="button"
                className={`cms-admin-tab ${adminTab === 'voluntarios' ? 'active' : ''}`}
                onClick={() => setAdminTab('voluntarios')}
              >
                Inscripciones Voluntarios / Orgs ({activitySignups.length})
              </button>
              <button
                type="button"
                className={`cms-admin-tab ${adminTab === 'actividades' ? 'active' : ''}`}
                onClick={() => setAdminTab('actividades')}
              >
                Actividades y Formulario Asistencia ({activities.length})
              </button>
              <button
                type="button"
                className={`cms-admin-tab ${adminTab === 'pagina' ? 'active' : ''}`}
                onClick={() => setAdminTab('pagina')}
              >
                Gestión Web y Contenidos
              </button>
              <button
                type="button"
                className={`cms-admin-tab ${adminTab === 'admins' ? 'active' : ''}`}
                onClick={() => setAdminTab('admins')}
              >
                🔐 Claves Administradores ({adminAccounts.length + 1})
              </button>
            </div>

            {/* TAB 0: UNIFIED INCOMING REQUESTS INBOX TABLE */}
            {adminTab === 'solicitudes' && (
              <div className="intranet-card">
                <div className="intranet-card-head">
                  <div>
                    <h3>Bandeja Unificada de Solicitudes y Envíos Recibidos</h3>
                    <p>
                      Aquí llegan automáticamente en tiempo real todas las inscripciones de organizaciones juveniles, propuestas de actividades, voluntarios asistentes y relatos enviados desde cualquier dispositivo.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={refreshFromCloud}
                  >
                    🔄 Buscar nuevas solicitudes
                  </button>
                </div>

                {coordDispatchNotice && (
                  <div className="legal-file-chip" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', width: '100%' }}>
                    <span>
                      ✓ Verificado: <strong>{coordDispatchNotice.coord.name}</strong> ({coordDispatchNotice.coord.email}) · Clave: <code>{coordDispatchNotice.code}</code> · Credencial: <code>{getCredentialSerial(coordDispatchNotice.coord)}</code>
                    </span>
                    <div className="intranet-table-actions">
                      <a
                        href={buildCoordinatorMailto(coordDispatchNotice.coord, coordDispatchNotice.code)}
                        className="btn btn-primary btn-sm"
                      >
                        ✉️ Enviar Credencial y Clave al Correo
                      </a>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => setCoordDispatchNotice(null)}
                      >
                        Cerrar
                      </button>
                    </div>
                  </div>
                )}

                <div className="intranet-table-wrap">
                  <table className="intranet-table">
                    <thead>
                      <tr>
                        <th>Tipo de Solicitud</th>
                        <th>Remitente / Organización</th>
                        <th>Detalle</th>
                        <th>Contacto / Info</th>
                        <th>Fecha</th>
                        <th>Acción Rápida</th>
                      </tr>
                    </thead>
                    <tbody>
                      {unifiedInboxItems.length === 0 ? (
                        <tr>
                          <td colSpan={6}>
                            No hay solicitudes pendientes por revisar en este momento. Cuando alguien se inscriba desde la web aparecerá aquí automáticamente.
                          </td>
                        </tr>
                      ) : (
                        unifiedInboxItems.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <span className={`cms-status-pill ${item.badgeClass}`}>
                                {item.kind}
                              </span>
                            </td>
                            <td><strong>{item.sender}</strong></td>
                            <td className="intranet-msg-cell">{item.detail}</td>
                            <td><small>{item.contact}</small></td>
                            <td>{item.date}</td>
                            <td>
                              <div className="intranet-table-actions">
                                {item.rawType === 'coordinator' && (
                                  <>
                                    {item.raw.legalDocFileData && (
                                      <button
                                        type="button"
                                        className="btn btn-outline btn-sm"
                                        onClick={() =>
                                          openLegalDocument(
                                            item.raw.legalDocFileData,
                                            item.raw.legalDocFileName
                                          )
                                        }
                                      >
                                        📄 Ver Doc
                                      </button>
                                    )}
                                    <button
                                      type="button"
                                      className="btn btn-primary btn-sm"
                                      onClick={() =>
                                        handleVerifyAndApproveCoordinator(item.raw.id)
                                      }
                                    >
                                      ✓ Aprobar y Enviar Clave
                                    </button>
                                    <button
                                      type="button"
                                      className="btn btn-outline btn-sm"
                                      onClick={() =>
                                        updateCoordinatorStatus(item.raw.id, 'rechazado')
                                      }
                                    >
                                      Desaprobar
                                    </button>
                                  </>
                                )}
                                {item.rawType === 'activity' && (
                                  <>
                                    <button
                                      type="button"
                                      className="btn btn-primary btn-sm"
                                      onClick={() =>
                                        updateActivityStatus(item.raw.id, 'aprobada')
                                      }
                                    >
                                      ✓ Aprobar Actividad
                                    </button>
                                    <button
                                      type="button"
                                      className="btn btn-outline btn-sm"
                                      onClick={() =>
                                        updateActivityStatus(item.raw.id, 'rechazada')
                                      }
                                    >
                                      Rechazar
                                    </button>
                                  </>
                                )}
                                {item.rawType === 'signup' && (
                                  <button
                                    type="button"
                                    className="btn btn-outline btn-sm"
                                    onClick={() => setAdminTab('voluntarios')}
                                  >
                                    Ver en Voluntarios →
                                  </button>
                                )}
                                {item.rawType === 'story' && (
                                  <button
                                    type="button"
                                    className="btn btn-outline btn-sm"
                                    onClick={() => setAdminTab('pagina')}
                                  >
                                    Gestionar Relato →
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 1: COORDINADORES TABLE WITH LEGAL VERIFICATION FILTER */}
            {adminTab === 'coordinadores' && (
              <div className="intranet-card">
                <div className="intranet-card-head">
                  <div>
                    <h3>Control y Filtro Legal de Coordinadores</h3>
                    <p>
                      Verifica el documento legal adjunto. Al aprobar una cuenta, la plataforma genera automáticamente su clave de coordinador y la prepara/envía al correo registrado.
                    </p>
                  </div>
                  <div className="intranet-table-actions">
                    {[
                      { id: 'all', label: `Todos (${coordinators.length})` },
                      { id: 'pendiente', label: `En Filtro (${pendingCoordsCount})` },
                      {
                        id: 'aprobado',
                        label: `Verificados (${coordinators.filter((x) => x.status === 'aprobado').length})`,
                      },
                      {
                        id: 'rechazado',
                        label: `Desaprobados (${coordinators.filter((x) => x.status === 'rechazado').length})`,
                      },
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        className={`btn btn-sm ${coordFilter === f.id ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => setCoordFilter(f.id)}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {coordDispatchNotice && (
                  <div className="legal-file-chip" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', width: '100%' }}>
                    <span>
                      ✓ Documento legal verificado para <strong>{coordDispatchNotice.coord.name}</strong> ({coordDispatchNotice.coord.email}). Clave única: <code>{coordDispatchNotice.code}</code> · Credencial Digital: <code>{getCredentialSerial(coordDispatchNotice.coord)}</code>
                    </span>
                    <div className="intranet-table-actions">
                      <a
                        href={buildCoordinatorMailto(coordDispatchNotice.coord, coordDispatchNotice.code)}
                        className="btn btn-primary btn-sm"
                      >
                        ✉️ Enviar Credencial y Clave al Correo
                      </a>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => setCoordDispatchNotice(null)}
                      >
                        Cerrar aviso
                      </button>
                    </div>
                  </div>
                )}

                <div className="intranet-table-wrap">
                  <table className="intranet-table">
                    <thead>
                      <tr>
                        <th>Coordinador(a)</th>
                        <th>Organización Juvenil</th>
                        <th>Provincia</th>
                        <th>Filtro de Documento Legal</th>
                        <th>Clave y Envío por Correo</th>
                        <th>Contacto</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {coordinators.filter((c) => coordFilter === 'all' || c.status === coordFilter).length === 0 ? (
                        <tr>
                          <td colSpan={8}>No hay coordinadores en este filtro.</td>
                        </tr>
                      ) : (
                        coordinators
                          .filter((c) => coordFilter === 'all' || c.status === coordFilter)
                          .map((c) => (
                            <tr key={c.id}>
                              <td>
                                <strong>{c.name}</strong>
                                <div><small>{c.focusArea || 'General DDHH'}</small></div>
                              </td>
                              <td>{c.orgName}</td>
                              <td>{c.province}</td>
                              <td className="intranet-doc-cell">
                                <strong>{c.legalDocType || 'Sin especificar'}</strong>
                                <small>
                                  {c.status === 'aprobado'
                                    ? '✓ Verificado por Administradora'
                                    : c.status === 'rechazado'
                                    ? '✕ Documento rechazado'
                                    : '🔎 Filtro preliminar superado'}
                                </small>
                                {c.legalDocFileData ? (
                                  <button
                                    type="button"
                                    className="btn btn-outline btn-sm intranet-doc-btn"
                                    onClick={() => openLegalDocument(c.legalDocFileData, c.legalDocFileName)}
                                  >
                                    📄 Ver documento ({c.legalDocFileName})
                                  </button>
                                ) : c.legalDocFileName ? (
                                  <span className="intranet-doc-badge">📄 {c.legalDocFileName}</span>
                                ) : (
                                  <span className="intranet-doc-missing">Sin archivo adjunto</span>
                                )}
                              </td>
                              <td>
                                {c.status === 'aprobado' && c.accessCode ? (
                                  <div className="intranet-doc-cell">
                                    <code>{c.accessCode}</code>
                                    <small>✉️ Lista para / enviada al correo</small>
                                    <a
                                      href={buildCoordinatorMailto(c, c.accessCode)}
                                      className="btn btn-outline btn-sm intranet-doc-btn"
                                    >
                                      ✉️ Enviar correo
                                    </a>
                                  </div>
                                ) : c.status === 'rechazado' ? (
                                  <small>No emitida</small>
                                ) : (
                                  <small>Se genera y envía al verificar</small>
                                )}
                              </td>
                              <td>
                                <div>{c.email}</div>
                                <small>{c.phone}</small>
                              </td>
                              <td>
                                <span className={`cms-status-pill ${c.status}`}>
                                  {statusLabel(c.status)}
                                </span>
                              </td>
                              <td>
                                <div className="intranet-table-actions">
                                  {c.status !== 'aprobado' && (
                                    <button
                                      type="button"
                                      className="btn btn-primary btn-sm"
                                      onClick={() => handleVerifyAndApproveCoordinator(c.id)}
                                    >
                                      ✓ Verificar y Enviar Credencial + Clave
                                    </button>
                                  )}
                                  {c.status !== 'rechazado' && (
                                    <button
                                      type="button"
                                      className="btn btn-outline btn-sm"
                                      onClick={() => updateCoordinatorStatus(c.id, 'rechazado')}
                                    >
                                      Desaprobar
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    className="btn btn-sm story-delete-citizen-btn"
                                    onClick={() => deleteCoordinator(c.id)}
                                  >
                                    Eliminar
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 2: VOLUNTARIOS / ORGS INSCRIPTIONS TABLES + EXPORT ("SACAR") */}
            {adminTab === 'voluntarios' && (
              <div className="intranet-stack">
                <div className="intranet-card">
                  <div className="intranet-card-head">
                    <div>
                      <h3>Tabla de Inscripciones de Voluntarios / Asistentes a Actividades</h3>
                      <p>Extrae (exporta en CSV) o retira inscripciones de voluntarios registrados en actividades.</p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={handleExportVolunteersCsv}
                    >
                      ⬇ Sacar Listado CSV ({activitySignups.length})
                    </button>
                  </div>

                  <div className="intranet-table-wrap">
                    <table className="intranet-table">
                      <thead>
                        <tr>
                          <th>Voluntario / Ciudadano</th>
                          <th>Actividad Destino</th>
                          <th>Contacto</th>
                          <th>Distrito</th>
                          <th>Turno</th>
                          <th>Mensaje</th>
                          <th>Fecha</th>
                          <th>Acción</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activitySignups.length === 0 ? (
                          <tr>
                            <td colSpan={8}>No hay inscripciones de voluntarios todavía.</td>
                          </tr>
                        ) : (
                          activitySignups.map((s) => (
                            <tr key={s.id}>
                              <td><strong>{s.fullName}</strong></td>
                              <td>{getActivityTitle(s.activityId)}</td>
                              <td>{s.contact}</td>
                              <td>{s.district}</td>
                              <td>{s.availability || 'Horario completo'}</td>
                              <td className="intranet-msg-cell">{s.note}</td>
                              <td>{s.createdAt}</td>
                              <td>
                                <button
                                  type="button"
                                  className="btn btn-sm story-delete-citizen-btn"
                                  onClick={() => leaveActivitySignup(s.id)}
                                >
                                  Sacar / Retirar
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="intranet-card">
                  <div className="intranet-card-head">
                    <div>
                      <h3>Tabla de Organizaciones Juveniles y Voluntariados Inscritos</h3>
                      <p>Control directo del directorio público.</p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={handleExportOrgsCsv}
                    >
                      ⬇ Sacar CSV Organizaciones ({organizations.length})
                    </button>
                  </div>

                  <div className="intranet-table-wrap">
                    <table className="intranet-table">
                      <thead>
                        <tr>
                          <th>Organización</th>
                          <th>Tipo</th>
                          <th>Coordinador</th>
                          <th>Provincia</th>
                          <th>Documento Legal</th>
                          <th>Miembros</th>
                          <th>Estado</th>
                          <th>Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {organizations.map((org) => (
                          <tr key={org.id}>
                            <td><strong>{org.name}</strong></td>
                            <td>{org.type}</td>
                            <td>{org.leader}</td>
                            <td>{org.province}</td>
                            <td className="intranet-doc-cell">
                              <strong>{org.legalDocType || 'Acreditación institucional'}</strong>
                              <small>{org.verified ? '✓ Verificado' : '🔎 En filtro de revisión'}</small>
                              {org.legalDocFileData && (
                                <button
                                  type="button"
                                  className="btn btn-outline btn-sm intranet-doc-btn"
                                  onClick={() => openLegalDocument(org.legalDocFileData, org.legalDocFileName)}
                                >
                                  📄 Ver PDF/Img
                                </button>
                              )}
                            </td>
                            <td>{org.membersCount}</td>
                            <td>
                              <span className={`cms-status-pill ${org.verified ? 'aprobado' : 'pendiente'}`}>
                                {org.verified ? 'Verificado' : 'Pendiente'}
                              </span>
                            </td>
                            <td>
                              <div className="intranet-table-actions">
                                {!org.verified && (
                                  <button
                                    type="button"
                                    className="btn btn-primary btn-sm"
                                    onClick={() => approveOrganizationDirect(org.id)}
                                  >
                                    Aprobar
                                  </button>
                                )}
                                <button
                                  type="button"
                                  className="btn btn-sm story-delete-citizen-btn"
                                  onClick={() => deleteOrganization(org.id)}
                                >
                                  Sacar del Directorio
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: ACTIVIDADES & FORMULARIO "ASISTIR A LA ACTIVIDAD" */}
            {adminTab === 'actividades' && (
              <div className="intranet-stack">
                {/* Admin manages "Asistir a la actividad" form */}
                <div className="intranet-card">
                  <div className="intranet-card-head">
                    <div>
                      <h3>Gestión del Formulario Público "Asistir a la Actividad"</h3>
                      <p>Configura en vivo los campos y textos del formulario que llenan los ciudadanos para asistir.</p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={resetAttendanceFormConfig}
                    >
                      Restaurar Formulario
                    </button>
                  </div>

                  <div className="intranet-table-wrap">
                    <table className="intranet-table">
                      <thead>
                        <tr>
                          <th>Parámetro del Formulario</th>
                          <th>Valor / Control en Vivo</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><strong>Estado del Formulario Público</strong></td>
                          <td>
                            <label className="cms-section-toggle-item">
                              <input
                                type="checkbox"
                                checked={Boolean(attendanceFormConfig.enabled)}
                                onChange={(e) =>
                                  updateAttendanceFormConfig({ enabled: e.target.checked })
                                }
                              />
                              <span>
                                {attendanceFormConfig.enabled
                                  ? 'Habilitado (ciudadanos pueden enviar asistencia y mensaje)'
                                  : 'Cerrado temporalmente'}
                              </span>
                            </label>
                          </td>
                        </tr>
                        <tr>
                          <td><strong>Título de la Ventana</strong></td>
                          <td>
                            <input
                              type="text"
                              className="form-control"
                              value={attendanceFormConfig.formTitle}
                              onChange={(e) =>
                                updateAttendanceFormConfig({ formTitle: e.target.value })
                              }
                            />
                          </td>
                        </tr>
                        <tr>
                          <td><strong>Mensaje Introductorio</strong></td>
                          <td>
                            <input
                              type="text"
                              className="form-control"
                              value={attendanceFormConfig.formIntro}
                              onChange={(e) =>
                                updateAttendanceFormConfig({ formIntro: e.target.value })
                              }
                            />
                          </td>
                        </tr>
                        <tr>
                          <td><strong>Etiqueta del Campo de Mensaje al Coordinador</strong></td>
                          <td>
                            <input
                              type="text"
                              className="form-control"
                              value={attendanceFormConfig.messageLabel}
                              onChange={(e) =>
                                updateAttendanceFormConfig({ messageLabel: e.target.value })
                              }
                            />
                          </td>
                        </tr>
                        <tr>
                          <td><strong>Texto del Botón de Envío</strong></td>
                          <td>
                            <input
                              type="text"
                              className="form-control"
                              value={attendanceFormConfig.submitLabel}
                              onChange={(e) =>
                                updateAttendanceFormConfig({ submitLabel: e.target.value })
                              }
                            />
                          </td>
                        </tr>
                        <tr>
                          <td><strong>Opciones de Campos</strong></td>
                          <td>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                              <label className="cms-section-toggle-item">
                                <input
                                  type="checkbox"
                                  checked={Boolean(attendanceFormConfig.requireDistrict)}
                                  onChange={(e) =>
                                    updateAttendanceFormConfig({ requireDistrict: e.target.checked })
                                  }
                                />
                                <span>Exigir Distrito / Comunidad</span>
                              </label>
                              <label className="cms-section-toggle-item">
                                <input
                                  type="checkbox"
                                  checked={Boolean(attendanceFormConfig.showAvailability)}
                                  onChange={(e) =>
                                    updateAttendanceFormConfig({ showAvailability: e.target.checked })
                                  }
                                />
                                <span>Mostrar Selector de Turno / Disponibilidad</span>
                              </label>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Activities Moderation Table */}
                <div className="intranet-card">
                  <div className="intranet-card-head">
                    <div>
                      <h3>Tabla de Actividades Solidarias de Coordinadores</h3>
                      <p>Aprueba o desaprueba las actividades propuestas por cada organización juvenil.</p>
                    </div>
                  </div>

                  <div className="intranet-table-wrap">
                    <table className="intranet-table">
                      <thead>
                        <tr>
                          <th>Actividad</th>
                          <th>Organización / Coordinador</th>
                          <th>Problemática</th>
                          <th>Fecha y Lugar</th>
                          <th>Asistentes</th>
                          <th>Estado</th>
                          <th>Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activities.map((act) => {
                          const count = activitySignups.filter((s) => s.activityId === act.id).length;
                          return (
                            <tr key={act.id}>
                              <td>
                                <strong>{act.title}</strong>
                                {act.featured && <div><small>★ Destacada</small></div>}
                              </td>
                              <td>
                                <div>{act.orgName}</div>
                                <small>{act.coordinatorName}</small>
                              </td>
                              <td>{act.topic}</td>
                              <td>
                                <div>{act.date} · {act.time}</div>
                                <small>{act.location}</small>
                              </td>
                              <td>{count} / {act.slots}</td>
                              <td>
                                <span className={`cms-status-pill ${act.status}`}>
                                  {statusLabel(act.status)}
                                </span>
                              </td>
                              <td>
                                <div className="intranet-table-actions">
                                  {act.status !== 'aprobada' && (
                                    <button
                                      type="button"
                                      className="btn btn-primary btn-sm"
                                      onClick={() => updateActivityStatus(act.id, 'aprobada')}
                                    >
                                      ✓ Aprobar
                                    </button>
                                  )}
                                  {act.status === 'aprobada' && (
                                    <button
                                      type="button"
                                      className="btn btn-outline btn-sm"
                                      onClick={() => updateActivityStatus(act.id, 'pausada')}
                                    >
                                      Desaprobar / Pausar
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    className="btn btn-outline btn-sm"
                                    onClick={() => toggleActivityFeatured(act.id)}
                                  >
                                    {act.featured ? 'Quitar ★' : '★'}
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-sm story-delete-citizen-btn"
                                    onClick={() => deleteActivity(act.id)}
                                  >
                                    Eliminar
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: SITE CONTENT & VISIBILITY TABLES */}
            {adminTab === 'pagina' && (
              <div className="intranet-stack">
                {/* Stories Table */}
                <div className="intranet-card">
                  <h3>Tabla de Historias Ciudadanas ({citizenStories.length})</h3>
                  <div className="intranet-table-wrap">
                    <table className="intranet-table">
                      <thead>
                        <tr>
                          <th>Título</th>
                          <th>Autor</th>
                          <th>Comunidad</th>
                          <th>Temática</th>
                          <th>Acción</th>
                        </tr>
                      </thead>
                      <tbody>
                        {citizenStories.length === 0 ? (
                          <tr>
                            <td colSpan={5}>Aún no hay relatos ciudadanos publicados.</td>
                          </tr>
                        ) : (
                          citizenStories.map((st) => (
                            <tr key={st.id}>
                              <td><strong>{st.title}</strong></td>
                              <td>{st.author}</td>
                              <td>{st.community}</td>
                              <td>{st.theme}</td>
                              <td>
                                <button
                                  type="button"
                                  className="btn btn-sm story-delete-citizen-btn"
                                  onClick={() => deleteCitizenStory(st.id)}
                                >
                                  Eliminar
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Proposals Table */}
                <div className="intranet-card">
                  <h3>Tabla de Propuestas en Plataforma ({proposals.length})</h3>
                  <div className="intranet-table-wrap">
                    <table className="intranet-table">
                      <thead>
                        <tr>
                          <th>Propuesta</th>
                          <th>Pilar</th>
                          <th>Respaldos</th>
                          <th>Acción</th>
                        </tr>
                      </thead>
                      <tbody>
                        {proposals.map((prop) => (
                          <tr key={prop.id}>
                            <td><strong>{prop.title}</strong></td>
                            <td>{prop.pillar}</td>
                            <td>{prop.votes}</td>
                            <td>
                              <button
                                type="button"
                                className="btn btn-sm story-delete-citizen-btn"
                                onClick={() => deleteProposal(prop.id)}
                              >
                                Eliminar
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Site Sections & Config Table */}
                <div className="intranet-card">
                  <div className="intranet-card-head">
                    <h3>Tabla de Control de Secciones y Textos de la Web</h3>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={resetSiteConfig}
                    >
                      Restaurar Valores
                    </button>
                  </div>

                  <div className="intranet-table-wrap">
                    <table className="intranet-table">
                      <thead>
                        <tr>
                          <th>Sección / Configuración</th>
                          <th>Estado / Valor</th>
                          <th>Control</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><strong>Aviso Superior de Portada</strong></td>
                          <td>
                            <input
                              type="text"
                              className="form-control"
                              value={siteConfig.announcementText}
                              onChange={(e) =>
                                updateSiteConfig({ announcementText: e.target.value })
                              }
                            />
                          </td>
                          <td>
                            <label className="cms-section-toggle-item">
                              <input
                                type="checkbox"
                                checked={siteConfig.announcementEnabled}
                                onChange={(e) =>
                                  updateSiteConfig({ announcementEnabled: e.target.checked })
                                }
                              />
                              <span>{siteConfig.announcementEnabled ? 'Activo' : 'Oculto'}</span>
                            </label>
                          </td>
                        </tr>
                        <tr>
                          <td><strong>Etiqueta del Hero Principal</strong></td>
                          <td colSpan={2}>
                            <input
                              type="text"
                              className="form-control"
                              value={siteConfig.heroBadge}
                              onChange={(e) => updateSiteConfig({ heroBadge: e.target.value })}
                            />
                          </td>
                        </tr>
                        {SECTION_LABELS.map((sec) => {
                          const isVisible = siteConfig.visibleSections[sec.key] !== false;
                          return (
                            <tr key={sec.key}>
                              <td>{sec.label}</td>
                              <td>
                                <span className={`cms-status-pill ${isVisible ? 'aprobado' : 'pausada'}`}>
                                  {isVisible ? 'Visible en la web' : 'Oculta'}
                                </span>
                              </td>
                              <td>
                                <button
                                  type="button"
                                  className="btn btn-outline btn-sm"
                                  onClick={() => toggleSectionVisibility(sec.key)}
                                >
                                  {isVisible ? 'Ocultar' : 'Mostrar'}
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* End Gestión Web */}
              </div>
            )}

            {/* TAB 5: CREAR Y GESTIONAR CONTRASEÑAS DE ADMINISTRADORES */}
            {adminTab === 'admins' && (
              <div className="intranet-stack">
                {/* Create New Administrator Password */}
                <div className="intranet-card">
                  <div className="intranet-card-head">
                    <div>
                      <h3>Crear Contraseña para Nuevo Administrador</h3>
                      <p>
                        Como Administradora Única puedes crear, activar, suspender o eliminar contraseñas para otros administradores autorizados.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={handleGenerateAdminPassword}
                    >
                      🎲 Generar Clave Segura
                    </button>
                  </div>

                  {newAdminMsg && <p className="cms-card-hint">{newAdminMsg}</p>}

                  <form onSubmit={handleCreateAdminAccount} className="form-grid-two">
                    <div className="form-group">
                      <label>Nombre del Administrador(a) *</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Ej. María Gómez / Equipo Moderación"
                        value={newAdminForm.name}
                        onChange={(e) =>
                          setNewAdminForm((p) => ({ ...p, name: e.target.value }))
                        }
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Cargo / Rol asignado</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Ej. Co-Administrador / Verificador Legal"
                        value={newAdminForm.roleLabel}
                        onChange={(e) =>
                          setNewAdminForm((p) => ({ ...p, roleLabel: e.target.value }))
                        }
                      />
                    </div>
                    <div className="form-group full-width">
                      <label>Contraseña de acceso a la Intranet (mín. 6 caracteres) *</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Escribe la contraseña o pulsa 'Generar Clave Segura'"
                        value={newAdminForm.password}
                        onChange={(e) =>
                          setNewAdminForm((p) => ({ ...p, password: e.target.value }))
                        }
                        required
                      />
                    </div>
                    <div className="form-group full-width">
                      <button type="submit" className="btn btn-primary btn-sm">
                        + Crear Contraseña de Administrador
                      </button>
                    </div>
                  </form>
                </div>

                {/* Table of Administrators & Passwords */}
                <div className="intranet-card">
                  <div className="intranet-card-head">
                    <div>
                      <h3>Tabla de Administradores y Contraseñas Activas</h3>
                      <p>Control total de quién tiene acceso al panel de administración.</p>
                    </div>
                  </div>

                  <div className="intranet-table-wrap">
                    <table className="intranet-table">
                      <thead>
                        <tr>
                          <th>Administrador(a)</th>
                          <th>Cargo / Rol</th>
                          <th>Contraseña</th>
                          <th>Estado</th>
                          <th>Creada</th>
                          <th>Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><strong>Administradora Principal (Creadora)</strong></td>
                          <td>Control Total / Propietaria</td>
                          <td><em>Clave maestra privada</em></td>
                          <td>
                            <span className="cms-status-pill aprobado">Activa</span>
                          </td>
                          <td>Principal</td>
                          <td>
                            <span className="intranet-doc-badge">Protegida</span>
                          </td>
                        </tr>
                        {adminAccounts.length === 0 ? (
                          <tr>
                            <td colSpan={6}>
                              Aún no has creado contraseñas para administradores adicionales.
                            </td>
                          </tr>
                        ) : (
                          adminAccounts.map((acc) => (
                            <tr key={acc.id}>
                              <td><strong>{acc.name}</strong></td>
                              <td>{acc.roleLabel}</td>
                              <td>
                                <div className="intranet-table-actions">
                                  <code>
                                    {revealedAdminIds[acc.id] ? acc.password : '••••••••'}
                                  </code>
                                  <button
                                    type="button"
                                    className="btn btn-outline btn-sm intranet-doc-btn"
                                    onClick={() => toggleRevealAdminPass(acc.id)}
                                  >
                                    {revealedAdminIds[acc.id] ? 'Ocultar' : 'Ver'}
                                  </button>
                                </div>
                              </td>
                              <td>
                                <span className={`cms-status-pill ${acc.active ? 'aprobado' : 'rechazado'}`}>
                                  {acc.active ? 'Activa' : 'Suspendida'}
                                </span>
                              </td>
                              <td>{acc.createdAt}</td>
                              <td>
                                <div className="intranet-table-actions">
                                  <button
                                    type="button"
                                    className="btn btn-outline btn-sm"
                                    onClick={() => toggleAdminAccountStatus(acc.id)}
                                  >
                                    {acc.active ? 'Suspender' : 'Activar'}
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-sm story-delete-citizen-btn"
                                    onClick={() => deleteAdminAccount(acc.id)}
                                  >
                                    Eliminar
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =======================================================
            COORDINATOR INTRANET (VOLUNTEERS SHOWN AS MESSAGES IN TABLE)
           ======================================================= */}
        {cmsSession.role === 'coordinator' && activeCoordinator && (
          <div className="intranet-content">
            {/* Account Status Table */}
            <div className="intranet-card">
              <div className="intranet-table-wrap">
                <table className="intranet-table">
                  <thead>
                    <tr>
                      <th>Coordinador(a)</th>
                      <th>Organización</th>
                      <th>Provincia</th>
                      <th>Estado de Cuenta</th>
                      <th>Mensajes Nuevos</th>
                      <th>Mis Actividades</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>{activeCoordinator.name}</strong></td>
                      <td>{activeCoordinator.orgName}</td>
                      <td>{activeCoordinator.province}</td>
                      <td>
                        <span className={`cms-status-pill ${activeCoordinator.status}`}>
                          {statusLabel(activeCoordinator.status)}
                        </span>
                      </td>
                      <td><strong>{unreadMessagesCount}</strong> sin leer</td>
                      <td><strong>{myActivities.length}</strong></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {activeCoordinator.status !== 'aprobado' ? (
              <div className="cms-pending-lock-box">
                <IconAlertCircle size={26} />
                <div>
                  <h3>
                    {activeCoordinator.status === 'pendiente'
                      ? 'Tu cuenta de coordinador está pendiente de aprobación por la Administradora'
                      : 'Tu cuenta de coordinador fue desaprobada por la Administradora'}
                  </h3>
                  <p>
                    Solo las cuentas aprobadas por la Administradora en la Intranet pueden enviar actividades solidarias y recibir mensajes de ciudadanos asistentes.
                  </p>
                </div>
              </div>
            ) : (
              <>
                {/* Friendly 3-step visual guide for coordinators */}
                <div className="coord-guide-steps">
                  <div className="coord-guide-step">
                    <span className="coord-guide-num">1</span>
                    <div>
                      <strong>Publica tu actividad y sube tu foto</strong>
                      <span>Completa los datos y adjunta una foto real desde tu celular o PC.</span>
                    </div>
                  </div>
                  <div className="coord-guide-step">
                    <span className="coord-guide-num">2</span>
                    <div>
                      <strong>Aprobación rápida de Administradora</strong>
                      <span>Tu actividad entra en revisión y al aprobarse se publica en la web.</span>
                    </div>
                  </div>
                  <div className="coord-guide-step">
                    <span className="coord-guide-num">3</span>
                    <div>
                      <strong>Recibe voluntarios como mensajes</strong>
                      <span>Quienes se sumen aparecerán en "Mensajes de Voluntarios" listos para contactar.</span>
                    </div>
                  </div>
                </div>

                <div className="cms-admin-tabs">
                  <button
                    type="button"
                    className={`cms-admin-tab ${coordTab === 'publicar' ? 'active' : ''}`}
                    onClick={() => setCoordTab('publicar')}
                  >
                    ➕ Publicar Actividad y Foto
                  </button>
                  <button
                    type="button"
                    className={`cms-admin-tab ${coordTab === 'actividades' ? 'active' : ''}`}
                    onClick={() => setCoordTab('actividades')}
                  >
                    📋 Mis Actividades ({myActivities.length})
                  </button>
                  <button
                    type="button"
                    className={`cms-admin-tab ${coordTab === 'mensajes' ? 'active' : ''}`}
                    onClick={() => setCoordTab('mensajes')}
                  >
                    ✉️ Mensajes de Voluntarios ({myMessages.length}{unreadMessagesCount > 0 ? ` · ${unreadMessagesCount} nuevos` : ''})
                  </button>
                  <button
                    type="button"
                    className={`cms-admin-tab ${coordTab === 'credencial' ? 'active' : ''}`}
                    onClick={() => setCoordTab('credencial')}
                  >
                    🪪 Mi Credencial Digital
                  </button>
                </div>

                {/* COORDINATOR TAB 1: EASY PUBLISH WITH CUSTOM PHOTO + LIVE PREVIEW */}
                {coordTab === 'publicar' && (
                  <div className="intranet-card">
                    <div className="intranet-card-head">
                      <div>
                        <h3>
                          <IconSparkles size={18} /> Publicar Nueva Actividad Solidaria
                        </h3>
                        <p>
                          Llena estos campos sencillos y sube tu propia foto. A la derecha verás en vivo cómo aparecerá en la página web.
                        </p>
                      </div>
                    </div>

                    {coordNotice && (
                      <div className="stories-publish-toast" role="status">
                        <IconCheckCircle2 size={18} />
                        <span>{coordNotice}</span>
                      </div>
                    )}
                    {coordError && (
                      <div className="story-form-error" role="alert">
                        {coordError}
                      </div>
                    )}

                    <div className="coord-publish-layout">
                      <form onSubmit={handleCreateActivity}>
                        <div className="form-grid-two">
                          <div className="form-group full-width">
                            <label>1. ¿Cómo se llama tu actividad? *</label>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Ej. Jornada de Salud Mental y Arte Juvenil en Iquitos"
                              value={activityForm.title}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, title: e.target.value }))
                              }
                              required
                            />
                          </div>

                          <div className="form-group">
                            <label>2. Problemática que atiende *</label>
                            <select
                              className="form-control"
                              value={activityForm.topic}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, topic: e.target.value }))
                              }
                            >
                              {PROBLEM_TOPICS.map((t) => (
                                <option key={t} value={t}>{t}</option>
                              ))}
                            </select>
                          </div>

                          <div className="form-group">
                            <label>3. Lugar exacto (distrito / cuenca) *</label>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Ej. Plaza 28 de Julio, Iquitos (Maynas)"
                              value={activityForm.location}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, location: e.target.value }))
                              }
                              required
                            />
                          </div>

                          <div className="form-group">
                            <label>4. Fecha</label>
                            <input
                              type="date"
                              className="form-control"
                              value={activityForm.date}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, date: e.target.value }))
                              }
                            />
                          </div>

                          <div className="form-group">
                            <label>5. Hora</label>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Ej. 09:00 AM"
                              value={activityForm.time}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, time: e.target.value }))
                              }
                            />
                          </div>

                          <div className="form-group">
                            <label>6. Modalidad</label>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Ej. Presencial abierta a ciudadanos"
                              value={activityForm.modality}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, modality: e.target.value }))
                              }
                            />
                          </div>

                          <div className="form-group">
                            <label>7. Cupos disponibles</label>
                            <input
                              type="number"
                              min={5}
                              max={500}
                              className="form-control"
                              value={activityForm.slots}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, slots: e.target.value }))
                              }
                            />
                          </div>

                          <div className="form-group full-width">
                            <label>8. Explica qué harán y cómo pueden ayudar los ciudadanos *</label>
                            <textarea
                              rows={3}
                              className="form-control"
                              placeholder="Cuenta brevemente de qué trata la jornada, qué llevar y cómo pueden sumarse personas que no pertenecen a un voluntariado..."
                              value={activityForm.description}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, description: e.target.value }))
                              }
                              required
                            />
                          </div>
                        </div>

                        {/* Upload Own Photo */}
                        <div className="form-group full-width" style={{ marginTop: '12px' }}>
                          <label>9. Sube tu propia foto o afiche de la actividad (desde celular o PC)</label>
                          <div className="coord-upload-dropzone">
                            <input
                              type="file"
                              accept="image/*"
                              className="form-control legal-file-input"
                              onChange={handleActivityPhotoUpload}
                            />
                            {uploadingPhoto && <small>Optimizando imagen para publicar...</small>}
                            {activityForm.customImageUrl ? (
                              <div className="coord-upload-preview-row">
                                <img
                                  src={activityForm.customImageUrl}
                                  alt="Foto subida por coordinador"
                                  className="coord-upload-thumb"
                                />
                                <div>
                                  <strong>✓ Foto propia lista: {activityForm.customImageName || 'Imagen cargada'}</strong>
                                  <div>
                                    <button
                                      type="button"
                                      className="btn btn-outline btn-sm"
                                      style={{ marginTop: '6px' }}
                                      onClick={() =>
                                        setActivityForm((p) => ({
                                          ...p,
                                          customImageUrl: '',
                                          customImageName: '',
                                        }))
                                      }
                                    >
                                      Quitar foto propia
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <small>
                                Si aún no tienes foto propia, puedes elegir abajo una imagen referencial de Loreto:
                              </small>
                            )}
                          </div>
                        </div>

                        {!activityForm.customImageUrl && (
                          <div className="form-group full-width" style={{ marginTop: '10px' }}>
                            <div className="story-photo-picker">
                              {PHOTO_OPTIONS.map((p) => (
                                <button
                                  key={p.key}
                                  type="button"
                                  className={`story-photo-choice ${activityForm.imageKey === p.key ? 'active' : ''}`}
                                  onClick={() =>
                                    setActivityForm((prev) => ({ ...prev, imageKey: p.key }))
                                  }
                                >
                                  <img src={p.src} alt={p.label} />
                                  <span>{p.label}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        <div style={{ marginTop: '16px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                          <button type="submit" className="btn btn-primary">
                            🚀 Enviar Actividad para Aprobación
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => setCoordTab('actividades')}
                          >
                            Ver Mis Actividades ({myActivities.length})
                          </button>
                        </div>
                      </form>

                      {/* Live Preview Card */}
                      <aside className="coord-live-preview-box" aria-label="Vista previa de tu actividad">
                        <span className="coord-live-preview-kicker">👁️ VISTA PREVIA EN VIVO</span>
                        <div className="coord-preview-card">
                          <div className="coord-preview-media">
                            <img
                              src={activityForm.customImageUrl || getPhotoSrcByKey(activityForm.imageKey)}
                              alt="Vista previa de actividad"
                            />
                            <span className="activity-date-pill">
                              📅 {activityForm.date || 'Fecha'} · {activityForm.time || 'Hora'}
                            </span>
                          </div>
                          <div className="coord-preview-body">
                            <span className="story-tab-badge">{activityForm.topic}</span>
                            <h4>{activityForm.title.trim() || 'Título de tu actividad solidaria'}</h4>
                            <p>
                              {activityForm.description.trim() ||
                                'Aquí aparecerá la descripción de tu actividad para que los ciudadanos de Loreto se animen a participar.'}
                            </p>
                            <div className="coord-preview-meta">
                              <span>📍 {activityForm.location.trim() || 'Lugar o cuenca en Loreto'}</span>
                              <span>👥 {activityForm.slots || 30} cupos · {activityForm.modality}</span>
                              <span>🏢 {activeCoordinator.orgName}</span>
                            </div>
                          </div>
                        </div>
                      </aside>
                    </div>
                  </div>
                )}

                {/* COORDINATOR TAB 2: VOLUNTEER ATTENDANCE AS MESSAGES TABLE */}
                {coordTab === 'mensajes' && (
                  <div className="intranet-card">
                    <div className="intranet-card-head">
                      <div>
                        <h3>Bandeja de Mensajes — Voluntarios / Ciudadanos que Asisten a tus Actividades</h3>
                        <p>
                          Cada ciudadano que llena el formulario <em>"Asistir a la actividad"</em> aparece aquí como mensaje para que coordines con él en un clic.
                        </p>
                      </div>
                    </div>

                    <div className="intranet-table-wrap">
                      <table className="intranet-table">
                        <thead>
                          <tr>
                            <th>Estado</th>
                            <th>Voluntario / Remitente</th>
                            <th>Actividad</th>
                            <th>Mensaje</th>
                            <th>Distrito y Turno</th>
                            <th>Contacto</th>
                            <th>Fecha</th>
                            <th>Acciones</th>
                          </tr>
                        </thead>
                        <tbody>
                          {myMessages.length === 0 ? (
                            <tr>
                              <td colSpan={8}>
                                Aún no tienes mensajes de ciudadanos inscritos en tus actividades.
                              </td>
                            </tr>
                          ) : (
                            myMessages.map((msg) => (
                              <tr
                                key={msg.id}
                                className={msg.readByCoordinator ? '' : 'intranet-unread-row'}
                              >
                                <td>
                                  <span className={`cms-status-pill ${msg.readByCoordinator ? 'aprobado' : 'pendiente'}`}>
                                    {msg.readByCoordinator ? 'Leído' : 'Nuevo'}
                                  </span>
                                </td>
                                <td><strong>{msg.fullName}</strong></td>
                                <td>{getActivityTitle(msg.activityId)}</td>
                                <td className="intranet-msg-cell">
                                  <div className="coord-msg-bubble">"{msg.note}"</div>
                                </td>
                                <td>
                                  <div>{msg.district}</div>
                                  <small>{msg.availability || 'Horario completo'}</small>
                                </td>
                                <td><strong>{msg.contact}</strong></td>
                                <td>{msg.createdAt}</td>
                                <td>
                                  <div className="intranet-table-actions">
                                    <a
                                      href={getContactHref(msg.contact)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="btn btn-primary btn-sm"
                                    >
                                      💬 Contactar
                                    </a>
                                    <button
                                      type="button"
                                      className="btn btn-outline btn-sm"
                                      onClick={() => toggleSignupRead(msg.id)}
                                    >
                                      {msg.readByCoordinator ? 'Marcar nuevo' : '✓ Leído'}
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* COORDINATOR TAB 3: TRACK MY ACTIVITIES TABLE */}
                {coordTab === 'actividades' && (
                  <div className="intranet-card">
                    <div className="intranet-card-head">
                      <div>
                        <h3>Tabla de Actividades de tu Organización ({myActivities.length})</h3>
                        <p>Revisa el estado de aprobación de tus actividades y cuántos ciudadanos se han sumado.</p>
                      </div>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => setCoordTab('publicar')}
                      >
                        ➕ Publicar Nueva Actividad
                      </button>
                    </div>
                    <div className="intranet-table-wrap">
                      <table className="intranet-table">
                        <thead>
                          <tr>
                            <th>Actividad y Foto</th>
                            <th>Problemática</th>
                            <th>Fecha y Lugar</th>
                            <th>Voluntarios / Cupo</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                          </tr>
                        </thead>
                        <tbody>
                          {myActivities.length === 0 ? (
                            <tr>
                              <td colSpan={6}>
                                Aún no has publicado actividades solidarias. Pulsa <strong>"➕ Publicar Nueva Actividad"</strong> para enviar la primera con tu propia foto.
                              </td>
                            </tr>
                          ) : (
                            myActivities.map((act) => {
                              const count = activitySignups.filter(
                                (s) => s.activityId === act.id
                              ).length;
                              return (
                                <tr key={act.id}>
                                  <td>
                                    <div className="intranet-activity-title-cell">
                                      <img
                                        src={act.customImageUrl || getPhotoSrcByKey(act.imageKey)}
                                        alt={act.title}
                                        className="intranet-activity-thumb"
                                      />
                                      <strong>{act.title}</strong>
                                    </div>
                                  </td>
                                  <td>{act.topic}</td>
                                  <td>
                                    <div>{act.date} · {act.time}</div>
                                    <small>{act.location}</small>
                                  </td>
                                  <td>{count} / {act.slots}</td>
                                  <td>
                                    <span className={`cms-status-pill ${act.status}`}>
                                      {statusLabel(act.status)}
                                    </span>
                                  </td>
                                  <td>
                                    <div className="intranet-table-actions">
                                      {act.status === 'aprobada' && (
                                        <button
                                          type="button"
                                          className="btn btn-outline btn-sm"
                                          onClick={() => updateActivityStatus(act.id, 'pausada')}
                                        >
                                          Pausar
                                        </button>
                                      )}
                                      <button
                                        type="button"
                                        className="btn btn-sm story-delete-citizen-btn"
                                        onClick={() => deleteActivity(act.id)}
                                      >
                                        Retirar
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* COORDINATOR TAB 3: PERSONAL VERIFIED DIGITAL CREDENTIAL */}
                {coordTab === 'credencial' && (
                  <div className="intranet-card">
                    <div className="intranet-card-head">
                      <div>
                        <h3>Tu Credencial Digital Loretana Oficial (Verificada)</h3>
                        <p>
                          Entregada tras la aprobación de tu inscripción y enviada a <strong>{activeCoordinator.email}</strong>. Descárgala o imprímela en PDF para presentarla en tus jornadas.
                        </p>
                      </div>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => window.print()}
                      >
                        🖨️ Imprimir / Guardar PDF
                      </button>
                    </div>

                    <div style={{ maxWidth: '520px', margin: '10px auto' }}>
                      <div className="id-card-element id-card-pro">
                        <div className="id-card-pro-header">
                          <div className="id-pro-top-row">
                            <div className="id-pro-brand">
                              <span className="id-pro-emblem">
                                <IconShield size={18} />
                              </span>
                              <div>
                                <span className="id-pro-org-kicker">PLATAFORMA CÍVICA REGIONAL · LORETO, PERÚ</span>
                                <h4 className="id-pro-title">AMAZONÍA LORETANA CON DERECHOS</h4>
                              </div>
                            </div>
                            <span className="id-pro-status-pill is-verified">
                              ✓ VERIFICADO
                            </span>
                          </div>
                          <div className="id-pro-subbar">
                            <span>CREDENCIAL DIGITAL DE COORDINACIÓN Y VOLUNTARIADO</span>
                            <span className="id-pro-serial">ID: {getCredentialSerial(activeCoordinator)}</span>
                          </div>
                        </div>

                        <div className="id-card-pro-body">
                          <div className="id-pro-identity-col">
                            <div className="id-pro-monogram">
                              <span>{getInitials(activeCoordinator.name)}</span>
                              <span className="id-pro-verified-dot">
                                <IconAward size={14} />
                              </span>
                            </div>
                            <span className="id-pro-role-badge">Coordinador(a) Oficial</span>
                            <div className="id-pro-validity">
                              <span>VIGENCIA</span>
                              <strong>2026 – 2027</strong>
                            </div>
                          </div>

                          <div className="id-pro-details-col">
                            <div className="id-pro-field">
                              <span className="lbl">ORGANIZACIÓN / VOLUNTARIADO</span>
                              <strong className="val val-org">{activeCoordinator.orgName}</strong>
                            </div>
                            <div className="id-pro-field-grid">
                              <div className="id-pro-field">
                                <span className="lbl">COORDINADOR(A) TITULAR</span>
                                <span className="val">{activeCoordinator.name}</span>
                              </div>
                              <div className="id-pro-field">
                                <span className="lbl">ÁMBITO TERRITORIAL</span>
                                <span className="val">{activeCoordinator.province}</span>
                              </div>
                            </div>
                            <div className="id-pro-field">
                              <span className="lbl">LÍNEA PRINCIPAL DE SENSIBILIZACIÓN</span>
                              <span className="val accent">{activeCoordinator.focusArea || 'Derechos Humanos y Sensibilización'}</span>
                            </div>
                            <div className="id-pro-field">
                              <span className="lbl">ACREDITACIÓN LEGAL</span>
                              <span className="val val-legal">
                                {activeCoordinator.legalDocType || 'Documento legal verificado por la Administradora'}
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
                          <div className="id-pro-qr-box">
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
                            <small>{getCredentialSerial(activeCoordinator)}</small>
                          </div>

                          <div className="id-pro-sign-box">
                            <div className="id-pro-sign-line">Administración Red Loreto</div>
                            <small>Validación Digital • Amazonía Loretana con Derechos</small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
