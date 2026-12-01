// Datos integrales y rigurosos para la plataforma "Amazonía con Derechos"
// Pobreza multidimensional en Loreto y la crisis en Condorcanqui (Awajún y Wampís)

export const OFFICIAL_SOURCES = [
  {
    institution: "INEI - Instituto Nacional de Estadística e Informática",
    report: "Informe Técnico: Evolución de la Pobreza Monetaria y Multidimensional en el Perú (ENAHO)",
    scope: "Pobreza multidimensional rural en Loreto (81.2%) y pobreza monetaria departamental (39.8%)."
  },
  {
    institution: "INEI - ENDES (Encuesta Demográfica y de Salud Familiar)",
    report: "Resultados de Salud Materno Infantil y Estado Nutricional en Loreto",
    scope: "Tasa de anemia infantil en menores de 3 años en Loreto (61.3%)."
  },
  {
    institution: "SUNASS y Programa Nacional de Saneamiento Rural (PNSR)",
    report: "Diagnóstico de Acceso a Servicios de Agua y Saneamiento en la Amazonía",
    scope: "Población rural loretana sin acceso a red pública de agua potable (84.7%)."
  },
  {
    institution: "Defensoría del Pueblo del Perú",
    report: "Informe de Supervisión sobre Denuncias de Violencia Sexual contra Escolares en la UGEL Condorcanqui",
    scope: "+524 denuncias registradas de abusos sistemáticos en residencias escolares rurales."
  },
  {
    institution: "MINSA - Centro Nacional de Epidemiología (CDC Perú)",
    report: "Boletín Epidemiológico Nacional: Vigilancia Epidemiológica del VIH en Comunidades Nativas",
    scope: "Incidencia de VIH en cuencas del Marañón, Nieva y Cenepa (+1,200 diagnosticados)."
  }
];

export const MULTIDIMENSIONAL_POVERTY = {
  general: {
    title: "¿Por qué la pobreza en Loreto va más allá del dinero?",
    description: 
      "Medir la pobreza únicamente por el ingreso monetario (si una persona gana más o menos de S/ 446 al mes) oculta la verdadera catástrofe en la Amazonía peruana. La Pobreza Multidimensional mide la privación directa de derechos fundamentales: no tener agua limpia, no contar con postas médicas equipadas, no tener medicinas para el VIH, sufrir violencia impune y la ausencia de justicia intercultural.",
    nationalMonetaryRate: "29.0%",
    loretoMonetaryRate: "39.8%",
    loretoMultidimensionalRate: "62.4%",
    ruralLoretoMultidimensionalRate: "81.2%",
    source: "INEI - Encuesta Nacional de Hogares (ENAHO) / Informe Técnico de Pobreza",
  },
  dimensions: [
    {
      id: "salud",
      name: "Salud, Nutrición y Epidemias Ocultas",
      icon: "HeartPulse",
      color: "#b91c1c",
      stat: "61.3%",
      statLabel: "de niñas y niños menores de 3 años padecen anemia en Loreto",
      source: "Fuente oficial: INEI - Encuesta Demográfica y de Salud Familiar (ENDES)",
      details: [
        "Desabastecimiento crónico de tratamientos antirretrovirales (TARV) para el VIH en cuencas amazónicas.",
        "Postas de salud clasificadas como I-1 o I-2: sin médicos especialistas, sin luz continua y sin cadena de frío para vacunas.",
        "Tiempo promedio para llegar a un hospital provincial: entre 8 y 24 horas en bote o deslizador.",
        "Desnutrición crónica infantil supera el 24% en comunidades nativas de Loreto y Amazonas."
      ]
    },
    {
      id: "agua",
      name: "Agua Segura, Saneamiento y Ambiente",
      icon: "Droplets",
      color: "#0b4f5c",
      stat: "84.7%",
      statLabel: "de la población rural amazónica consume agua sin tratamiento de red pública",
      source: "Fuente oficial: SUNASS / Programa Nacional de Saneamiento Rural (PNSR)",
      details: [
        "Familias enteras recolectan agua directamente de ríos y cochas contaminados por derrames de hidrocarburos y minería ilegal.",
        "En comunidades indígenas, solo el 5.2% cuenta con servicios higiénicos o alcantarillado adecuado.",
        "Enfermedades diarreicas agudas y parasitosis son causas recurrentes de muerte evitable en la infancia.",
        "Impacto acumulativo del cambio climático y sequías fluviales extremas que aíslan comunidades enteras."
      ]
    },
    {
      id: "violencia",
      name: "Protección, Género y Justicia Intercultural",
      icon: "ShieldAlert",
      color: "#9a3412",
      stat: "+500",
      statLabel: "casos denunciados de agresiones sexuales a niñas y adolescentes escolares en Condorcanqui",
      source: "Fuente oficial: Defensoría del Pueblo / Informe UGEL Condorcanqui",
      details: [
        "Inexistencia de Fiscalías Especializadas y Centros Emergencia Mujer (CEM) permanentes en las comunidades más alejadas.",
        "Barreras lingüísticas críticas: falta de traductores e intérpretes judiciales en lenguas Awajún, Wampís, Kukama y Kichwa.",
        "Impunidad sistemática: docentes denunciados trasladados a otras instituciones en lugar de ser separados y procesados penalmente.",
        "Normalización de la violencia patriarcal bajo el falso pretexto de 'prácticas culturales'."
      ]
    },
    {
      id: "educacion",
      name: "Educación Pertinente y Segura",
      icon: "BookOpen",
      color: "#b45309",
      stat: "43.2%",
      statLabel: "de deserción escolar en adolescentes indígenas debido a embarazo temprano y violencia",
      source: "Fuente oficial: Ministerio de Educación (MINEDU - ESCALE) / MCLCP",
      details: [
        "Carencia de residencias escolares con condiciones dignas y protocolos de protección contra agresores.",
        "Falta de docentes bilingües certificados con formación en derechos humanos y enfoque de género.",
        "Déficit severo de conectividad a internet e infraestructura educativa básica (aulas sin ventilación ni agua).",
        "Material educativo descontextualizado que no responde a la cosmovisión ni a la lengua materna."
      ]
    },
    {
      id: "conectividad",
      name: "Aislamiento Geográfico y Telecomunicaciones",
      icon: "Radio",
      color: "#0b4654",
      stat: "91%",
      statLabel: "de comunidades originarias en cuencas de Loreto no tienen señal telefónica ni internet",
      source: "Fuente oficial: MTC - Pronatel / Diagnóstico Territorial Loreto",
      details: [
        "Imposibilidad de realizar llamadas de auxilio a la Línea 100 o solicitar evacuaciones aeromédicas a tiempo.",
        "El transporte depende exclusivamente del combustible fluvial, con costos prohibitivos para las familias en situación de extrema pobreza.",
        "Retraso de semanas en el envío de pruebas de laboratorio y diagnósticos médicos hacia Iquitos o Chachapoyas."
      ]
    }
  ]
};

export const CONDORCANQUI_CASE = {
  title: "Caso Emblemático: Condorcanqui y la Emergencia Awajún y Wampís",
  subtitle: "La deuda histórica del Estado con la niñez indígena en la frontera Amazonas - Loreto",
  summary: 
    "En la provincia de Condorcanqui (Amazonas), limítrofe con el Datem del Marañón en Loreto, se destapó una de las mayores crisis de derechos humanos de la historia reciente de nuestro país: más de 500 denuncias de abusos sexuales cometidos sistemáticamente contra niñas y adolescentes Awajún y Wampís por parte de profesores y directivos en residencias escolares rurales, provocando una alarmante cadena de embarazos infantiles forzados e infecciones por VIH.",
  keyMetrics: [
    { value: "+524", label: "Denuncias documentadas en UGEL Condorcanqui desde 2010", source: "Fuente: Defensoría del Pueblo" },
    { value: "48%", label: "De casos de VIH en la provincia corresponden a mujeres y adolescentes", source: "Fuente: CDC Perú / MINSA" },
    { value: "0", label: "Fiscalías bilingües de emergencia permanentes en comunidades del Cenepa y Nieva", source: "Fuente: Ministerio Público" },
    { value: "93%", label: "De las comunidades sin acceso rápido a Profilaxis Post-Exposición (PEP)", source: "Fuente: DIRESA / MINSA" }
  ],
  chronology: [
    {
      year: "2010 - 2023",
      title: "Décadas de denuncias ignoradas en las UGEL",
      desc: "Madres de familia y líderes comunales de las cuencas de los ríos Cenepa, Santiago y Nieva reportaron abusos reiterados por docentes foráneos y locales en albergues escolares. Gran parte de los expedientes fueron archivados o prescribieron."
    },
    {
      year: "Mayo 2024",
      title: "La voz de Rosemary Pioc y las mujeres Awajún rompe el silencio",
      desc: "Rosemary Pioc, presidenta del Consejo de Mujeres Awajún, denunció a nivel nacional la tragedia de las niñas contagiadas con VIH y obligadas a maternar en soledad, destapando la inacción cómplice del Ministerio de Educación y Salud."
    },
    {
      year: "Junio 2024",
      title: "Indignación nacional e intervenciones gubernamentales tardías",
      desc: "Tras declaraciones insensibles de autoridades que intentaron justificar los abusos como 'prácticas culturales', la sociedad civil y pueblos indígenas exigieron declaratoria de emergencia, comisiones investigadoras y destitución de agresores."
    },
    {
      year: "Actualidad",
      title: "La urgencia de justicia, reparación integral y TARV continuo",
      desc: "Las víctimas y sus familias aún exigen reparaciones integrales, dotación permanente de medicamentos antirretrovirales, psicólogos que hablen su lengua materna y cámaras Gesell móviles en Nieva y cuencas aledañas."
    }
  ],
  communityDemands: [
    "Destitución definitiva e inhabilitación permanente de todo docente implicado en violencia sexual, sin posibilidad de traslado.",
    "Instalación de centros de distribución de Tratamiento Antirretroviral (TARV) y pruebas rápidas en cada centro poblado cabecera de cuenca.",
    "Presencia de personal de salud femenino e intérpretes de lenguas Awajún y Wampís para atención sin revictimización.",
    "Protección estatal urgente para lideresas y madres denunciantes que sufren amenazas en sus territorios.",
    "Reparación civil integral para las niñas sobrevivientes y apoyo alimentario y escolar para sus hijos e hijas."
  ]
};

export const PROVINCES_DATA = [
  {
    id: "condorcanqui",
    name: "Condorcanqui (Amazonas)",
    region: "Amazonas",
    pobrezaMultidimensional: 88.4,
    sinAguaPotable: 86.2,
    anemiaInfantil: 58.9,
    vihAlarm: "Crítica (+1,200 diagnosticados en cuenca)",
    embarazoAdolescente: "34.8%",
    pueblos: ["Awajún", "Wampís"],
    vias: "Fluvial (Ríos Nieva, Marañón, Cenepa, Santiago)",
    situacion: "Epicentro de la crisis de residencias escolares, desabastecimiento de TARV y falta de justicia bilingüe.",
    prioridad: "Emergencia Humanitaria"
  },
  {
    id: "datem",
    name: "Datem del Marañón",
    region: "Loreto",
    pobrezaMultidimensional: 84.1,
    sinAguaPotable: 89.7,
    anemiaInfantil: 65.4,
    vihAlarm: "Muy Alta (Riesgo severo en comunidades Kandoshi y Shapra)",
    embarazoAdolescente: "36.2%",
    pueblos: ["Awajún", "Wampís", "Kandoshi", "Shapra", "Achuar", "Shawii"],
    vias: "Fluvial (Ríos Marañón, Pastaza, Morona)",
    situacion: "Zonas con alta prevalencia de hepatitis B y VIH sin tratamiento oportuno. Comunidades a 3 días de navegación de San Lorenzo.",
    prioridad: "Muy Alta"
  },
  {
    id: "maynas",
    name: "Maynas (Iquitos)",
    region: "Loreto",
    pobrezaMultidimensional: 52.3,
    sinAguaPotable: 44.5,
    anemiaInfantil: 56.8,
    vihAlarm: "Alta concentración urbana y periurbana",
    embarazoAdolescente: "24.1%",
    pueblos: ["Kukama Kukamiria", "Kichwa", "Urbano Mestizo"],
    vias: "Fluvial y Aérea (Iquitos es una isla biológica sin carretera nacional)",
    situacion: "Belén y periferias viven sobre ríos contaminados. Los hospitales centrales están saturados y carecen de especialistas permanentes.",
    prioridad: "Alta"
  },
  {
    id: "alto-amazonas",
    name: "Alto Amazonas (Yurimaguas)",
    region: "Loreto",
    pobrezaMultidimensional: 66.8,
    sinAguaPotable: 68.3,
    anemiaInfantil: 59.2,
    vihAlarm: "Moderada a Alta",
    embarazoAdolescente: "29.7%",
    pueblos: ["Shawii", "Kukama", "Kichwa"],
    vias: "Terrestre (hacia Tarapoto) y Fluvial (río Huallaga)",
    situacion: "Punto de tránsito migratorio. Comunidades del distrito de Balsapuerto enfrentan desnutrición infantil y falta de postas.",
    prioridad: "Alta"
  },
  {
    id: "loreto-nauta",
    name: "Loreto (Nauta)",
    region: "Loreto",
    pobrezaMultidimensional: 77.5,
    sinAguaPotable: 81.0,
    anemiaInfantil: 63.1,
    vihAlarm: "Alta en confluencia del Marañón y Ucayali",
    embarazoAdolescente: "31.5%",
    pueblos: ["Kukama Kukamiria", "Urarina"],
    vias: "Fluvial y Carretera Iquitos-Nauta",
    situacion: "Comunidades ribereñas Kukama han ganado históricamente demandas judiciales por reconocimiento del río Marañón como sujeto de derechos.",
    prioridad: "Alta"
  },
  {
    id: "mariscal-ramon-castilla",
    name: "Mariscal Ramón Castilla (Caballococha)",
    region: "Loreto",
    pobrezaMultidimensional: 79.2,
    sinAguaPotable: 83.4,
    anemiaInfantil: 62.0,
    vihAlarm: "Muy Alta (Zona de triple frontera Perú-Colombia-Brasil)",
    embarazoAdolescente: "33.9%",
    pueblos: ["Ticuna", "Yagua", "Bora"],
    vias: "Fluvial (Río Amazonas hacia Leticia / Tabatinga)",
    situacion: "Riesgos extremos por trata de personas, narcotráfico y vulnerabilidad de menores de edad en frontera.",
    prioridad: "Emergencia Fronteriza"
  },
  {
    id: "requena",
    name: "Requena",
    region: "Loreto",
    pobrezaMultidimensional: 76.8,
    sinAguaPotable: 82.5,
    anemiaInfantil: 64.7,
    vihAlarm: "Alta en cuencas de los ríos Tapiche y Blanco",
    embarazoAdolescente: "32.1%",
    pueblos: ["Matsés", "Kukama"],
    vias: "Fluvial (Río Ucayali y Tapiche)",
    situacion: "El pueblo Matsés resiste en frontera con Brasil frente a la tala ilegal y la falta de puestos de salud en cabeceras de cuenca.",
    prioridad: "Alta"
  },
  {
    id: "ucayali-contamana",
    name: "Ucayali (Contamana)",
    region: "Loreto",
    pobrezaMultidimensional: 71.4,
    sinAguaPotable: 76.9,
    anemiaInfantil: 58.4,
    vihAlarm: "Moderada a Alta",
    embarazoAdolescente: "28.3%",
    pueblos: ["Shipibo-Konibo", "Asháninka"],
    vias: "Fluvial (Río Ucayali)",
    situacion: "Gran aislamiento fluvial y falta de especialistas en salud mental y ginecología.",
    prioridad: "Media - Alta"
  },
  {
    id: "putumayo",
    name: "Putumayo (San Antonio del Estrecho)",
    region: "Loreto",
    pobrezaMultidimensional: 82.7,
    sinAguaPotable: 88.1,
    anemiaInfantil: 66.8,
    vihAlarm: "Alta (Aislamiento fronterizo con Colombia)",
    embarazoAdolescente: "35.0%",
    pueblos: ["Secoya", "Murui-Muinani", "Kichwa"],
    vias: "Fluvial (Río Putumayo) y Vuelos cívicos escasos",
    situacion: "Provincia más septentrional del país. Un traslado médico a Iquitos puede tardar días o semanas por falta de combustible o avionetas.",
    prioridad: "Emergencia Fronteriza"
  }
];

export const RIGHTS_DIRECTORY = [
  {
    id: "violencia-sexual",
    category: "Protección ante Violencia Sexual y Género",
    title: "Derecho a una Vida Libre de Violencia (Ley N° 30364)",
    tag: "Urgente / Ley Peruana",
    content: 
      "Nadie, bajo ningún motivo ni pretexto cultural o jerárquico, tiene derecho a tocar tu cuerpo sin tu consentimiento ni a forzarte a relaciones sexuales. La violencia sexual es un delito penal que no prescribe en agravio de menores.",
    rules: [
      "No necesitas huellas visibles de golpes para presentar una denuncia.",
      "Las declaraciones de la niña o adolescente deben ser tomadas en una sola sesión en Cámara Gesell para no revictimizar.",
      "Las instituciones educativas tienen la obligación de separar al agresor en un plazo máximo de 24 horas tras la queja o reporte.",
      "Tienes derecho a medidas de protección inmediatas dictadas por el juez de familia (orden de alejamiento y custodia segura)."
    ],
    helplines: ["Línea 100 (Gratuita 24/7)", "Centros Emergencia Mujer (CEM)", "DEMUNA de tu municipalidad"]
  },
  {
    id: "salud-vih",
    category: "Salud Integral, Prevención y VIH",
    title: "Acceso Gratuito a Pruebas, Profilaxis (PEP) y Tratamiento de VIH",
    tag: "Salud y Vida",
    content: 
      "En el Perú, la Ley N° 26626 garantiza que la atención del VIH es gratuita e integral. Todo establecimiento de salud del MINSA debe brindar tratamiento oportuno y confidencial.",
    rules: [
      "Kit de emergencia para víctimas de violencia sexual: Si fuiste violentada, dentro de las 72 horas tienes derecho al kit de emergencia (Anticoncepción Oral de Emergencia y Profilaxis Post Exposición - PEP contra el VIH).",
      "Confidencialidad absoluta: El personal médico tiene prohibido revelar tu diagnóstico ante terceras personas.",
      "El Tratamiento Antirretroviral (TARV) es 100% gratuito proporcionado por el Estado peruano.",
      "Ninguna posta puede negar la atención por no contar con DNI o por hablar únicamente lengua originaria."
    ],
    helplines: ["Línea 113 Salud (Opción 4)", "Postas y Hospitales MINSA", "Estrategia Sanitaria de Prevención del VIH"]
  },
  {
    id: "pueblos-indigenas",
    category: "Pueblos Originarios y Consulta Previa",
    title: "Derechos Colectivos de los Pueblos Indígenas (Convenio 169 OIT)",
    tag: "Constitución y Tratados",
    content: 
      "Las comunidades indígenas Awajún, Wampís, Kukama, Kichwa y todas las etnias amazónicas son titulares de derechos colectivos consagrados en la Constitución y tratados internacionales.",
    rules: [
      "Derecho a intérpretes y traductores públicos en procesos policiales, fiscales y médicos.",
      "Derecho a una Educación Intercultural Bilingüe (EIB) de calidad que preserve la lengua materna.",
      "Derecho al territorio ancestral y a ser consultados de forma previa, libre e informada ante cualquier actividad extractiva o proyecto en sus tierras.",
      "Las prácticas de justicia comunal jamás pueden vulnerar los derechos humanos fundamentales de niñas, niños y mujeres."
    ],
    helplines: ["Defensoría del Pueblo (0800-15170)", "AIDESEP / ORPIO", "Viceministerio de Interculturalidad"]
  },
  {
    id: "ninez-educacion",
    category: "Niñez y Adolescencia",
    title: "Derecho a una Escuela y Residencia Segura",
    tag: "Protección Infantil",
    content: 
      "Las residencias escolares y albergues estudiantiles deben ser espacios de protección y desarrollo, nunca lugares de cautiverio o riesgo para la integridad de los menores.",
    rules: [
      "Prohibición estricta de que docentes o personal administrativo duerman en los mismos dormitorios de las alumnas.",
      "Obligación del director y docentes de denunciar penalmente cualquier sospecha de abuso o acoso escolar.",
      "Derecho de las estudiantes madres o embarazadas a no ser expulsadas ni discriminadas de la escuela.",
      "Derecho a recibir Educación Sexual Integral (ESI) científica, laica y con pertinencia cultural."
    ],
    helplines: ["Portal SíseVe (Minedu) www.siseve.pe", "DEMUNA", "Defensoría del Niño y Adolescente"]
  }
];

export const STORIES_DATA = [
  {
    id: "madres-cenepa",
    title: "La resistencia de las Madres del Cenepa",
    community: "Comunidad Nativa de Kusu Kubaim, El Cenepa",
    people: "Pueblo Awajún",
    author: "Testimonio colectivo de lideresas comunales",
    quote: "Nos dijeron que calláramos para no 'perjudicar la carrera' de los profesores. Pero el cuerpo de nuestras hijas no es moneda de cambio. Si el Estado no viaja hasta aquí a hacer justicia, nosotras levantaremos la voz en el mundo entero.",
    narrative: 
      "Durante más de una década, los reclamos de las madres awajún llegaban a las oficinas de la UGEL Nieva solo para acumular polvo en expedientes que terminaban en prescripción. La distancia fluvial de hasta dos días y la falta de dinero para pagar canoas a motor convertían cada trámite en una odisea imposible. Gracias a la unión comunal, hoy las madres vigilan las escuelas y han creado rondas de protección comunitaria para cuidar los albergues femeninos.",
    theme: "Justicia e Impunidad",
    impact: "+150 familias organizadas en comités de vigilancia escolar comunitaria"
  },
  {
    id: "travesia-maranon",
    title: "Catorce horas por el río para una dosis de TARV",
    community: "Bajo Marañón, Loreto",
    people: "Pueblo Kukama Kukamiria",
    author: "Relato de 'Elena' (nombre protegido)",
    quote: "Cada tres meses debo juntar 180 soles de gasolina para ir a Nauta por las pastillas. Si el río está seco por la sequía, la lancha no pasa y me quedo sin medicina. El VIH no espera, pero el Estado siempre llega tarde.",
    narrative: 
      "Elena fue diagnosticada hace 4 años tras una cesárea de emergencia. En su comunidad no hay médico ni refrigeración. Cuando la carga de medicamentos no llega a la posta I-1, las personas con VIH deben empeñar sus cosechas de yuca y plátano para costear el combustible hacia la ciudad. Elena no pide caridad; exige que las brigadas médicas fluviales viajen de forma fija y no solo en época electoral.",
    theme: "Salud y Descentralización",
    impact: "Exigencia de botiquines TARV en postas I-2 de cuencas remotas"
  },
  {
    id: "liderazgo-joven",
    title: "Voces Jóvenes que no se rinden",
    community: "San Lorenzo, Datem del Marañón",
    people: "Juventudes Shawii y Wampís",
    author: "Katsun y Shajian, promotores juveniles",
    quote: "Nos decían que los jóvenes no debíamos hablar de sexualidad porque era tabú. Hoy traducimos los derechos humanos a nuestras canciones y obras de teatro en nuestra propia lengua para que ningún hermano vuelva a ser engañado.",
    narrative: 
      "En San Lorenzo, un grupo de 40 jóvenes wampís y shawii formaron brigadas comunitarias que visitan colegios rurales para explicar qué es el consentimiento, cómo prevenir el VIH y qué hacer si un profesor o autoridad intenta acosarlos. Con megáfonos, folletos ilustrados y podcasts locales transmitidos por altoparlantes comunales, han logrado que más de 800 estudiantes conozcan por primera vez las rutas de auxilio de la Línea 100.",
    theme: "Acción Juvenil y Prevención",
    impact: "+800 adolescentes sensibilizados en 12 colegios de frontera"
  }
];

export const HELP_DIRECTORIES = [
  {
    id: "linea100",
    name: "Línea 100 - Emergencia Violencia de Género",
    entity: "Ministerio de la Mujer y Poblaciones Vulnerables (MIMP)",
    scope: "Nacional / Gratuito desde cualquier celular o teléfono público",
    phone: "100",
    type: "Emergencia 24/7",
    color: "#b91c1c",
    description: "Atención telefónica confidencial y gratuita las 24 horas para casos de violencia física, psicológica o sexual. Cuentan con derivación inmediata a comisarías y CEM.",
    languages: "Castellano, Quechua, Aimara (en proceso de integración de lenguas amazónicas)",
    actions: ["Llamar al 100", "Derivación a CEM itinerante", "Orientación psicológica urgente"]
  },
  {
    id: "defensoria",
    name: "Defensoría del Pueblo - Módulos Loreto y Amazonas",
    entity: "Defensoría del Pueblo del Perú",
    scope: "Iquitos, Yurimaguas, Chachapoyas y Nieva",
    phone: "0800-15170",
    localPhone: "(065) 23-4038 (Iquitos) / (041) 47-7128 (Nieva)",
    type: "Defensa Legal y DDHH",
    color: "#0e6070",
    description: "Supervisan la actuación del Estado, la correcta atención de las denuncias de violencia escolar, abastecimiento de medicamentos en postas y fiscalización de UGELs.",
    languages: "Castellano, Awajún, Wampís (con comisionados interculturales)",
    actions: ["Quejas contra UGEL o postas", "Acompañamiento a denunciantes", "Medidas cautelares"]
  },
  {
    id: "minsa-113",
    name: "Línea 113 Salud - Información de VIH y Tratamiento",
    entity: "Ministerio de Salud (MINSA)",
    scope: "Nacional / Gratuito",
    phone: "113 (Opción 4)",
    type: "Salud y VIH",
    color: "#0b4654",
    description: "Orientación médica confidencial sobre lugares donde obtener pruebas rápidas de VIH, abastecimiento de antirretrovirales (TARV) y Profilaxis Post-Exposición (PEP).",
    languages: "Castellano",
    actions: ["Localización de puntos TARV", "Emergencia PEP (dentro de 72h)", "Consultas de ITS"]
  },
  {
    id: "cem-loreto",
    name: "Centro Emergencia Mujer (CEM) Comisaría Iquitos y Nauta",
    entity: "Programa Nacional Aurora",
    scope: "Loreto (Maynas, Nauta, Yurimaguas)",
    phone: "(065) 22-3839",
    type: "Atención Presencial y Legal",
    color: "#9a3412",
    description: "Brinda asesoría legal gratuita, patrocinio ante juzgados, contención psicológica y apoyo de trabajadoras sociales a mujeres y niños víctimas de agresión.",
    languages: "Castellano y lenguas locales",
    actions: ["Patrocinio legal gratuito", "Solicitud de medidas de protección", "Acompañamiento a cámara Gesell"]
  },
  {
    id: "aidesep-orpio",
    name: "ORPIO / AIDESEP - Organizaciones Indígenas de Base",
    entity: "Organización Regional de Pueblos Indígenas del Oriente",
    scope: "Cuencas de Loreto (Representa a 31 federaciones indígenas)",
    phone: "(065) 22-3490",
    type: "Defensa Territorial e Indígena",
    color: "#1b4d3e",
    description: "Acompaña a las federaciones locales en denuncias de vulneración de derechos colectivos, contaminación de ríos y agresiones a mujeres indígenas.",
    languages: "Awajún, Wampís, Kukama, Kichwa, Tikuna, Matsés, Achuar",
    actions: ["Respaldo de federaciones indígenas", "Alertas tempranas", "Denuncia internacional"]
  },
  {
    id: "consejo-awajun",
    name: "Consejo de Mujeres Awajún y Wampís (Santa María de Nieva)",
    entity: "Organización Autónoma de Lideresas Indígenas",
    scope: "Condorcanqui y cuenca del Marañón",
    phone: "Vía Radiofonía Comunal y Nieva",
    type: "Apoyo Comunitario y Vigilancia",
    color: "#c85a32",
    description: "Red de madres y lideresas que asisten a víctimas de agresiones en residencias escolares, albergándolas y canalizando sus reclamos ante las autoridades.",
    languages: "Awajún y Wampís fluidos",
    actions: ["Red de protección comunitaria", "Acompañamiento en lengua materna", "Acogida solidaria"]
  }
];

export const PROPOSALS_DATA = [
  {
    id: "prop-1",
    title: "1. Brigadas Fluviales Permanentes de Salud Integral y TARV",
    summary: 
      "Implementar una flota de embarcaciones hospitalarias que recorran de manera continua y mensual las cuencas de los ríos Nieva, Cenepa, Santiago, Pastaza y Marañón, asegurando pruebas de VIH, antirretrovirales, ginecólogos y psicólogos con pertinencia intercultural.",
    pillar: "Salud y Vida",
    votes: 428,
    status: "Prioridad Urgente",
    impact: "Beneficiará a más de 120,000 habitantes en más de 400 comunidades sin posta equipada."
  },
  {
    id: "prop-2",
    title: "2. Cero Impunidad: Ley de Expulsión Definitiva y Registro de Agresores",
    summary: 
      "Modificar la normativa docente para que cualquier denuncia fundamentada de agresión o acoso sexual en colegios o albergues implique separación inmediata del cargo sin goce de haber y sin traslado a otra comunidad amazónica.",
    pillar: "Justicia y Educación",
    votes: 562,
    status: "Exigencia Legislativa",
    impact: "Evitará que docentes agresores sigan abusando de menores en otras comunidades olvidadas."
  },
  {
    id: "prop-3",
    title: "3. Red de Residencias Escolares Dignas y Seguras",
    summary: 
      "Reestructurar todos los albergues estudiantiles rurales con financiamiento del Estado: dormitorios separados y vigilados por madres cuidadoras de la comunidad, alimentación nutritiva con pertinencia cultural y protocolos estrictos de salvaguarda infantil.",
    pillar: "Protección a la Infancia",
    votes: 389,
    status: "En Agenda",
    impact: "Garantizará que miles de niñas no tengan que arriesgar su vida ni su cuerpo por estudiar secundaria."
  },
  {
    id: "prop-4",
    title: "4. Agua Segura mediante Plantas de Tratamiento Flotantes y Comunitarias",
    summary: 
      "Instalar sistemas solares de purificación de agua comunitaria en cabeceras de cuenca para erradicar el consumo directo de agua de río contaminada, reduciendo drásticamente la anemia y diarreas mortales en menores de 5 años.",
    pillar: "Servicios Básicos",
    votes: 341,
    status: "Propuesta Técnica",
    impact: "Reducción estimada del 50% en parasitosis infantil y mejora directa en la calidad de vida."
  },
  {
    id: "prop-5",
    title: "5. Justicia Bilingüe: Fiscalías Itinerantes y Cámaras Gesell Móviles",
    summary: 
      "Crear unidades móviles del Ministerio Público equipadas con cámaras Gesell portátiles y peritos que hablen lenguas originarias (Awajún, Wampís, Kukama), garantizando que las víctimas no tengan que viajar días enteros ni pagar para acceder a la justicia.",
    pillar: "Acceso a la Justicia",
    votes: 497,
    status: "En Debate",
    impact: "Fin de la prescripción de casos por barreras de transporte y lenguaje."
  },
  {
    id: "prop-6",
    title: "6. Financiamiento Directo y Acreditación a Voluntariados Juveniles",
    summary: 
      "Crear un fondo estatal y de cooperación descentralizado para dotar de materiales, movilidad y certificación a colectivos y organizaciones juveniles locales que recorren comunidades educando en derechos humanos y prevención.",
    pillar: "Juventudes y Participación",
    votes: 512,
    status: "Convocatoria Activa",
    impact: "Capacitará a más de 5,000 líderes juveniles como defensores territoriales de la infancia."
  }
];

export const INITIAL_YOUTH_ORGS = [
  {
    id: "org-1",
    name: "Red Juvenil Indígena por la Amazonía (REJIA)",
    type: "Organización Juvenil",
    leader: "Katsun Antunish",
    email: "rejia.loreto@gmail.com",
    phone: "+51 965 412 890",
    province: "Datem del Marañón (San Lorenzo)",
    focusArea: "Sensibilización en Derechos Humanos y ESI",
    membersCount: 45,
    description: 
      "Colectivo de jóvenes wampís, awajún y shawii que realiza talleres itinerantes de prevención del abuso sexual y difusión de la Línea 100 en albergues escolares rurales.",
    verified: true,
    badges: ["Liderazgo Comunitario", "Defensa de la Niñez", "Bilingüe Intercultural"]
  },
  {
    id: "org-2",
    name: "Voces Vivas por la Infancia Awajún",
    type: "Colectivo Comunitario",
    leader: "Nangag Tsejem",
    email: "vocesvivas.awajun@ong.pe",
    phone: "+51 941 789 231",
    province: "Condorcanqui (Santa María de Nieva)",
    focusArea: "Acompañamiento a Víctimas y Difusión Legal",
    membersCount: 28,
    description: 
      "Madres jóvenes y estudiantes que visitan comunidades del río Cenepa para informar a las familias sobre la gratuidad del tratamiento de VIH y apoyar la denuncia de agresiones.",
    verified: true,
    badges: ["Salud y VIH", "Prevención Escolar", "Vigilancia de UGEL"]
  },
  {
    id: "org-3",
    name: "Voluntariado Universitario Loreto con Derechos",
    type: "Voluntariado Estudiantil",
    leader: "Camila Rengifo Pinedo",
    email: "loreto.derechos@unap.edu.pe",
    phone: "+51 965 890 124",
    province: "Maynas (Iquitos)",
    focusArea: "Asesoría Legal e Incidencia de Políticas",
    membersCount: 62,
    description: 
      "Estudiantes de Derecho, Medicina y Enfermería de la UNAP que brindan consultorios jurídicos gratuitos y ferias de salud en zonas periurbanas de Belén y Punchana.",
    verified: true,
    badges: ["Consultorio Jurídico", "Salud Comunitaria", "Juventud Urbana"]
  },
  {
    id: "org-4",
    name: "Guardianes de la Cuenca del Marañón",
    type: "Colectivo Juvenil Kukama",
    leader: "Marcos Curitima",
    email: "guardianes.maranon@gmail.com",
    phone: "+51 978 123 456",
    province: "Loreto (Nauta)",
    focusArea: "Agua Segura y Derechos Ambientales",
    membersCount: 34,
    description: 
      "Jóvenes ribereños que monitorean la calidad del agua de consumo humano y capacitan a comités de madres en desinfección segura y defensa del río Marañón.",
    verified: true,
    badges: ["Agua Limpia", "Pueblo Kukama", "Soberanía Hídrica"]
  }
];
