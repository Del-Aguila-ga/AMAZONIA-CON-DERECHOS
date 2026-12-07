import React, { createContext, useContext, useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { INITIAL_YOUTH_ORGS, PROPOSALS_DATA } from '../data/platformData';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const CmsContext = createContext(null);

const KEYS = {
  orgs: 'amazonia_loretana_youth_orgs',
  coordinators: 'amazonia_cms_coordinators',
  activities: 'amazonia_cms_activities',
  signups: 'amazonia_cms_signups',
  stories: 'amazonia_loretana_citizen_stories',
  proposals: 'amazonia_cms_proposals',
  siteConfig: 'amazonia_cms_site_config',
  attendanceForm: 'amazonia_cms_attendance_form',
  session: 'amazonia_cms_session',
  adminSecret: 'amazonia_cms_admin_secret',
  adminAccounts: 'amazonia_cms_admin_accounts',
};

const generateCoordinatorAccessCode = (existingCodes = new Set()) => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let candidate = '';
  let attempts = 0;
  do {
    let partA = '';
    let partB = '';
    for (let i = 0; i < 4; i += 1) {
      partA += chars.charAt(Math.floor(Math.random() * chars.length));
      partB += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    candidate = `LOR-${partA}-${partB}`;
    attempts += 1;
  } while (existingCodes.has(candidate) && attempts < 100);
  return candidate;
};

const safeLoad = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

const safeSave = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // If localStorage quota is exceeded by large inline files, save records without raw base64 blobs
    try {
      if (Array.isArray(value)) {
        const compact = value.map((item) =>
          item && typeof item === 'object' && typeof item.legalDocFileData === 'string' && item.legalDocFileData.length > 250000
            ? { ...item, legalDocFileData: null }
            : item
        );
        localStorage.setItem(key, JSON.stringify(compact));
      }
    } catch {
      console.error(e);
    }
  }
};

export const SENSITIZATION_LINE_GROUPS = [
  {
    group: 'Salud y Bienestar',
    items: [
      'Salud Integral y Salud Mental',
      'Educación Sexual Integral (ESI)',
      'Salud Intercultural y Prevención de VIH / ITS',
      'Seguridad Alimentaria y Nutrición',
    ],
  },
  {
    group: 'Derechos Humanos y Protección',
    items: [
      'Derechos Humanos y Prevención de la Violencia',
      'Protección Infantil y Escolar',
      'Asesoría Legal y Acceso a la Justicia',
    ],
  },
  {
    group: 'Pobreza Multidimensional, Educación y Territorio',
    items: [
      'Pobreza Multidimensional y Oportunidades Juveniles',
      'Educación Intercultural y Continuidad Escolar',
      'Agua Segura, Saneamiento y Servicios Básicos',
      'Derechos Ambientales y Defensa del Territorio',
    ],
  },
];

export const ALL_SENSITIZATION_LINES = SENSITIZATION_LINE_GROUPS.flatMap((g) => g.items);

export const PROBLEM_TOPICS = [
  'Violencia Escolar y Protección Infantil',
  'Salud Integral y Salud Mental',
  'Educación Sexual Integral (ESI)',
  'Salud Intercultural y Prevención VIH/TARV',
  'Pobreza Multidimensional y Seguridad Alimentaria',
  'Agua Segura y Saneamiento Fluvial',
  'Asesoría Legal y Línea 100',
  'Educación Bilingüe y Residencias Seguras',
  'Derechos Ambientales y Territorio',
];

export const LEGAL_DOCUMENT_TYPES = [
  'Partida Registral SUNARP (Asociación Civil / ONG)',
  'Constancia de Registro Nacional de Voluntariado (MIMP)',
  'Resolución de Reconocimiento (Municipal / Regional / Universitaria)',
  'RUC Activo (SUNAT) de la Organización',
  'Acta de Constitución o Carta de Aval Institucional / Comunal',
];

const INITIAL_COORDINATORS = [
  {
    id: 'coord-1',
    name: 'Katsun Antunish',
    email: 'rejia.loreto@gmail.com',
    phone: '+51 965 412 890',
    orgId: 'org-1',
    orgName: 'Red Juvenil Indígena por la Amazonía (REJIA)',
    province: 'Datem del Marañón (San Lorenzo)',
    accessCode: 'LOR-RJ84-K2M9',
    legalDocType: 'Partida Registral SUNARP (Asociación Civil / ONG)',
    legalDocFileName: 'partida-sunarp-rejia.pdf',
    legalDocFileData: null,
    legalDocVerified: true,
    emailDispatchStatus: 'enviado',
    status: 'aprobado',
    createdAt: '2026-11-10',
  },
  {
    id: 'coord-2',
    name: 'Camila Rengifo Pinedo',
    email: 'loreto.derechos@unap.edu.pe',
    phone: '+51 965 890 124',
    orgId: 'org-3',
    orgName: 'Voluntariado Universitario Loreto con Derechos',
    province: 'Maynas (Iquitos)',
    accessCode: 'LOR-UN39-P7Q4',
    legalDocType: 'Resolución de Reconocimiento (Municipal / Regional / Universitaria)',
    legalDocFileName: 'resolucion-voluntariado-unap.pdf',
    legalDocFileData: null,
    legalDocVerified: true,
    emailDispatchStatus: 'enviado',
    status: 'aprobado',
    createdAt: '2026-11-12',
  },
  {
    id: 'coord-3',
    name: 'Marcos Curitima',
    email: 'guardianes.maranon@gmail.com',
    phone: '+51 978 123 456',
    orgId: 'org-4',
    orgName: 'Guardianes de la Cuenca del Marañón',
    province: 'Loreto (Nauta)',
    accessCode: 'LOR-GM62-W5T8',
    legalDocType: 'Constancia de Registro Nacional de Voluntariado (MIMP)',
    legalDocFileName: 'constancia-mimp-maranon.pdf',
    legalDocFileData: null,
    legalDocVerified: true,
    emailDispatchStatus: 'enviado',
    status: 'aprobado',
    createdAt: '2026-11-15',
  },
  {
    id: 'coord-4',
    name: 'Rosa Mashian (Solicitud)',
    email: 'alianza.cenepa@gmail.com',
    phone: '+51 948 310 211',
    orgId: 'org-pending-demo',
    orgName: 'Juventud Unida del Alto Cenepa',
    province: 'Condorcanqui (El Cenepa / Nieva)',
    accessCode: '',
    legalDocType: 'Acta de Constitución o Carta de Aval Institucional / Comunal',
    legalDocFileName: 'acta-aval-comunal-cenepa.pdf',
    legalDocFileData: null,
    legalDocVerified: false,
    emailDispatchStatus: 'pendiente',
    status: 'pendiente',
    createdAt: '2026-12-01',
  },
];

const DEMO_ACTIVITY_IDS = new Set(['act-1', 'act-2', 'act-3', 'act-4', 'act-5']);
const DEMO_SIGNUP_IDS = new Set(['sup-1', 'sup-2', 'sup-3']);

const INITIAL_ACTIVITIES = [];

const INITIAL_SIGNUPS = [];

export const DEFAULT_ATTENDANCE_FORM_CONFIG = {
  enabled: true,
  formTitle: 'Asistir a la Actividad Solidaria',
  formIntro:
    'No necesitas pertenecer a ningún voluntariado. Envía tus datos y un mensaje directo al coordinador encargado de esta jornada.',
  requireDistrict: true,
  showAvailability: true,
  messageLabel: 'Mensaje para el coordinador de la actividad (cómo te gustaría apoyar) *',
  submitLabel: 'Enviar Asistencia y Mensaje al Coordinador',
};

export const DEFAULT_SITE_CONFIG = {
  announcementEnabled: false,
  announcementText:
    'Convocatoria Abierta Loreto: organizaciones juveniles publican brigadas solidarias para toda la ciudadanía.',
  heroBadge: 'OBSERVATORIO DOCUMENTAL • REGIÓN LORETO, PERÚ',
  visibleSections: {
    galeria: true,
    pobreza: true,
    fuentes: true,
    condorcanqui: true,
    derechos: true,
    mapa: true,
    historias: true,
    ayuda: true,
    propuestas: true,
    actividades: true,
    voluntariado: true,
  },
};

export const ADMIN_ACCESS_CODE = '921845066';

export function CmsProvider({ children }) {
  const [organizations, setOrganizations] = useState(() => {
    const loaded = safeLoad(KEYS.orgs, INITIAL_YOUTH_ORGS);
    return Array.isArray(loaded)
      ? loaded.map((o) => ({ status: 'aprobado', ...o }))
      : INITIAL_YOUTH_ORGS.map((o) => ({ ...o, status: 'aprobado' }));
  });

  const [coordinators, setCoordinators] = useState(() => {
    const loaded = safeLoad(KEYS.coordinators, INITIAL_COORDINATORS);
    const list = Array.isArray(loaded) ? loaded : INITIAL_COORDINATORS;
    const usedCodes = new Set();
    return list.map((c) => {
      if (c.status === 'pendiente') {
        return {
          ...c,
          accessCode: c.accessCode === 'loreto2026' ? '' : c.accessCode || '',
        };
      }
      let code = c.accessCode || '';
      if (c.status === 'aprobado' && (!code || code === 'loreto2026' || usedCodes.has(code))) {
        code = generateCoordinatorAccessCode(usedCodes);
      }
      if (code) usedCodes.add(code);
      return { ...c, accessCode: code };
    });
  });
  const [activities, setActivities] = useState(() => {
    const loaded = safeLoad(KEYS.activities, INITIAL_ACTIVITIES);
    return Array.isArray(loaded)
      ? loaded.filter((a) => !DEMO_ACTIVITY_IDS.has(a.id))
      : [];
  });
  const [activitySignups, setActivitySignups] = useState(() => {
    const loaded = safeLoad(KEYS.signups, INITIAL_SIGNUPS);
    return Array.isArray(loaded)
      ? loaded.filter((s) => !DEMO_SIGNUP_IDS.has(s.id) && !DEMO_ACTIVITY_IDS.has(s.activityId))
      : [];
  });
  const [citizenStories, setCitizenStories] = useState(() => {
    const loaded = safeLoad(KEYS.stories, []);
    return Array.isArray(loaded) ? loaded : [];
  });
  const [proposals, setProposals] = useState(() => {
    const loaded = safeLoad(KEYS.proposals, PROPOSALS_DATA);
    return Array.isArray(loaded) && loaded.length > 0 ? loaded : PROPOSALS_DATA;
  });
  const [siteConfig, setSiteConfig] = useState(() => {
    const loaded = safeLoad(KEYS.siteConfig, DEFAULT_SITE_CONFIG);
    return {
      ...DEFAULT_SITE_CONFIG,
      ...loaded,
      visibleSections: {
        ...DEFAULT_SITE_CONFIG.visibleSections,
        ...(loaded?.visibleSections || {}),
      },
    };
  });

  const [attendanceFormConfig, setAttendanceFormConfig] = useState(() => ({
    ...DEFAULT_ATTENDANCE_FORM_CONFIG,
    ...safeLoad(KEYS.attendanceForm, DEFAULT_ATTENDANCE_FORM_CONFIG),
  }));

  const [cmsSession, setCmsSession] = useState(() =>
    safeLoad(KEYS.session, { role: 'guest', coordinatorId: null })
  );

  const [adminSecret, setAdminSecret] = useState(() => {
    const loaded = safeLoad(KEYS.adminSecret, ADMIN_ACCESS_CODE);
    return !loaded || loaded === 'admin-loreto-2026' ? ADMIN_ACCESS_CODE : loaded;
  });

  const [adminAccounts, setAdminAccounts] = useState(() => {
    const loaded = safeLoad(KEYS.adminAccounts, []);
    return Array.isArray(loaded) ? loaded : [];
  });

  // 'public' | 'intranet' (persisted so refresh doesn't kick user out of Intranet)
  const [viewMode, setViewMode] = useState(() => {
    const savedMode = safeLoad('amazonia_cms_view_mode', 'public');
    const savedSession = safeLoad(KEYS.session, { role: 'guest' });
    return savedMode === 'intranet' && savedSession?.role !== 'guest' ? 'intranet' : 'public';
  });
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  useEffect(() => safeSave('amazonia_cms_view_mode', viewMode), [viewMode]);

  // Supabase centralized sync status: 'local' | 'connecting' | 'connected' | 'error'
  const [cloudSyncStatus, setCloudSyncStatus] = useState(
    isSupabaseConfigured ? 'connecting' : 'local'
  );
  const cloudReadyRef = useRef(false);
  const isHydratingRef = useRef(false);
  const lastSentJsonRef = useRef({});

  const sanitizeForCloud = useCallback((data, stripAllLargeBlobs = false) => {
    const maxDataLen = stripAllLargeBlobs ? 0 : 700000;
    if (!Array.isArray(data)) return data;
    return data.map((item) => {
      if (!item || typeof item !== 'object') return item;
      if (typeof item.legalDocFileData === 'string') {
        if (
          item.legalDocFileData.startsWith('blob:') ||
          item.legalDocFileData.length > maxDataLen
        ) {
          item = { ...item, legalDocFileData: null };
        }
      }
      if (typeof item.customImageUrl === 'string') {
        if (
          item.customImageUrl.startsWith('blob:') ||
          item.customImageUrl.length > maxDataLen
        ) {
          item = { ...item, customImageUrl: '' };
        }
      }
      return item;
    });
  }, []);

  const pushKeyToCloud = useCallback(
    async (remoteKey, data) => {
      if (!isSupabaseConfigured || !supabase) return;
      if (!cloudReadyRef.current || isHydratingRef.current) return;

      const cleanData = sanitizeForCloud(data, false);
      let serialized = '';
      try {
        serialized = JSON.stringify(cleanData);
      } catch {
        return;
      }
      if (lastSentJsonRef.current[remoteKey] === serialized) return;
      lastSentJsonRef.current[remoteKey] = serialized;

      const { error } = await supabase
        .from('cms_store')
        .upsert({ key: remoteKey, data: cleanData }, { onConflict: 'key' });

      if (error) {
        // Fallback: retry with compact payload (without inline file blobs) so the record NEVER gets lost
        const compactData = sanitizeForCloud(data, true);
        const { error: retryErr } = await supabase
          .from('cms_store')
          .upsert({ key: remoteKey, data: compactData }, { onConflict: 'key' });
        if (retryErr) {
          console.error(`Supabase sync error [${remoteKey}]:`, retryErr.message);
          setCloudSyncStatus('error');
        } else {
          setCloudSyncStatus('connected');
        }
      } else {
        setCloudSyncStatus('connected');
      }
    },
    [sanitizeForCloud]
  );

  const appendItemToCloud = useCallback(
    async (remoteKey, newItem) => {
      if (!isSupabaseConfigured || !supabase || !newItem) return;
      try {
        const { data: row } = await supabase
          .from('cms_store')
          .select('data')
          .eq('key', remoteKey)
          .maybeSingle();

        const remoteArr = Array.isArray(row?.data) ? row.data : [];
        const cleanItem = sanitizeForCloud([newItem], false)[0];
        const merged = [
          cleanItem,
          ...remoteArr.filter((item) => item?.id !== cleanItem.id),
        ];

        const { error } = await supabase
          .from('cms_store')
          .upsert({ key: remoteKey, data: merged }, { onConflict: 'key' });

        if (error) {
          const compactItem = sanitizeForCloud([newItem], true)[0];
          const compactMerged = [
            compactItem,
            ...remoteArr.filter((item) => item?.id !== compactItem.id),
          ];
          const { error: retryErr } = await supabase
            .from('cms_store')
            .upsert({ key: remoteKey, data: compactMerged }, { onConflict: 'key' });
          if (!retryErr) setCloudSyncStatus('connected');
        } else {
          try {
            lastSentJsonRef.current[remoteKey] = JSON.stringify(merged);
          } catch {
            // ignore
          }
          setCloudSyncStatus('connected');
        }
      } catch (err) {
        console.error(`Supabase append error [${remoteKey}]:`, err);
      }
    },
    [sanitizeForCloud]
  );

  const applyRemoteKeyRef = useRef(null);

  const refreshFromCloud = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase || !applyRemoteKeyRef.current) return;
    const { data: rows, error } = await supabase
      .from('cms_store')
      .select('key, data');
    if (error) {
      setCloudSyncStatus('error');
      return;
    }
    (rows || []).forEach((row) => {
      applyRemoteKeyRef.current(row.key, row.data, true);
    });
    setCloudSyncStatus('connected');
  }, []);

  // Hydrate from Supabase on startup & subscribe to Realtime cross-device updates
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return undefined;

    let cancelled = false;

    const mergeById = (remoteArr, localArr) => {
      if (!Array.isArray(remoteArr)) return localArr;
      if (!Array.isArray(localArr) || localArr.length === 0) return remoteArr;
      const remoteIds = new Set(remoteArr.map((item) => item?.id).filter(Boolean));
      const localOnly = localArr.filter((item) => item?.id && !remoteIds.has(item.id));
      return [...localOnly, ...remoteArr];
    };

    const applyRemoteKey = (remoteKey, remoteData, mergeLocal = false) => {
      if (remoteData === undefined || remoteData === null) return;
      let serialized = '';
      try {
        serialized = JSON.stringify(remoteData);
      } catch {
        return;
      }
      if (!mergeLocal && lastSentJsonRef.current[remoteKey] === serialized) return;
      lastSentJsonRef.current[remoteKey] = serialized;

      isHydratingRef.current = true;
      try {
        switch (remoteKey) {
          case 'orgs':
            if (Array.isArray(remoteData)) {
              setOrganizations((prev) => (mergeLocal ? mergeById(remoteData, prev) : remoteData));
            }
            break;
          case 'coordinators':
            if (Array.isArray(remoteData)) {
              setCoordinators((prev) => (mergeLocal ? mergeById(remoteData, prev) : remoteData));
            }
            break;
          case 'activities':
            if (Array.isArray(remoteData)) {
              const cleanRemote = remoteData.filter((a) => !DEMO_ACTIVITY_IDS.has(a.id));
              setActivities((prev) => (mergeLocal ? mergeById(cleanRemote, prev) : cleanRemote));
            }
            break;
          case 'signups':
            if (Array.isArray(remoteData)) {
              const cleanRemote = remoteData.filter(
                (s) => !DEMO_SIGNUP_IDS.has(s.id) && !DEMO_ACTIVITY_IDS.has(s.activityId)
              );
              setActivitySignups((prev) => (mergeLocal ? mergeById(cleanRemote, prev) : cleanRemote));
            }
            break;
          case 'stories':
            if (Array.isArray(remoteData)) {
              setCitizenStories((prev) => (mergeLocal ? mergeById(remoteData, prev) : remoteData));
            }
            break;
          case 'proposals':
            if (Array.isArray(remoteData) && remoteData.length > 0) {
              setProposals((prev) => (mergeLocal ? mergeById(remoteData, prev) : remoteData));
            }
            break;
          case 'siteConfig':
            if (typeof remoteData === 'object') {
              setSiteConfig({
                ...DEFAULT_SITE_CONFIG,
                ...remoteData,
                visibleSections: {
                  ...DEFAULT_SITE_CONFIG.visibleSections,
                  ...(remoteData?.visibleSections || {}),
                },
              });
            }
            break;
          case 'attendanceForm':
            if (typeof remoteData === 'object') {
              setAttendanceFormConfig({
                ...DEFAULT_ATTENDANCE_FORM_CONFIG,
                ...remoteData,
              });
            }
            break;
          case 'adminAccounts':
            if (Array.isArray(remoteData)) {
              setAdminAccounts((prev) => (mergeLocal ? mergeById(remoteData, prev) : remoteData));
            }
            break;
          default:
            break;
        }
      } finally {
        setTimeout(() => {
          isHydratingRef.current = false;
        }, 0);
      }
    };

    applyRemoteKeyRef.current = applyRemoteKey;

    const hydrate = async () => {
      setCloudSyncStatus('connecting');
      const { data: rows, error } = await supabase
        .from('cms_store')
        .select('key, data');

      if (cancelled) return;
      if (error) {
        console.error('Supabase initial load error:', error.message);
        setCloudSyncStatus('error');
        cloudReadyRef.current = false;
        return;
      }

      const foundKeys = new Set();
      (rows || []).forEach((row) => {
        foundKeys.add(row.key);
        applyRemoteKey(row.key, row.data, true);
      });

      // Seed missing keys into centralized DB on very first connection
      const initialEntries = [
        ['orgs', organizations],
        ['coordinators', coordinators],
        ['activities', activities],
        ['signups', activitySignups],
        ['stories', citizenStories],
        ['proposals', proposals],
        ['siteConfig', siteConfig],
        ['attendanceForm', attendanceFormConfig],
        ['adminAccounts', adminAccounts],
      ];

      const toSeed = initialEntries
        .filter(([k]) => !foundKeys.has(k))
        .map(([k, val]) => {
          try {
            lastSentJsonRef.current[k] = JSON.stringify(val);
          } catch {
            // ignore
          }
          return { key: k, data: val };
        });

      if (toSeed.length > 0) {
        await supabase.from('cms_store').upsert(toSeed, { onConflict: 'key' });
      }

      if (!cancelled) {
        cloudReadyRef.current = true;
        setCloudSyncStatus('connected');
      }
    };

    hydrate();

    const channel = supabase
      .channel('amazonia-cms-store-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'cms_store' },
        (payload) => {
          if (payload?.new?.key) {
            applyRemoteKey(payload.new.key, payload.new.data);
          }
        }
      )
      .subscribe();

    const pollTimer = setInterval(() => {
      refreshFromCloud();
    }, 8000);

    return () => {
      cancelled = true;
      clearInterval(pollTimer);
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cross-tab instant sync on the same browser (works even in local mode)
  useEffect(() => {
    const onStorage = (e) => {
      if (!e.key || !e.newValue) return;
      try {
        const parsed = JSON.parse(e.newValue);
        if (e.key === KEYS.orgs && Array.isArray(parsed)) setOrganizations(parsed);
        if (e.key === KEYS.coordinators && Array.isArray(parsed)) setCoordinators(parsed);
        if (e.key === KEYS.activities && Array.isArray(parsed)) setActivities(parsed);
        if (e.key === KEYS.signups && Array.isArray(parsed)) setActivitySignups(parsed);
        if (e.key === KEYS.stories && Array.isArray(parsed)) setCitizenStories(parsed);
        if (e.key === KEYS.proposals && Array.isArray(parsed)) setProposals(parsed);
        if (e.key === KEYS.adminAccounts && Array.isArray(parsed)) setAdminAccounts(parsed);
      } catch {
        // ignore malformed storage event
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Sync persistence (localStorage cache + Supabase centralized DB)
  useEffect(() => {
    safeSave(KEYS.orgs, organizations);
    pushKeyToCloud('orgs', organizations);
  }, [organizations, pushKeyToCloud]);

  useEffect(() => {
    safeSave(KEYS.coordinators, coordinators);
    pushKeyToCloud('coordinators', coordinators);
  }, [coordinators, pushKeyToCloud]);

  useEffect(() => {
    safeSave(KEYS.activities, activities);
    pushKeyToCloud('activities', activities);
  }, [activities, pushKeyToCloud]);

  useEffect(() => {
    safeSave(KEYS.signups, activitySignups);
    pushKeyToCloud('signups', activitySignups);
  }, [activitySignups, pushKeyToCloud]);

  useEffect(() => {
    safeSave(KEYS.stories, citizenStories);
    pushKeyToCloud('stories', citizenStories);
  }, [citizenStories, pushKeyToCloud]);

  useEffect(() => {
    safeSave(KEYS.proposals, proposals);
    pushKeyToCloud('proposals', proposals);
  }, [proposals, pushKeyToCloud]);

  useEffect(() => {
    safeSave(KEYS.siteConfig, siteConfig);
    pushKeyToCloud('siteConfig', siteConfig);
  }, [siteConfig, pushKeyToCloud]);

  useEffect(() => {
    safeSave(KEYS.attendanceForm, attendanceFormConfig);
    pushKeyToCloud('attendanceForm', attendanceFormConfig);
  }, [attendanceFormConfig, pushKeyToCloud]);

  useEffect(() => safeSave(KEYS.session, cmsSession), [cmsSession]);
  useEffect(() => safeSave(KEYS.adminSecret, adminSecret), [adminSecret]);

  useEffect(() => {
    safeSave(KEYS.adminAccounts, adminAccounts);
    pushKeyToCloud('adminAccounts', adminAccounts);
  }, [adminAccounts, pushKeyToCloud]);

  const activeCoordinator = useMemo(
    () => coordinators.find((c) => c.id === cmsSession.coordinatorId) || null,
    [coordinators, cmsSession.coordinatorId]
  );

  const openCmsLogin = () => {
    if (cmsSession.role !== 'guest') {
      setViewMode('intranet');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setLoginModalOpen(true);
  };

  const closeCmsLogin = () => setLoginModalOpen(false);

  const enterIntranet = () => {
    setLoginModalOpen(false);
    setViewMode('intranet');
    refreshFromCloud();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const exitIntranet = () => {
    setViewMode('public');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auth actions
  const loginAsAdmin = (code) => {
    const cleanCode = code.trim();
    if (cleanCode === adminSecret) {
      setCmsSession({
        role: 'admin',
        coordinatorId: null,
        adminName: 'Administradora Principal',
        isOwnerAdmin: true,
      });
      enterIntranet();
      return { ok: true };
    }
    const matchedAdmin = adminAccounts.find(
      (acc) => acc.active && acc.password === cleanCode
    );
    if (matchedAdmin) {
      setCmsSession({
        role: 'admin',
        coordinatorId: null,
        adminName: matchedAdmin.name,
        isOwnerAdmin: false,
      });
      enterIntranet();
      return { ok: true };
    }
    return { ok: false, error: 'Clave privada de Administradora incorrecta o cuenta suspendida.' };
  };

  const updateAdminSecret = (currentCode, nextCode) => {
    if (currentCode.trim() !== adminSecret) {
      return { ok: false, error: 'La clave actual no coincide.' };
    }
    if (nextCode.trim().length < 6) {
      return { ok: false, error: 'La nueva clave debe tener al menos 6 caracteres.' };
    }
    setAdminSecret(nextCode.trim());
    return { ok: true };
  };

  const createAdminAccount = ({ name, roleLabel, password }) => {
    const cleanName = (name || '').trim();
    const cleanPass = (password || '').trim();
    if (cleanName.length < 2) {
      return { ok: false, error: 'Ingresa el nombre del administrador(a).' };
    }
    if (cleanPass.length < 6) {
      return { ok: false, error: 'La contraseña debe tener al menos 6 caracteres.' };
    }
    if (
      cleanPass === adminSecret ||
      adminAccounts.some((acc) => acc.password === cleanPass)
    ) {
      return { ok: false, error: 'Esa contraseña ya está en uso por otro administrador.' };
    }
    const newAccount = {
      id: `adm-${Date.now()}`,
      name: cleanName,
      roleLabel: (roleLabel || '').trim() || 'Co-Administrador(a)',
      password: cleanPass,
      active: true,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setAdminAccounts((prev) => [newAccount, ...prev]);
    return { ok: true, account: newAccount };
  };

  const toggleAdminAccountStatus = (accountId) => {
    setAdminAccounts((prev) =>
      prev.map((acc) =>
        acc.id === accountId ? { ...acc, active: !acc.active } : acc
      )
    );
  };

  const deleteAdminAccount = (accountId) => {
    setAdminAccounts((prev) => prev.filter((acc) => acc.id !== accountId));
  };

  const loginAsCoordinator = (email, accessCode) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanCode = accessCode.trim();
    const byEmail = coordinators.find(
      (c) => c.email.toLowerCase() === cleanEmail
    );
    if (!byEmail) {
      return {
        ok: false,
        error: 'No existe un coordinador registrado con ese correo.',
      };
    }
    if (byEmail.status !== 'aprobado' || !byEmail.accessCode) {
      return {
        ok: false,
        error:
          byEmail.status === 'rechazado'
            ? 'Tu solicitud fue desaprobada tras la revisión del documento legal.'
            : 'Tu documento legal aún está en verificación. Recibirás tu clave por correo al ser aprobado.',
      };
    }
    if (byEmail.accessCode !== cleanCode) {
      return {
        ok: false,
        error: 'La clave de coordinador enviada a tu correo no coincide.',
      };
    }
    setCmsSession({ role: 'coordinator', coordinatorId: byEmail.id });
    enterIntranet();
    return { ok: true, coordinator: byEmail };
  };

  const quickLoginCoordinator = (coordinatorId) => {
    const exists = coordinators.find((c) => c.id === coordinatorId);
    if (!exists) return;
    setCmsSession({ role: 'coordinator', coordinatorId });
    enterIntranet();
  };

  const logoutCms = () => {
    setCmsSession({ role: 'guest', coordinatorId: null });
    setViewMode('public');
  };

  // Register Youth Org + automatically create coordinator account (pending legal doc verification)
  const registerOrganizationWithCoordinator = (orgPayload) => {
    const orgId = `org-${Date.now()}`;
    const newOrg = {
      id: orgId,
      name: orgPayload.name,
      type: orgPayload.type,
      leader: orgPayload.leader,
      email: orgPayload.email,
      phone: orgPayload.phone || '+51 900 000 000',
      province: orgPayload.province,
      focusArea: orgPayload.focusArea,
      membersCount: parseInt(orgPayload.membersCount, 10) || 1,
      description:
        orgPayload.description ||
        'Comprometidos con la sensibilización y defensa de los derechos humanos en Loreto.',
      legalDocType: orgPayload.legalDocType || LEGAL_DOCUMENT_TYPES[0],
      legalDocFileName: orgPayload.legalDocFileName || '',
      legalDocFileSizeKb: orgPayload.legalDocFileSizeKb || null,
      legalDocFileData: orgPayload.legalDocFileData || null,
      legalDocFilterStatus: orgPayload.legalDocFilterStatus || 'pre_verificado',
      verified: false,
      status: 'pendiente',
      badges: ['Defensoría Juvenil Loreto', 'En Filtro Legal'],
    };

    const coordId = `coord-${Date.now()}`;
    const newCoordinator = {
      id: coordId,
      name: orgPayload.leader,
      email: orgPayload.email,
      phone: orgPayload.phone || '+51 900 000 000',
      orgId,
      orgName: orgPayload.name,
      province: orgPayload.province,
      focusArea: orgPayload.focusArea,
      legalDocType: orgPayload.legalDocType || LEGAL_DOCUMENT_TYPES[0],
      legalDocFileName: orgPayload.legalDocFileName || '',
      legalDocFileSizeKb: orgPayload.legalDocFileSizeKb || null,
      legalDocFileData: orgPayload.legalDocFileData || null,
      legalDocFilterStatus: orgPayload.legalDocFilterStatus || 'pre_verificado',
      legalDocVerified: false,
      accessCode: '',
      emailDispatchStatus: 'pendiente',
      emailDispatchedAt: null,
      status: 'pendiente',
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setOrganizations((prev) => [newOrg, ...prev]);
    setCoordinators((prev) => [newCoordinator, ...prev]);
    // Atomic read-merge-upsert to Supabase so this request ALWAYS reaches the Admin Intranet
    appendItemToCloud('orgs', newOrg);
    appendItemToCloud('coordinators', newCoordinator);
    return { org: newOrg, coordinator: newCoordinator };
  };

  // Coordinator application directly from CMS Portal
  const applyAsCoordinator = (payload) => {
    const cleanEmail = payload.email.trim().toLowerCase();
    if (coordinators.some((c) => c.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: 'Ya existe una solicitud o cuenta registrada con ese correo.' };
    }
    const result = registerOrganizationWithCoordinator(
      {
        name: payload.orgName.trim(),
        type: payload.type || 'Organización Juvenil Loretana',
        leader: payload.name.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim(),
        province: payload.province,
        focusArea: payload.focusArea || 'Sensibilización en Derechos Humanos y Ley 30364',
        membersCount: payload.membersCount || 10,
        description: payload.description?.trim() || '',
      },
      payload.accessCode
    );
    setCmsSession({ role: 'coordinator', coordinatorId: result.coordinator.id });
    return { ok: true, ...result };
  };

  // Admin: verify legal doc, approve/reject coordinators & auto-generate/dispatch coordinator key
  const updateCoordinatorStatus = (coordinatorId, nextStatus) => {
    const target = coordinators.find((c) => c.id === coordinatorId);
    if (!target) return null;

    const usedCodes = new Set([
      adminSecret,
      ...adminAccounts.map((a) => a.password),
      ...coordinators.map((c) => c.accessCode).filter(Boolean),
    ]);

    const generatedCode =
      nextStatus === 'aprobado'
        ? target.accessCode && target.accessCode !== 'loreto2026'
          ? target.accessCode
          : generateCoordinatorAccessCode(usedCodes)
        : target.accessCode || '';
    const today = new Date().toISOString().slice(0, 10);

    setCoordinators((prev) =>
      prev.map((c) =>
        c.id === coordinatorId
          ? {
              ...c,
              status: nextStatus,
              accessCode: generatedCode,
              legalDocVerified: nextStatus === 'aprobado',
              legalDocFilterStatus:
                nextStatus === 'aprobado'
                  ? 'verificado_admin'
                  : nextStatus === 'rechazado'
                  ? 'rechazado'
                  : 'pre_verificado',
              emailDispatchStatus:
                nextStatus === 'aprobado' ? 'enviado' : c.emailDispatchStatus || 'pendiente',
              emailDispatchedAt:
                nextStatus === 'aprobado' ? today : c.emailDispatchedAt || null,
            }
          : c
      )
    );
    if (target?.orgId) {
      setOrganizations((prev) =>
        prev.map((o) =>
          o.id === target.orgId
            ? {
                ...o,
                status: nextStatus === 'aprobado' ? 'aprobado' : nextStatus,
                verified: nextStatus === 'aprobado',
                legalDocFilterStatus:
                  nextStatus === 'aprobado' ? 'verificado_admin' : nextStatus,
                badges:
                  nextStatus === 'aprobado'
                    ? ['Defensoría Juvenil Loreto', 'Documento Legal Verificado', 'Aprobado CMS']
                    : ['Revisión CMS'],
              }
            : o
        )
      );
    }
    return {
      coordinator: { ...target, status: nextStatus, accessCode: generatedCode },
      generatedCode,
    };
  };

  const deleteCoordinator = (coordinatorId) => {
    setCoordinators((prev) => prev.filter((c) => c.id !== coordinatorId));
    if (cmsSession.coordinatorId === coordinatorId) {
      setCmsSession({ role: 'guest', coordinatorId: null });
    }
  };

  const deleteOrganization = (orgId) => {
    setOrganizations((prev) => prev.filter((o) => o.id !== orgId));
  };

  const approveOrganizationDirect = (orgId) => {
    setOrganizations((prev) =>
      prev.map((o) =>
        o.id === orgId
          ? {
              ...o,
              status: 'aprobado',
              verified: true,
              badges: ['Defensoría Juvenil Loreto', 'Aprobado CMS', 'Amazonía Loretana'],
            }
          : o
      )
    );
    setCoordinators((prev) =>
      prev.map((c) => (c.orgId === orgId ? { ...c, status: 'aprobado' } : c))
    );
  };

  // Coordinator creates solidarity activity -> waits for Admin approval unless created directly by Admin
  const createActivity = (activityData, coordinatorOverride = null) => {
    const coord = coordinatorOverride || activeCoordinator;
    const isAdminCreating = cmsSession.role === 'admin' && !coordinatorOverride;

    if (!coord && !isAdminCreating) {
      return { ok: false, error: 'Debes iniciar sesión como vocero/coordinador aprobado o administradora.' };
    }
    if (coord && coord.status !== 'aprobado' && !isAdminCreating) {
      return {
        ok: false,
        error: 'Tu cuenta de vocero/coordinador aún espera aceptación de la Administradora.',
      };
    }

    const newActivity = {
      id: `act-${Date.now()}`,
      title: activityData.title.trim(),
      topic: activityData.topic,
      description: activityData.description.trim(),
      date: activityData.date,
      time: activityData.time || '09:00 AM',
      location: activityData.location.trim(),
      modality: activityData.modality || 'Presencial abierto',
      slots: Math.max(5, parseInt(activityData.slots, 10) || 25),
      imageKey: activityData.imageKey || 'belen',
      customImageUrl: activityData.customImageUrl || '',
      customImageName: activityData.customImageName || '',
      orgId: coord?.orgId || 'admin-red',
      orgName: coord?.orgName || 'Administración General Amazonía',
      coordinatorId: coord?.id || 'admin',
      coordinatorName: coord?.name || 'Administradora General',
      status: isAdminCreating ? 'aprobada' : 'pendiente',
      featured: Boolean(isAdminCreating && activityData.featured),
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setActivities((prev) => [newActivity, ...prev]);
    appendItemToCloud('activities', newActivity);
    return { ok: true, activity: newActivity };
  };

  const updateActivityStatus = (activityId, status) => {
    setActivities((prev) =>
      prev.map((a) => (a.id === activityId ? { ...a, status } : a))
    );
  };

  const toggleActivityFeatured = (activityId) => {
    setActivities((prev) =>
      prev.map((a) => (a.id === activityId ? { ...a, featured: !a.featured } : a))
    );
  };

  const deleteActivity = (activityId) => {
    setActivities((prev) => prev.filter((a) => a.id !== activityId));
    setActivitySignups((prev) => prev.filter((s) => s.activityId !== activityId));
  };

  // Public Citizen / Volunteer submits attendance form -> stored as message for activity Coordinator & Admin table
  const joinActivityAsCitizen = (activityId, participant) => {
    const cleanName = participant.fullName.trim();
    const cleanContact = participant.contact.trim();
    if (!cleanName || !cleanContact) {
      return { ok: false, error: 'Ingresa tu nombre y un teléfono o correo para coordinar.' };
    }

    const exists = activitySignups.some(
      (s) =>
        s.activityId === activityId &&
        s.contact.trim().toLowerCase() === cleanContact.toLowerCase()
    );
    if (exists) {
      return {
        ok: false,
        error: 'Este contacto ya envió su solicitud de asistencia a esta actividad.',
      };
    }

    const newSignup = {
      id: `sup-${Date.now()}`,
      activityId,
      fullName: cleanName,
      contact: cleanContact,
      district: participant.district?.trim() || 'Loreto',
      availability: participant.availability?.trim() || 'Horario completo',
      note:
        participant.note?.trim() ||
        'Hola coordinador/a, deseo sumarme como voluntario/a ciudadano a esta actividad.',
      readByCoordinator: false,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setActivitySignups((prev) => [newSignup, ...prev]);
    appendItemToCloud('signups', newSignup);
    return { ok: true, signup: newSignup };
  };

  const toggleSignupRead = (signupId) => {
    setActivitySignups((prev) =>
      prev.map((s) =>
        s.id === signupId ? { ...s, readByCoordinator: !s.readByCoordinator } : s
      )
    );
  };

  const leaveActivitySignup = (signupId) => {
    setActivitySignups((prev) => prev.filter((s) => s.id !== signupId));
  };

  const updateAttendanceFormConfig = (patch) => {
    setAttendanceFormConfig((prev) => ({ ...prev, ...patch }));
  };

  const resetAttendanceFormConfig = () => {
    setAttendanceFormConfig(DEFAULT_ATTENDANCE_FORM_CONFIG);
  };

  // Citizen Stories CRUD (used by StoriesSection + Admin)
  const addCitizenStory = (newStory) => {
    setCitizenStories((prev) => [newStory, ...prev]);
    appendItemToCloud('stories', newStory);
  };

  const deleteCitizenStory = (storyId) => {
    setCitizenStories((prev) => prev.filter((s) => s.id !== storyId));
  };

  // Proposals CRUD (used by ProposalsSection + Admin)
  const addProposal = (newProp) => {
    setProposals((prev) => [newProp, ...prev]);
    appendItemToCloud('proposals', newProp);
  };

  const voteProposal = (propId) => {
    setProposals((prev) =>
      prev.map((p) => (p.id === propId ? { ...p, votes: p.votes + 1 } : p))
    );
  };

  const deleteProposal = (propId) => {
    setProposals((prev) => prev.filter((p) => p.id !== propId));
  };

  // Site Config updates (Admin)
  const updateSiteConfig = (patch) => {
    setSiteConfig((prev) => ({
      ...prev,
      ...patch,
      visibleSections: {
        ...prev.visibleSections,
        ...(patch.visibleSections || {}),
      },
    }));
  };

  const toggleSectionVisibility = (sectionKey) => {
    setSiteConfig((prev) => ({
      ...prev,
      visibleSections: {
        ...prev.visibleSections,
        [sectionKey]: !prev.visibleSections[sectionKey],
      },
    }));
  };

  const resetSiteConfig = () => {
    setSiteConfig(DEFAULT_SITE_CONFIG);
  };

  const value = {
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
    viewMode,
    loginModalOpen,
    openCmsLogin,
    closeCmsLogin,
    enterIntranet,
    exitIntranet,
    loginAsAdmin,
    updateAdminSecret,
    createAdminAccount,
    toggleAdminAccountStatus,
    deleteAdminAccount,
    loginAsCoordinator,
    quickLoginCoordinator,
    logoutCms,
    registerOrganizationWithCoordinator,
    applyAsCoordinator,
    updateCoordinatorStatus,
    deleteCoordinator,
    deleteOrganization,
    approveOrganizationDirect,
    createActivity,
    updateActivityStatus,
    toggleActivityFeatured,
    deleteActivity,
    joinActivityAsCitizen,
    toggleSignupRead,
    leaveActivitySignup,
    updateAttendanceFormConfig,
    resetAttendanceFormConfig,
    addCitizenStory,
    deleteCitizenStory,
    addProposal,
    voteProposal,
    deleteProposal,
    updateSiteConfig,
    toggleSectionVisibility,
    resetSiteConfig,
  };

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms debe usarse dentro de CmsProvider');
  }
  return ctx;
}
