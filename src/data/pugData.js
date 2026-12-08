export const REDES_SOCIALES = [
  {
    id: 'wa',
    nombre: 'WhatsApp',
    etiqueta: 'Grupo de WhatsApp',
    url: 'https://chat.whatsapp.com/KUSL1U10Pu8CDqgkTnsDDZ',
  },
  {
    id: 'tt',
    nombre: 'TikTok',
    etiqueta: 'TikTok @pug_informatica',
    url: 'https://www.tiktok.com/@pug_informatica',
  },
  {
    id: 'fb',
    nombre: 'Facebook',
    etiqueta: 'Facebook PUG',
    url: 'https://www.facebook.com/profile.php?id=61596869890263&mibextid=wwXIfr&rdid=5skchklb2C6lQZry&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1CrPoU7Y7u%2F%3Fmibextid%3DwwXIfr#',
  },
];
export const DIAGNOSTICO = [
  {
    id: 'lasin',
    cifra: '67.3%',
    detalle: '360 de 535 estudiantes',
    titulo: 'Equipamiento de laboratorios LASIN',
    problema: 'Calificación baja (1–2/5) por equipos desactualizados y falta de software licenciado (55.5%).',
    fuente: 'Autoevaluación Estudiantil (N=535)',
  },
  {
    id: 'wifi',
    cifra: '64.3%',
    detalle: '344 de 535 estudiantes',
    titulo: 'Red Wi-Fi institucional',
    problema: 'Puntos ciegos críticos de Internet en pisos de aulas y laboratorios del edificio.',
    fuente: 'Autoevaluación Estudiantil (N=535)',
  },
  {
    id: 'kardex',
    cifra: '55.3%',
    detalle: '296 de 535 estudiantes',
    titulo: 'Atención y trámites en Kárdex',
    problema: 'Falta de orientación oportuna, filas innecesarias y trabas en trámites digitales.',
    fuente: 'Autoevaluación Estudiantil (N=535)',
  },
  {
    id: 'acefalia',
    cifra: '85.2%',
    detalle: '48.4% sin evaluación docente',
    titulo: '3 años de acefalía y baja promoción técnica',
    problema: 'Nula fiscalización académica y 85.2% del estudiantado sin participación en hackathons.',
    fuente: 'Autoevaluación Estudiantil (N=535)',
  },
  {
    id: 'docentes',
    cifra: '41.5%',
    detalle: '17 de 41 docentes · 34.1% DAF/III',
    titulo: 'Brecha con la industria TI',
    problema: 'Vínculos externos insuficientes, demoras presupuestarias y baja difusión investigativa.',
    fuente: 'Autoevaluación Docente (N=41)',
  },
  {
    id: 'graduados',
    cifra: '71.4%',
    detalle: '15 de 21 graduados (2021–2025)',
    titulo: 'Titulados dispuestos a integrarse',
    problema: 'El 47.6% nunca es consultado y persiste un embudo burocrático en modalidades de titulación.',
    fuente: 'Encuesta Graduados (N=21)',
  },
];

export const AREAS_FILTRO = [
  { id: 'all', label: 'Todas las áreas' },
  { id: 'institucional', label: 'Institucional y Transparencia' },
  { id: 'academica', label: 'Académica y Titulación' },
  { id: 'extension', label: 'Extensión e Interacción' },
  { id: 'tecnologia', label: 'Investigación y Tecnología' },
  { id: 'bienestar', label: 'Bienestar y Seguridad' },
  { id: 'deportes', label: 'Deportes y Cultura' },
];

export const PROPUESTAS = [
  // 2. INSTITUCIONAL Y TRANSPARENCIA
  {
    id: 'inst-1',
    area: 'institucional',
    areaLabel: 'Institucional y Transparencia',
    plazo: 'Corto (0–3 meses)',
    instancia: 'CEI · Asambleas',
    titulo: 'Reglamento Interno del CEI y Asambleas Abiertas',
    resumen: 'Rotación de responsabilidades, comisiones orgánicas y reuniones abiertas periódicas para recoger demandas por semestre y mención.',
  },
  {
    id: 'inst-2',
    area: 'institucional',
    areaLabel: 'Institucional y Transparencia',
    plazo: 'Semestral continuo',
    instancia: 'CEI · HCF · HCC',
    titulo: 'Rendición de Cuentas Semestral («Cada boliviano debe explicarse»)',
    resumen: 'Asambleas semestrales obligatorias con publicación digital abierta de ingresos, egresos, convenios, gestiones y registro de votaciones en HCF y HCC.',
  },
  {
    id: 'inst-3',
    area: 'institucional',
    areaLabel: 'Institucional y Transparencia',
    plazo: 'Corto (0–3 meses)',
    instancia: 'CEI · Portal Web',
    titulo: 'Sistema de Seguimiento de Reclamos Estudiantiles',
    resumen: 'Flujo trazable para que ninguna solicitud desaparezca: Problema → Fecha → Instancia responsable → Gestión realizada → Respuesta → Estado.',
  },
  {
    id: 'inst-4',
    area: 'institucional',
    areaLabel: 'Institucional y Transparencia',
    plazo: 'Continuo 2026–2028',
    instancia: 'CEI · Co-Gobierno',
    titulo: 'Consultas y Encuesta Estudiantil Permanente',
    resumen: 'Mecanismos digitales periódicos para medir percepción sobre materias, docentes, laboratorios, horarios y servicios antes de votar en cogobierno.',
  },
  {
    id: 'inst-5',
    area: 'institucional',
    areaLabel: 'Institucional y Transparencia',
    plazo: 'Corto (0–3 meses)',
    instancia: 'CEI · Portal Web',
    titulo: 'Mapa de Problemas de la Carrera',
    resumen: 'Tablero público actualizado de aulas, laboratorios, conectividad, mobiliario y trámites con semáforo de avance: Solucionado / En gestión / Pendiente.',
  },
  {
    id: 'inst-6',
    area: 'institucional',
    areaLabel: 'Institucional y Transparencia',
    plazo: 'Corto (0–3 meses)',
    instancia: 'CEI · Kárdex',
    titulo: 'Biblioteca Digital «Tu Trámite Explicado en 1 Minuto»',
    resumen: 'Videotutoriales cortos (~1 min), infografías, requisitos, enlaces oficiales, costos y plazos para certificados, convalidaciones, inscripciones y titulación.',
  },
  {
    id: 'inst-7',
    area: 'institucional',
    areaLabel: 'Institucional y Transparencia',
    plazo: 'Corto (0–3 meses)',
    instancia: 'CEI (Monoblock)',
    titulo: 'Punto de Asistencia Estudiantil Presencial',
    resumen: 'Espacio de orientación en el CEI para destrabar plataformas y formularios administrativos, evitando filas inútiles y desinformación.',
  },
  {
    id: 'inst-8',
    area: 'institucional',
    areaLabel: 'Institucional y Transparencia',
    plazo: 'Continuo mensual',
    instancia: '1er Titular HCF · DAF',
    titulo: 'Convocatorias Limpias de Auxiliaturas y Pago Puntual',
    resumen: 'Veeduría paritaria en convocatorias de docencia/laboratorio sin direccionamiento y seguimiento semanal ante Decanato y DAF para el pago mensual puntual.',
  },

  // 3. ACADÉMICA Y TITULACIÓN
  {
    id: 'acad-1',
    area: 'academica',
    areaLabel: 'Académica y Titulación',
    plazo: 'Corto (0–3 meses)',
    instancia: 'HCC · Telegram',
    titulo: 'Clases Programadas = Clases Respetadas (Preaviso de 2 Horas)',
    resumen: 'Instructivo obligatorio en HCC para comunicar suspensiones con mínimo 2 horas de anticipación por canales oficiales y alerta en Telegram, evitando viajes en vano desde El Alto o Viacha.',
  },
  {
    id: 'acad-2',
    area: 'academica',
    areaLabel: 'Académica y Titulación',
    plazo: 'Corto (0–3 meses)',
    instancia: 'HCC · Dirección',
    titulo: '«Primero tus Notas, Después el Examen» (Regla de las 72 Horas)',
    resumen: 'Prohibición de tomar exámenes finales o de segunda instancia si no se publicaron oportunamente las notas de parciales, prácticas y laboratorios para ejercer derecho a reclamo.',
  },
  {
    id: 'acad-3',
    area: 'academica',
    areaLabel: 'Académica y Titulación',
    plazo: 'Corto y continuo',
    instancia: 'CEI · Tribunales',
    titulo: 'Veeduría Estudiantil en Exámenes de Mesa y Revisiones',
    resumen: 'Acompañamiento obligatorio de delegados acreditados del CEI en revisiones impugnadas y tribunales de mesa para garantizar imparcialidad y frenar represalias.',
  },
  {
    id: 'acad-4',
    area: 'academica',
    areaLabel: 'Académica y Titulación',
    plazo: 'Semestral',
    instancia: 'HCC · CAC',
    titulo: 'Evaluación Docente con Participación Estudiantil',
    resumen: 'Evaluaciones periódicas y retroalimentación para detectar fallas metodológicas o incumplimiento de horarios y replicar buenas prácticas docentes.',
  },
  {
    id: 'acad-5',
    area: 'academica',
    areaLabel: 'Académica y Titulación',
    plazo: 'Corto a Mediano',
    instancia: 'CAC · HCC',
    titulo: 'Que Ninguna Mención Quede Abandonada',
    resumen: 'Priorización de asignación docente y apertura de materias en menciones con menor número de inscritos (Redes, Informática Industrial, Ciencias de la Computación) mediante tutorías o cursos modulares.',
  },
  {
    id: 'acad-6',
    area: 'academica',
    areaLabel: 'Académica y Titulación',
    plazo: 'Semestral',
    instancia: 'HCC · Dirección',
    titulo: 'Cursos de Invierno/Verano Planificados y Paralelos Coordinados',
    resumen: 'Planificación anticipada según demanda real, docentes idóneos, difusión clara y criterios de evaluación uniformes entre paralelos de una misma asignatura.',
  },
  {
    id: 'acad-7',
    area: 'academica',
    areaLabel: 'Académica y Titulación',
    plazo: 'Mediano (3–12 meses)',
    instancia: 'CAC · HCC',
    titulo: 'Revisión de Prerrequisitos y Articulación de Materias',
    resumen: 'Análisis técnico de materias cuello de botella, contenidos repetidos y secuencia lógica del plan de estudios dentro de cada área.',
  },
  {
    id: 'acad-8',
    area: 'academica',
    areaLabel: 'Académica y Titulación',
    plazo: 'Mediano (0–12 meses)',
    instancia: 'HCF · Normativa CEUB',
    titulo: 'Titulación vía Diplomado de Especialización',
    resumen: 'Impulso y aprobación de resolución en el HCF —amparada en los Arts. 82 al 95 del Reglamento de Posgrado del CEUB— para habilitar diplomados tecnológicos como modalidad directa de graduación.',
  },
  {
    id: 'acad-9',
    area: 'academica',
    areaLabel: 'Académica y Titulación',
    plazo: 'Corto a Mediano',
    instancia: 'HCC · Institutos',
    titulo: 'Banco Abierto de Proyectos de Grado y Tutores Comprometidos',
    resumen: 'Catálogo público de líneas de investigación activas y docentes tutores asignados formalmente por resolución para recortar meses de demora al titularse.',
  },

  // 4. EXTENSIÓN E INTERACCIÓN SOCIAL
  {
    id: 'ext-1',
    area: 'extension',
    areaLabel: 'Extensión e Interacción',
    plazo: 'Mediano (3–12 meses)',
    instancia: 'CEI · Empresas TI',
    titulo: 'Convenios Reales con Empresas Tecnológicas',
    resumen: 'Acuerdos con resultados medibles para pasantías, prácticas profesionales, certificaciones, charlas y visitas técnicas en la industria TI.',
  },
  {
    id: 'ext-2',
    area: 'extension',
    areaLabel: 'Extensión e Interacción',
    plazo: 'Corto a Mediano',
    instancia: 'CEI · Portal Web',
    titulo: 'Banco de Oportunidades Centralizado',
    resumen: 'Plataforma digital unificada para difundir becas, pasantías, cursos, concursos, empleos e intercambios con filtros por área y fecha límite.',
  },
  {
    id: 'ext-3',
    area: 'extension',
    areaLabel: 'Extensión e Interacción',
    plazo: 'Semestral',
    instancia: 'CEI · Egresados UMSA',
    titulo: 'Jornadas Dev de Conexión Laboral y Simulacros Técnicos',
    resumen: 'Talleres dirigidos por egresados en la industria del software: revisión de CV técnico, portafolio GitHub y simulacros de pruebas (LeetCode y Live Coding).',
  },
  {
    id: 'ext-4',
    area: 'extension',
    areaLabel: 'Extensión e Interacción',
    plazo: 'Continuo 2026–2028',
    instancia: 'CEI · Titulados',
    titulo: 'Seguimiento Profesional de Egresados y Titulados',
    resumen: 'Red articulada con graduados para relevar tecnologías demandadas, brechas formativas y retroalimentar la actualización curricular.',
  },
  {
    id: 'ext-5',
    area: 'extension',
    areaLabel: 'Extensión e Interacción',
    plazo: 'Mediano (3–12 meses)',
    instancia: 'CEI · Centros UMSA',
    titulo: 'Hackathons Interdisciplinarias y Brigadas Tecnológicas',
    resumen: 'Alianzas con Derecho, Economía, Medicina, Arquitectura y Ciencias Puras para hackathons conjuntas, más brigadas solidarias de alfabetización digital y reciclaje electrónico.',
  },

  // 5. INVESTIGACIÓN, TECNOLOGÍA E INNOVACIÓN
  {
    id: 'tec-1',
    area: 'tecnologia',
    areaLabel: 'Investigación y Tecnología',
    plazo: 'Corto (0–4 meses)',
    instancia: 'HCF · DTIC',
    titulo: 'Wi-Fi que Funcione Donde Estudias (Auditoría Técnica)',
    resumen: 'Gestión ante HCF y DTIC para auditoría de ancho de banda, mapeo de puntos ciegos (Piso 3 y laboratorios) y mantenimiento/reubicación de Access Points.',
  },
  {
    id: 'tec-2',
    area: 'tecnologia',
    areaLabel: 'Investigación y Tecnología',
    plazo: 'Corto (0–4 meses)',
    instancia: 'CEI · Dirección (Costo $0)',
    titulo: 'Plataforma «Learn-Hub Informática» con Certificados QR',
    resumen: 'Portal web propio desarrollado en infraestructura gratuita con talleres grabados en acceso abierto y emisión automática de certificados con QR avalados.',
  },
  {
    id: 'tec-3',
    area: 'tecnologia',
    areaLabel: 'Investigación y Tecnología',
    plazo: 'Corto (0–4 meses)',
    instancia: 'CEI · Telegram 24/7',
    titulo: '«InforBot PUG» en Telegram + Campaña «Kit Digital Estudiantil»',
    resumen: 'Asistente 24/7 para reglamentos, pensum y Kárdex, sumado a jornadas prácticas para activar GitHub Student Pack, Copilot, JetBrains, Figma, Notion y créditos cloud.',
  },
  {
    id: 'tec-4',
    area: 'tecnologia',
    areaLabel: 'Investigación y Tecnología',
    plazo: 'Continuo 2026–2028',
    instancia: 'CEI · Grupos de Estudio',
    titulo: 'Apoyo a Grupos de Estudio y Observatorio Era de la IA',
    resumen: 'Aulas, auditorios y aval curricular para grupos de estudio activos, más talleres en IA, Ciberseguridad, Cloud, Datos y Robótica con enfoque responsable.',
  },

  // 6. BIENESTAR ESTUDIANTIL Y SEGURIDAD
  {
    id: 'bien-1',
    area: 'bienestar',
    areaLabel: 'Bienestar y Seguridad',
    plazo: 'Corto a Mediano (1–10 meses)',
    instancia: 'CEI · Decanato',
    titulo: 'Zona Lounge y Coworking Estudiantil en el Monoblock',
    resumen: 'Acondicionamiento progresivo con sillones, mesas de estudio, microondas para calentar alimentos, dispensadores de agua potable, iluminación y máquinas expendedoras.',
  },
  {
    id: 'bien-2',
    area: 'bienestar',
    areaLabel: 'Bienestar y Seguridad',
    plazo: 'Corto (1–6 meses)',
    instancia: 'CEI · Decanato',
    titulo: 'Censo de Casilleros, Nuevos Módulos y Cámaras Sin Burocracia',
    resumen: 'Recuperación de casilleros abandonados, sorteo transparente de nuevos módulos e instalación de cámaras en pasillos con protocolo ágil de acceso ante robos o pérdidas.',
  },
  {
    id: 'bien-3',
    area: 'bienestar',
    areaLabel: 'Bienestar y Seguridad',
    plazo: 'Mediano (3–10 meses)',
    instancia: 'CEI · Carrera de Psicología',
    titulo: 'Salud Mental, Manejo del Estrés y Espacios Seguros',
    resumen: 'Convenio con Psicología UMSA para talleres gratuitos de control de ansiedad ante exámenes y promoción activa de convivencia libre de acoso y discriminación.',
  },

  // 7. DEPORTES, CULTURA Y COMUNIDAD
  {
    id: 'dep-1',
    area: 'deportes',
    areaLabel: 'Deportes y Cultura',
    plazo: 'Semestral 2026–2028',
    instancia: 'CEI · Grupos Autónomos',
    titulo: 'Deporte para Desconectarse, Torneos Gaming y Cultura',
    resumen: 'Campeonatos relámpago de Futsal, Básquet y Vóley; torneos E-Sports (Valorant, Dota 2, Smash); tardes de cine, bienvenida a nuevos y encuentros entre menciones.',
  },
];

export const CRONOGRAMA = [
  {
    area: 'Institucional y Transparencia',
    hitos: 'Reglamento Interno, Punto Kárdex, Biblioteca 1-min, Sistema de Reclamos, Mapa de Problemas, 1ra Rendición Semestral y control DAF de Auxiliaturas.',
    plazo: 'Corto (0–3 meses) y continuo',
    verificacion: 'CEI + HCF + DAF / Asamblea y portal web',
  },
  {
    area: 'Académica y Titulación',
    hitos: 'Instructivos HCC (Preaviso 2h y Regla 72h), Veedurías en mesas, Banco de Tutores, Defensa de Menciones y Titulación vía Diplomado.',
    plazo: 'Corto a Mediano (0–12 meses)',
    verificacion: 'HCC + CAC + HCF / Resoluciones oficiales',
  },
  {
    area: 'Extensión e Interacción',
    hitos: 'Banco de Oportunidades, Jornadas Dev/CV, Seguimiento de Egresados, Convenios TI, 1ra Hackathon Interdisciplinaria y Brigadas.',
    plazo: 'Mediano (3–12 meses) y continuo',
    verificacion: 'CEI + Empresas + Centros FCPN/UMSA',
  },
  {
    area: 'Investigación y Tecnología',
    hitos: 'Lanzamiento InforBot PUG y Learn-Hub (QR), Campaña Kit Digital, Auditoría Wi-Fi DTIC, Observatorio y Talleres Era de IA.',
    plazo: 'Corto (0–4 meses) y continuo',
    verificacion: 'CEI + DTIC + Dirección / Métricas de uso',
  },
  {
    area: 'Bienestar y Seguridad',
    hitos: 'Censo y sorteo de casilleros, Zona Lounge (microondas, agua, sillones), cámaras con protocolo ágil y talleres con Psicología.',
    plazo: 'Corto a Mediano (1–10 meses)',
    verificacion: 'CEI + Decanato + Psicología / Actas',
  },
  {
    area: 'Deportes, Cultura y Base',
    hitos: 'Relámpagos Futsal/Básquet/Vóley, Torneos Gaming, tardes de cine, bienvenida semestral, boletines mensuales y encuestas.',
    plazo: 'Semestral y continuo (2026–2028)',
    verificacion: 'CEI + Grupos Autónomos / Convocatorias',
  },
];

export const MAPA_PROBLEMAS_INICIAL = [
  {
    id: 'MP-01',
    zona: 'Piso 3 y Laboratorios LASIN',
    problema: 'Puntos ciegos de señal Wi-Fi institucional y equipos desactualizados.',
    estado: 'Prioridad #1',
    tono: 'red',
  },
  {
    id: 'MP-02',
    zona: 'Kárdex de Carrera',
    problema: 'Filas innecesarias y falta de guías claras para trámites y convalidaciones.',
    estado: 'En diseño (Guías 1-min)',
    tono: 'yellow',
  },
  {
    id: 'MP-03',
    zona: 'Pasillos Monoblock Central',
    problema: 'Casilleros abandonados/usurpados y falta de protocolo ágil para cámaras.',
    estado: 'Censo inmediato Día 1',
    tono: 'blue',
  },
];

export const PILARES_PUG = [
  {
    letra: 'P',
    nombre: 'Participación',
    lema: 'Punto de partida',
    color: 'blue',
    descripcion:
      'Creemos en la participación estudiantil como punto de partida. Ninguna decisión en HCF, HCC o CAC debe tomarse a espaldas de las bases: asambleas abiertas, encuestas previas y buzón trazable.',
  },
  {
    letra: 'U',
    nombre: 'Unión',
    lema: 'Nuestra fortaleza',
    color: 'red',
    descripcion:
      'Después de 3 años de acefalía, Informática necesita reconstruir comunidad entre todas las menciones, semestres, grupos de estudio y egresados. La unión es nuestra mayor fortaleza.',
  },
  {
    letra: 'G',
    nombre: 'Gestión',
    lema: 'Ideas en acciones',
    color: 'yellow',
    descripcion:
      'La gestión es el camino para transformar las ideas en resultados verificables: instructivos concretos en consejo, auditoría de Wi-Fi, plataformas a costo $0 y rendición de cuentas semestral.',
  },
];

export const QUICK_BOT_QUESTIONS = [
  { id: 'habilitacion', label: '¿Por qué somos el único frente habilitado?' },
  { id: 'diplomado', label: '¿Cómo funciona la Titulación vía Diplomado?' },
  { id: 'wifi', label: '¿Qué proponen para Wi-Fi y LASIN?' },
  { id: 'aula', label: '¿Qué son la Regla 72h y el Preaviso 2h?' },
  { id: 'transparencia', label: '¿Cómo garantizan transparencia y cuentas claras?' },
];

export function responderInforBot(texto) {
  const q = texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  if (
    q.includes('fraude') ||
    q.includes('unico') ||
    q.includes('habilitad') ||
    q.includes('eleccion') ||
    q.includes('voto') ||
    q.includes('nulo')
  ) {
    return (
      'Frente a las dudas que circulan: PUG cumplió en plazo y forma con el 100% de los requisitos de la Convocatoria Oficial (incluido el Art. 11 inc. c y d) ante el Comité Electoral, que es la instancia autónoma encargada de revisar y habilitar frentes. Nosotros no designamos ni inhabilitamos a nadie. Nuestro compromiso ante este escenario es doble: rendición de cuentas semestral obligatoria, registro público de votaciones en HCF/HCC y escucha real en asambleas abiertas.'
    );
  }

  if (q.includes('diplomado') || q.includes('titul') || q.includes('egres') || q.includes('tutor')) {
    return (
      'En el Área Académica impulsamos dos soluciones directas: 1) Aprobación en el HCF de la Titulación vía Diplomado de Especialización tecnológica, amparada en los Arts. 82 al 95 del Reglamento de Posgrado del CEUB. 2) Banco Abierto de Proyectos de Grado y Tutores asignados por resolución de carrera para eliminar meses de demora.'
    );
  }

  if (q.includes('wifi') || q.includes('wi-fi') || q.includes('internet') || q.includes('lasin') || q.includes('lab')) {
    return (
      'Según la autoevaluación (N=535), el 67.3% califica bajo el equipamiento LASIN y el 64.3% el Wi-Fi. Gestionaremos en HCF y DTIC una auditoría técnica de ancho de banda, mapeo de puntos ciegos (especialmente Piso 3 y laboratorios) y mantenimiento/reubicación de Access Points, además de activar licencias gratuitas con la campaña Kit Digital Estudiantil.'
    );
  }

  if (q.includes('72') || q.includes('preaviso') || q.includes('clase') || q.includes('nota') || q.includes('mesa')) {
    return (
      'Impulsaremos en el HCC dos instructivos obligatorios: 1) Preaviso de 2 horas para cualquier suspensión de clases con alerta automática en Telegram (pensando en quienes viajan desde El Alto o Viacha). 2) Regla de las 72 horas: prohibición de tomar examen final o segunda instancia si no se publicaron antes todas las notas de parciales y laboratorios.'
    );
  }

  if (q.includes('transparen') || q.includes('cuenta') || q.includes('dinero') || q.includes('plata') || q.includes('auxiliar')) {
    return (
      'Nuestro lema financiero es claro: «Cada boliviano debe poder explicarse». Tendremos rendición de cuentas semestral en asamblea abierta con publicación digital de ingresos, egresos y votaciones en HCF/HCC, un Sistema de Seguimiento de Reclamos trazable y fiscalización semanal ante DAF para el pago puntual de auxiliares.'
    );
  }

  if (q.includes('kardex') || q.includes('tramite') || q.includes('burocr')) {
    return (
      'El 55.3% de estudiantes reportó deficiencias en Kárdex. Crearemos la Biblioteca Digital «Tu Trámite Explicado en 1 Minuto» (videos cortos, costos y enlaces oficiales) y un Punto de Asistencia Presencial en el CEI para orientarte antes de hacer fila.'
    );
  }

  if (q.includes('lounge') || q.includes('casillero') || q.includes('camara') || q.includes('psicolog') || q.includes('microondas')) {
    return (
      'En Bienestar y Seguridad trabajaremos por: Zona Lounge y Coworking en el Monoblock (sillones, mesas, microondas y agua potable), censo inmediato para recuperar casilleros abandonados y sortear nuevos módulos, cámaras en pasillos con protocolo ágil ante robos y talleres gratuitos de salud mental en convenio con Psicología UMSA.'
    );
  }

  if (q.includes('quien') || q.includes('deymar') || q.includes('ejecutivo') || q.includes('plancha')) {
    return (
      'PUG (Participación, Unión y Gestión) es un frente estudiantil de la Carrera de Informática (FCPN - UMSA) encabezado por Univ. Deymar Brian Patty Montoya como candidato a Primer Secretario Ejecutivo para la Gestión 2026–2028, junto a compañeros de distintos semestres y menciones.'
    );
  }
  if (q.includes('red') || q.includes('whatsapp') || q.includes('tiktok') || q.includes('facebook') || q.includes('contacto') || q.includes('grupo')) {
    return (
      'Puedes unirte a nuestros canales oficiales directamente desde los botones de la página o el pie de página: Grupo de WhatsApp, TikTok (@pug_informatica) y nuestra página oficial de Facebook.'
    );
  }

  return (
    '¡Hola! Soy InforBot PUG (modo informativo oficial). Puedo responderte con datos reales del Plan Estudiantil 2026–2028 sobre: habilitación y transparencia, Titulación vía Diplomado, Wi-Fi y LASIN, Regla 72h / Preaviso 2h, Kárdex, Auxiliaturas o Zona Lounge. También puedes usar los botones rápidos de abajo o dejar tu consulta en el Buzón de Sugerencias.'
  );
}