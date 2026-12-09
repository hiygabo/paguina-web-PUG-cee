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
    problema: 'Puntos ciegos críticos de Internet en Piso 3, Piso 5 y subsuelo del edificio.',
    fuente: 'Autoevaluación Estudiantil (N=535)',
  },
  {
    id: 'kardex',
    cifra: '55.3%',
    detalle: '296 de 535 estudiantes',
    titulo: 'Atención y trámites en Kárdex',
    problema: 'Falta de orientación oportuna, filas innecesarias y dudas en plataformas como el SSA Informática.',
    fuente: 'Autoevaluación Estudiantil (N=535)',
  },
  {
    id: 'acefalia',
    cifra: '85.2%',
    detalle: '48.4% sin evaluación docente',
    titulo: '3 años de acefalía y baja promoción técnica',
    problema: 'Nula evaluación docente, pérdida de seguimiento en reclamos y grupos de estudio sin respaldo formal.',
    fuente: 'Autoevaluación Estudiantil (N=535)',
  },
  {
    id: 'docentes',
    cifra: '41.5%',
    detalle: '17 de 41 docentes · 34.1% DAF/III',
    titulo: 'Brecha con la industria TI',
    problema: 'Vínculos insuficientes con egresados en el rubro, demoras administrativas y falta de actualización práctica.',
    fuente: 'Autoevaluación Docente (N=41)',
  },
  {
    id: 'graduados',
    cifra: '71.4%',
    detalle: '15 de 21 graduados (2021–2025)',
    titulo: 'Titulados dispuestos a integrarse',
    problema: 'El 47.6% nunca es consultado para retroalimentar contenidos y acercar el mercado laboral a las aulas.',
    fuente: 'Encuesta Graduados (N=21)',
  },
];

export const AREAS_FILTRO = [
  { id: 'all', label: 'Todas las áreas' },
  { id: 'institucional', label: '01. Institucional' },
  { id: 'academica', label: '02. Académico' },
  { id: 'extension', label: '03. Extensión' },
  { id: 'bienestar', label: '04. Interacción Social' },
  { id: 'deportes', label: '05. Deportes' },
  { id: 'tecnologia', label: '06. Otros: Tech y Edificio' },
];

export const PROPUESTAS = [
  // 01. ÁREA INSTITUCIONAL (#01 a #07)
  {
    id: 'prop-01',
    numero: '#01',
    area: 'institucional',
    areaLabel: '01. Institucional',
    plazo: 'Semestral · Asamblea',
    instancia: 'DAF · Área Desconcentrada FCPN · CEI',
    titulo: 'Rendición de cuentas obligatoria',
    resumen:
      'Informar cuánto dinero asigna la UMSA al Centro de Estudiantes, cuánto entra por actividades propias y en qué se gasta cada boliviano.',
    situacionActual: 'La Universidad asigna presupuesto al Centro, pero no se sabe su destino.',
    comoSeVaAHacer: [
      'Pedir por carta a la DAF y al Área Desconcentrada de la FCPN el monto real asignado al Centro de Informática apenas asumamos.',
      'Anotar cada ingreso y cada gasto (de fondos universitarios o de eventos propios) en un archivo abierto con recibos, facturas o actas de descargo.',
      'Publicar el resumen al final de cada semestre en un enlace abierto y explicarlo en asamblea estudiantil.',
    ],
  },
  {
    id: 'prop-02',
    numero: '#02',
    area: 'institucional',
    areaLabel: '01. Institucional',
    plazo: 'Continuo · Edificio',
    instancia: 'CEI · Dirección · Decanato',
    titulo: 'Mapa de problemas de la carrera',
    resumen:
      'Llevar una lista pública con todo lo que falla en el edificio (aulas, laboratorios, baños, muebles, internet y reclamos) para mostrar qué se arregló y qué sigue pendiente.',
    comoSeVaAHacer: [
      'Recorrer el edificio desde el subsuelo hasta el Piso 5 anotando sillas rotas, enchufes sin corriente, proyectores malogrados, baños cerrados y problemas de red.',
      'Publicar la lista en los canales del Centro marcando el estado de cada punto (pendiente, en gestión o solucionado) y actualizarla cada vez que Dirección o Decanato respondan.',
    ],
  },
  {
    id: 'prop-03',
    numero: '#03',
    area: 'institucional',
    areaLabel: '01. Institucional',
    plazo: 'Previo a sesiones',
    instancia: 'HCC · HCF · Canales CEI',
    titulo: 'Consultas y encuestas estudiantiles',
    resumen:
      'Preguntar a los estudiantes antes de votar temas importantes en el Consejo de Carrera (HCC) y Facultativo (HCF), recogiendo prioridades por semestre y mención.',
    comoSeVaAHacer: [
      'Mandar formularios cortos por los grupos de aula y canales oficiales antes de sesiones clave sobre horarios, materias, infraestructura o actividades.',
      'Publicar los resultados abiertos separados por semestre y mención para respaldar lo que defendamos en Consejo.',
    ],
  },
  {
    id: 'prop-04',
    numero: '#04',
    area: 'institucional',
    areaLabel: '01. Institucional',
    plazo: 'Revisión semanal',
    instancia: 'Dirección · Kárdex · HCC · Decanato',
    titulo: 'Seguimiento real de reclamos',
    resumen:
      'Evitar que las cartas o pedidos estudiantiles queden olvidados después de entregarlos en una oficina.',
    comoSeVaAHacer: [
      'Anotar cada solicitud en un registro simple con la fecha, el problema, la oficina responsable (Dirección, Kárdex, HCC o Decanato), lo tramitado y su respuesta.',
      'Revisar cada semana qué pedidos siguen parados para ir a cobrar contestación y avisar directo al estudiante que inició el reclamo.',
    ],
  },
  {
    id: 'prop-05',
    numero: '#05',
    area: 'institucional',
    areaLabel: '01. Institucional',
    plazo: 'Corto plazo',
    instancia: 'Kárdex Piso 2 · SSA Informática',
    titulo: 'Tu trámite explicado en 1 minuto',
    resumen:
      'Armar guías cortas y gratuitas sobre cómo hacer certificados, historiales, matrícula, convalidaciones, inscripciones y pasos de titulación.',
    comoSeVaAHacer: [
      'Confirmar en Kárdex del Piso 2 los requisitos vigentes, precios, horarios de atención y enlaces de sistemas como el SSA Informática.',
      'Grabar videos de cerca de un minuto y hacer fichas visuales claras para revisar desde el celular antes de hacer fila, actualizándolas cuando cambie el calendario.',
    ],
  },
  {
    id: 'prop-06',
    numero: '#06',
    area: 'institucional',
    areaLabel: '01. Institucional',
    plazo: 'Horarios de mayor flujo',
    instancia: 'Oficina CEI · Kárdex · Decanato',
    titulo: 'Punto de asistencia estudiantil',
    resumen:
      'Poner turnos de atención en la oficina del Centro para orientar a quienes se traban con formularios, plataformas o cartas de solicitud.',
    comoSeVaAHacer: [
      'Cubrir guardias presenciales en el Centro en los horarios con más movimiento en el edificio.',
      'Revisar requisitos o modelos de carta junto al estudiante (sobre todo de primeros semestres) antes de que entregue sus papeles en Kárdex o Decanato, aclarando que Kárdex sigue haciendo el trámite oficial.',
    ],
  },
  {
    id: 'prop-07',
    numero: '#07',
    area: 'institucional',
    areaLabel: '01. Institucional',
    plazo: 'Seguimiento semanal',
    instancia: 'HCF · Decanato · DAF',
    titulo: 'Pago a tiempo a los auxiliares',
    resumen: 'Ayudar a que sus planillas de pago no queden trancadas por meses.',
    comoSeVaAHacer: [
      'Abrir contacto directo con los auxiliares elegidos para detectar demoras en firmas y hacer seguimiento semanal en Decanato y DAF desde nuestras delegaciones al HCF.',
    ],
  },

  // 02. ÁREA ACADÉMICA (#08 a #13)
  {
    id: 'prop-08',
    numero: '#08',
    area: 'academica',
    areaLabel: '02. Académico',
    plazo: 'Preaviso mínimo 2h',
    instancia: 'HCC · Dirección',
    titulo: 'Clases programadas y avisos a tiempo',
    resumen:
      'Fijar una regla para que toda suspensión o cambio de aula se avise mínimo con 2 horas de anticipación por un canal oficial rápido, salvo emergencias reales.',
    situacionActual: 'Hoy en día algunos docentes cancelan clases a último minuto sin justificación.',
    comoSeVaAHacer: [
      'Presentar el instructivo en el Consejo de Carrera (HCC) para establecer la regla de preaviso de 2 horas.',
      'Anotar inasistencias repetidas sin aviso previo para llevarlas formalmente al Consejo de Carrera.',
    ],
  },
  {
    id: 'prop-09',
    numero: '#09',
    area: 'academica',
    areaLabel: '02. Académico',
    plazo: 'Antes de final y 2da instancia',
    instancia: 'HCC · ssainformatica.umsa.bo',
    titulo: 'Primero tus notas, después el examen',
    resumen:
      'Exigir que las notas de parciales, prácticas y laboratorios estén publicadas en el SSA Informática antes del examen final y de la segunda instancia.',
    situacionActual:
      'Hoy las notas van al SSA Informática, pero no hay ninguna regla de plazo mínimo antes del examen.',
    comoSeVaAHacer: [
      'Proponer en el HCC una resolución interna que fije días mínimos obligatorios para cargar notas en el sistema ssainformatica.umsa.bo antes de rendir finales o segunda instancia.',
      'Acompañar con un procedimiento claro para reclamar correcciones o notas faltantes antes de la evaluación decisiva y recibir reportes de materias que sigan sin notas.',
    ],
  },
  {
    id: 'prop-10',
    numero: '#10',
    area: 'academica',
    areaLabel: '02. Académico',
    plazo: 'Fin de cada semestre',
    instancia: 'HCC · Comisión de Evaluación Docente',
    titulo: 'Evaluación docente con participación estudiantil',
    resumen:
      'Volver a aplicar formularios de evaluación docente antes de terminar cada semestre para corregir fallas de enseñanza, cumplimiento de horarios o falta de actualización.',
    situacionActual:
      'Actualmente no se aplica ningún formulario de evaluación docente antes de inscribirse ni en ningún momento.',
    comoSeVaAHacer: [
      'Pedir en el HCC que se active la evaluación estudiantil que ya prevé la normativa de la UMSA, aplicando el formulario sin el docente presente en aula o por vía digital validada.',
      'Revisar los resultados con la Comisión de Evaluación Docente para atender fallas repetidas en clase y rescatar también las prácticas docentes que funcionan bien.',
    ],
  },
  {
    id: 'prop-11',
    numero: '#11',
    area: 'academica',
    areaLabel: '02. Académico',
    plazo: 'Cada gestión / semestre',
    instancia: 'CAC · HCC',
    titulo: 'Que ninguna mención quede abandonada',
    resumen:
      'Evitar que cierren materias de menciones con menos estudiantes o que los manden a improvisar clases junto a otros niveles.',
    situacionActual: 'Se exigen inscritos para abrir materia o habilitan examen de mesa.',
    comoSeVaAHacer: [
      'Llevar casos concretos de Redes, Informática Industrial y Ciencias de la Computación ante la CAC y el HCC frente al tope actual de 15 inscritos mínimos para abrir materia.',
      'Plantear salidas formales antes de mandar todo a examen de mesa a fin de semestre: cursos intensivos, tutorías académicas o paralelos compartidos con programa y horario propio.',
      'Evitar que se repita lo ocurrido en Electrónica 2 (Informática Industrial), donde se inscribieron 3 o 4 personas, casi la cierran y tuvieron que pasar clases con Electrónica 1.',
    ],
  },
  {
    id: 'prop-12',
    numero: '#12',
    area: 'academica',
    areaLabel: '02. Académico',
    plazo: 'Antes de cerrar semestre',
    instancia: 'HCC · Consulta estudiantil',
    titulo: 'Cursos de invierno y verano planificados',
    resumen:
      'Lograr que los cursos de temporada respondan a las materias que más necesita la gente, con fechas claras y docentes adecuados.',
    comoSeVaAHacer: [
      'Hacer una consulta rápida antes de cerrar el semestre para ver qué materias están trabando a más estudiantes.',
      'Presentar esa lista en el HCC para aprobar paralelos con anticipación y publicar en un solo lugar fechas de pago en plataforma, horarios y criterios de evaluación.',
    ],
  },
  {
    id: 'prop-13',
    numero: '#13',
    area: 'academica',
    areaLabel: '02. Académico',
    plazo: 'Mediano plazo',
    instancia: 'CAC · HCC',
    titulo: 'Revisión de prerrequisitos y articulación de materias',
    resumen:
      'Detectar qué materias bloquean el avance sin razón práctica y dónde se repiten contenidos entre asignaturas de la misma área.',
    comoSeVaAHacer: [
      'Recoger casos concretos por mención junto a compañeros y datos reales de materias con mayor reprobación o abandono.',
      'Armar un informe junto a nuestros delegados en la Comisión Académica de Carrera (CAC) para pedir ajustes reales en el plan de estudios ante el HCC.',
    ],
  },

  // 03. ÁREA DE EXTENSIÓN (#14 a #17)
  {
    id: 'prop-14',
    numero: '#14',
    area: 'extension',
    areaLabel: '03. Extensión',
    plazo: 'Continuo',
    instancia: 'HCC · CEI · Grupos de estudio',
    titulo: 'Grupos de estudio: más apoyo, menos obstáculos',
    resumen:
      'Dar aulas, auditorios, difusión y certificación formal a los grupos activos de la carrera como ICPC UMSA, la Sociedad Científica Estudiantil (SCE), ADC, AWS y los otros grupos de estudio.',
    situacionActual:
      'Hoy nadie firma oficialmente los certificados o se firman en Dirección de manera informal sin resolución.',
    comoSeVaAHacer: [
      'Aprobar en el HCC una regla sencilla de aval académico (temario, horas mínimas, asistencia y evaluación) para dejar atrás las firmas informales sin resolución.',
      'Tramitar desde el Centro las solicitudes de aulas y auditorios para que los organizadores no pierdan tiempo en papeleo y emitir certificados con código QR para talleres que cumplan los requisitos.',
    ],
  },
  {
    id: 'prop-15',
    numero: '#15',
    area: 'extension',
    areaLabel: '03. Extensión',
    plazo: 'Continuo',
    instancia: 'CEI · Dirección · CAC · Egresados',
    titulo: 'Seguimiento profesional de egresados',
    resumen:
      'Mantener contacto con graduados y titulados de Informática para saber dónde trabajan, qué tecnologías utilizan hoy y qué conocimientos consideran que faltaron en aulas.',
    comoSeVaAHacer: [
      'Abrir un registro voluntario para egresados que trabajan en desarrollo, banca, infraestructura, empresas de software o sector público.',
      'Invitarlos a dar charlas directas sobre entrevistas y mercado laboral, y entregar un resumen de sus aportes a Dirección y CAC para actualizar contenidos prácticos.',
    ],
  },
  {
    id: 'prop-16',
    numero: '#16',
    area: 'extension',
    areaLabel: '03. Extensión',
    plazo: 'Semestral',
    instancia: 'CEI · Centros de Estudiantes UMSA',
    titulo: 'Hackathons interdisciplinarias',
    resumen:
      'Organizar competencias y proyectos en equipo junto a otras carreras de la UMSA como Derecho, Economía, Medicina, Arquitectura y Ciencias Puras.',
    comoSeVaAHacer: [
      'Acordar con otros Centros de Estudiantes problemas reales de cada facultad (tecnología legal, finanzas y datos, salud, ciudad o bioinformática) para armar equipos mixtos.',
      'Gestionar auditorios universitarios, jurados docentes voluntarios y premios mediante actividades propias o auspicios.',
    ],
  },
  {
    id: 'prop-17',
    numero: '#17',
    area: 'extension',
    areaLabel: '03. Extensión',
    plazo: 'Agenda semanal',
    instancia: 'CEI · Centros FCPN y UMSA',
    titulo: 'Red de eventos universitarios',
    resumen:
      'Facilitar el acceso de estudiantes de Informática a congresos, ferias científicas, seminarios y competencias organizadas por otras carreras.',
    comoSeVaAHacer: [
      'Acordar reciprocidad con Centros de Estudiantes de la FCPN y facultades cercanas para conseguir cupos gratuitos o tarifas estudiantiles con matrícula vigente.',
      'Reunir la agenda semanal de convocatorias verificadas en los canales del Centro para avisar con tiempo.',
    ],
  },

  // 04. ÁREA DE INTERACCIÓN SOCIAL (#18 a #20)
  {
    id: 'prop-18',
    numero: '#18',
    area: 'bienestar',
    areaLabel: '04. Interacción Social',
    plazo: 'Antes de parciales y finales',
    instancia: 'Bienestar Social UMSA · Psicología',
    titulo: 'Salud mental y manejo del estrés',
    resumen:
      'Facilitar el acceso a consultas psicológicas gratuitas y hacer talleres prácticos de manejo del estrés y ansiedad antes de parciales y finales.',
    comoSeVaAHacer: [
      'Publicar con pasos claros cómo pedir cita en el Departamento de Bienestar Social de la UMSA en el Monoblock.',
      'Solicitar formalmente a la Carrera o Instituto de Psicología talleres prácticos dentro del edificio de Informática con pasantes o especialistas.',
    ],
  },
  {
    id: 'prop-19',
    numero: '#19',
    area: 'bienestar',
    areaLabel: '04. Interacción Social',
    plazo: 'Inicio de cada semestre',
    instancia: 'CEI · Dirección · Tribunales · Red UMSA',
    titulo: 'Espacios seguros y prevención del acoso',
    resumen:
      'Habilitar un canal reservado de escucha, orientación y acompañamiento para estudiantes que enfrenten acoso, discriminación o trato humillante en la carrera.',
    comoSeVaAHacer: [
      'Atender consultas mediante una vía confidencial con integrantes capacitados del Centro para escuchar sin juzgar.',
      'Si la persona decide denunciar, acompañarla ante Dirección, tribunales disciplinarios o la red universitaria contra la violencia, y difundir reglas de respeto en aulas, laboratorios y grupos digitales al inicio de cada semestre.',
    ],
  },
  {
    id: 'prop-20',
    numero: '#20',
    area: 'bienestar',
    areaLabel: '04. Interacción Social',
    plazo: 'Inicio y cierre de semestre',
    instancia: 'CEI · Auditorios · Comunidad',
    titulo: 'Actividades culturales y de integración',
    resumen:
      'Organizar bienvenidas para nuevos estudiantes, tardes de películas, ferias y actividades de cierre de semestre.',
    comoSeVaAHacer: [
      'Planificar en fechas a inicios de gestión que no choquen con exámenes o entregas pesadas de laboratorios.',
      'Pedir auditorios con anticipación, abrir espacio a compañeros que hacen música, arte digital o fotografía y eventos culturales.',
    ],
  },

  // 05. ÁREA DE DEPORTES (#21 a #22)
  {
    id: 'prop-21',
    numero: '#21',
    area: 'deportes',
    areaLabel: '05. Deportes',
    plazo: 'Fines de semana / bloques libres',
    instancia: 'CEI · Selecciones · IDH',
    titulo: 'Deporte para desconectarse',
    resumen:
      'Organizar campeonatos relámpago de futsal, básquet, vóley y otras disciplinas que pida la mayoría, además de coordinar las selecciones de la carrera.',
    comoSeVaAHacer: [
      'Reservar canchas universitarias o cercanas en fines de semana o bloques libres con inscripciones accesibles para pagar arbitrajes y trofeos internos.',
      'Usar esos torneos para armar selecciones abiertas hacia los Juegos Intercarreras e Interfacultativos y tramitar respaldo IDH donde la norma lo permite para representación oficial, rindiendo cuentas después.',
    ],
  },
  {
    id: 'prop-22',
    numero: '#22',
    area: 'deportes',
    areaLabel: '05. Deportes',
    plazo: 'Inicio de semestre · Noches',
    instancia: 'CEI · Organizadores gamer',
    titulo: 'Torneos gaming',
    resumen:
      'Realizar torneos competitivos de VALORANT, Dota 2, Super Smash Bros. y otros títulos votados por los estudiantes.',
    comoSeVaAHacer: [
      'Votar los juegos al inicio del semestre, armar llaves públicas en línea y jugar las rondas eliminatorias de noche para no cruzar materias.',
      'Hacer las finales en auditorio o por transmisión, trabajando junto a los organizadores gamer de la carrera con reglas claras y cuentas abiertas.',
    ],
  },

  // 06. OTROS: TECNOLOGÍA, INFRAESTRUCTURA Y FUTURO (#23 a #27)
  {
    id: 'prop-23',
    numero: '#23',
    area: 'tecnologia',
    areaLabel: '06. Otros: Tech y Edificio',
    plazo: 'Diagnóstico inmediato',
    instancia: 'ITIC · DTIC · Dirección · HCF',
    titulo: 'Wi-Fi que funcione donde estudias',
    resumen:
      'Hacer un diagnóstico técnico completo de cobertura y saturación de la red Wi-Fi del edificio para exigir arreglos y reubicación de equipos.',
    situacionActual: 'Los puntos con peor conectividad están en Piso 3, Piso 5 y subsuelo.',
    comoSeVaAHacer: [
      'Medir la señal piso por piso junto a voluntarios, empezando por Piso 3 (incluidos laboratorios sin señal), Piso 5 y el subsuelo.',
      'Separar en el informe qué Access Points maneja la carrera (ITIC) y cuáles dependen del DTIC central de la UMSA para llevar pruebas exactas ante Dirección y HCF y pedir mantenimiento o puntos cableados.',
    ],
  },
  {
    id: 'prop-24',
    numero: '#24',
    area: 'tecnologia',
    areaLabel: '06. Otros: Tech y Edificio',
    plazo: 'Progresivo',
    instancia: 'CEI · Dirección · Autoridades',
    titulo: 'Ambientes para estudiar, descansar y convivir',
    resumen:
      'Ampliar el horario nocturno de las salas de estudio y acondicionar ambientes estudiantiles cómodos con mesas, sillones, buena iluminación, agua potable, microondas y espacio para proyecciones.',
    situacionActual:
      'Hoy solo existen 2 ambientes de estudio para toda la carrera y uno suele cerrar temprano.',
    comoSeVaAHacer: [
      'Recuperar el ambiente del Centro tras tres años cerrado, reclamar arreglo de mesas, sillas y enchufes en aulas deterioradas, e ir sumando sillones, microondas y dispensadores de agua con fondos del Centro, actividades de recaudación y gestión ante autoridades.',
    ],
  },
  {
    id: 'prop-25',
    numero: '#25',
    area: 'tecnologia',
    areaLabel: '06. Otros: Tech y Edificio',
    plazo: 'Aviso de 15 días + control',
    instancia: 'CEI · Dirección · Decanato',
    titulo: 'Casilleros seguros y vigilancia en Piso 1',
    resumen:
      'Recuperar los casilleros abandonados o tomados por otras carreras, asignarlos por sorteo a estudiantes de Informática y asegurar cámaras funcionales con respuesta rápida ante robos.',
    situacionActual:
      'Hay unos 200 casilleros en Piso 1 sin control (hasta de otras carreras) y solo 1 cámara en el pasillo que no se sabe si sirve.',
    comoSeVaAHacer: [
      'Hacer un inventario físico de los cerca de 200 casilleros del Piso 1 y publicar un aviso de 15 días en pasillos y redes antes de retirar candados abandonados o de personas ajenas a la carrera.',
      'Revisar con Dirección y Decanato si la única cámara del pasillo funciona para reactivarla, pedir más cámaras y acordar revisión rápida de grabaciones ante cualquier denuncia de robo.',
    ],
  },
  {
    id: 'prop-26',
    numero: '#26',
    area: 'tecnologia',
    areaLabel: '06. Otros: Tech y Edificio',
    plazo: 'Continuo',
    instancia: 'Estudiantes · Grupos · Egresados',
    titulo: 'Observatorio de nuevas tecnologías',
    resumen:
      'Seguir de cerca las áreas que están cambiando la profesión (IA, Ciberseguridad, Cloud, Ciencia de Datos, Automatización, Robótica y Desarrollo) para anticipar contenidos útiles.',
    comoSeVaAHacer: [
      'Juntar a estudiantes de últimos semestres, grupos de estudio y egresados que ya trabajan en el rubro.',
      'Publicar resúmenes cortos sobre qué tecnologías piden los proyectos actuales y convertir eso en charlas o recomendaciones para materias electivas y talleres.',
    ],
  },
  {
    id: 'prop-27',
    numero: '#27',
    area: 'tecnologia',
    areaLabel: '06. Otros: Tech y Edificio',
    plazo: 'Continuo',
    instancia: 'Docentes · Graduados · Grupos',
    titulo: 'Prepararnos para la era de la IA',
    resumen:
      'Impulsar talleres prácticos y espacios de charla sobre programación asistida, herramientas generativas, investigación con IA, seguridad informática, ética e impacto en el empleo.',
    comoSeVaAHacer: [
      'Convocar a docentes, graduados y miembros de grupos de estudio para mostrar con ejercicios reales cómo usar herramientas de IA sin perder base técnica ni cometer fallas de seguridad.',
      'Abrir charlas directas sobre qué habilidades siguen marcando diferencia para conseguir trabajo.',
    ],
  },
];

export const CRONOGRAMA = [
  {
    area: '01. Institucional (#01–#07)',
    hitos:
      'Rendición de cuentas semestral (#01), Mapa de problemas del edificio (#02), Consultas antes de votar en HCC/HCF (#03), Seguimiento de reclamos (#04), Guías 1-min (#05), Guardias CEI (#06) y Pago puntual a auxiliares (#07).',
    plazo: 'Desde el Día 1 y semanal/semestral',
    verificacion: 'DAF + Área Desconcentrada + Kárdex + HCF/HCC',
  },
  {
    area: '02. Académico (#08–#13)',
    hitos:
      'Preaviso de 2h (#08), Notas en SSA antes de finales (#09), Evaluación docente (#10), Defensa de menciones (#11), Invierno/Verano planificados (#12) y Revisión de prerrequisitos (#13).',
    plazo: 'Cada semestre y gestión',
    verificacion: 'HCC + CAC + Comisión de Evaluación Docente',
  },
  {
    area: '03. Extensión (#14–#17)',
    hitos:
      'Aval y certificados QR a grupos de estudio (#14), Registro y charlas de egresados (#15), Hackathons interdisciplinarias (#16) y Red de eventos con reciprocidad (#17).',
    plazo: 'Continuo y semestral',
    verificacion: 'HCC + CEI + Grupos (ICPC, SCE, ADC, AWS) + Centros UMSA',
  },
  {
    area: '04. Interacción Social (#18–#20)',
    hitos:
      'Guía de citas en Bienestar Social y talleres de estrés (#18), Canal confidencial de prevención del acoso (#19) y Bienvenidas/actividades culturales (#20).',
    plazo: 'Inicio, parciales y cierre de semestre',
    verificacion: 'Bienestar Social + Psicología + Dirección + Red UMSA',
  },
  {
    area: '05. Deportes (#21–#22)',
    hitos:
      'Torneos relámpago de futsal/básquet/vóley y selecciones con respaldo IDH (#21), más torneos gaming nocturnos de VALORANT, Dota 2 y Smash (#22).',
    plazo: 'Fines de semana, noches y cada semestre',
    verificacion: 'CEI + Organizadores gamer + Rendición de cuentas',
  },
  {
    area: '06. Otros: Tech y Edificio (#23–#27)',
    hitos:
      'Diagnóstico Wi-Fi en Piso 3, 5 y subsuelo (#23), Salas nocturnas y mobiliario (#24), Inventario de ~200 casilleros Piso 1 y cámaras (#25), Observatorio Tech (#26) y Talleres Era de la IA (#27).',
    plazo: 'Inmediato (15 días casilleros) y continuo',
    verificacion: 'ITIC + DTIC + Dirección + Decanato + HCF',
  },
];

export const PILARES_PUG = [
  {
    letra: 'P',
    nombre: 'Participación',
    lema: 'Punto de partida',
    color: 'blue',
    descripcion:
      'Creemos en la participación estudiantil como punto de partida. Ninguna decisión en HCC o HCF debe tomarse a espaldas de las bases: consultas previas por semestre y mención (#03), asambleas y seguimiento real de reclamos (#04).',
  },
  {
    letra: 'U',
    nombre: 'Unión',
    lema: 'Nuestra fortaleza',
    color: 'red',
    descripcion:
      'Después de 3 años sin Centro de Estudiantes, Informática necesita reconstruir comunidad entre menciones (#11), grupos de estudio (#14), egresados (#15), deportes (#21–#22) y espacios seguros para todos (#19).',
  },
  {
    letra: 'G',
    nombre: 'Gestión',
    lema: 'Ideas en acciones',
    color: 'yellow',
    descripcion:
      'Un Centro no firma resoluciones por su cuenta: da la cara, presenta propuestas concretas, las defiende en los Consejos y sigue cada trámite hasta que salga: cuentas claras (#01), reglas en SSA (#09), Wi-Fi (#23) y casilleros (#25).',
  },
];

export const QUICK_BOT_QUESTIONS = [
  { id: 'habilitacion', label: '¿Por qué somos el único frente habilitado?' },
  { id: 'institucional', label: '¿Qué proponen en cuentas, Kárdex y reclamos?' },
  { id: 'academico', label: '¿Qué son el Preaviso 2h y Primero tus notas?' },
  { id: 'edificio', label: '¿Qué harán con el Wi-Fi, salas y casilleros?' },
  { id: 'extension', label: '¿Cómo apoyarán a grupos de estudio e IA?' },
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
      'Frente a las dudas que circulan: PUG cumplió en plazo y forma con los requisitos de la Convocatoria 2026 (Art. 11 inc. c) ante el Comité Electoral, que es la instancia autónoma encargada de habilitar frentes. Presentación del plan: martes 15 (18:00) y votación: jueves 17 de diciembre. Nuestro compromiso es dar la cara con rendición de cuentas semestral (#01), consultas previas (#03) y seguimiento real de reclamos (#04).'
    );
  }

  if (
    q.includes('wifi') ||
    q.includes('wi-fi') ||
    q.includes('internet') ||
    q.includes('casillero') ||
    q.includes('camara') ||
    q.includes('sala') ||
    q.includes('edificio') ||
    q.includes('piso')
  ) {
    return (
      'En 06. Otros: Tech y Edificio (#23–#25): 1) Diagnóstico técnico de Wi-Fi piso por piso (Piso 3, Piso 5 y subsuelo), separando Access Points de ITIC y DTIC para exigir mantenimiento o puntos cableados. 2) Recuperar el ambiente del Centro y ampliar horario nocturno de salas de estudio con mesas, sillas, enchufes, agua y microondas. 3) Inventario físico de los ~200 casilleros del Piso 1 con aviso de 15 días para retirarlos y sortearlos a Informática, más reactivación/pedido de cámaras en el pasillo.'
    );
  }

  if (
    q.includes('ia') ||
    q.includes('observatorio') ||
    q.includes('grupo') ||
    q.includes('icpc') ||
    q.includes('sce') ||
    q.includes('certificado') ||
    q.includes('egresad') ||
    q.includes('hackathon')
  ) {
    return (
      'En Extensión (#14–#17) y Tech (#26–#27): 1) Aprobar en HCC un aval académico sencillo para grupos de estudio (ICPC UMSA, SCE, ADC, AWS, etc.) y emitir certificados con QR sin firmas informales. 2) Registro de egresados para charlas reales sobre entrevistas y mercado. 3) Hackathons interdisciplinarias con Derecho, Economía, Medicina, Arquitectura y Ciencias Puras. 4) Observatorio de nuevas tecnologías y talleres prácticos para la era de la IA.'
    );
  }

  if (
    q.includes('2h') ||
    q.includes('preaviso') ||
    q.includes('nota') ||
    q.includes('ssa') ||
    q.includes('docente') ||
    q.includes('mencion') ||
    q.includes('invierno') ||
    q.includes('verano') ||
    q.includes('prerrequisito') ||
    q.includes('academic')
  ) {
    return (
      'En 02. Área Académica (#08–#13): 1) Regla de preaviso de 2 horas para suspender o cambiar aula (#08). 2) Resolución en HCC para que las notas estén en ssainformatica.umsa.bo antes del examen final y segunda instancia (#09). 3) Reactivar la evaluación docente sin el docente presente (#10). 4) Defensa de menciones (Redes, Industrial, Ciencias) frente al tope de 15 inscritos (#11), cursos de invierno/verano planificados (#12) y revisión de prerrequisitos en CAC (#13).'
    );
  }

  if (
    q.includes('cuenta') ||
    q.includes('dinero') ||
    q.includes('transparen') ||
    q.includes('kardex') ||
    q.includes('reclamo') ||
    q.includes('auxiliar') ||
    q.includes('daf') ||
    q.includes('institucional')
  ) {
    return (
      'En 01. Área Institucional (#01–#07): pediremos por carta a la DAF y Área Desconcentrada el monto real asignado al Centro para publicar ingresos y gastos cada semestre (#01), llevaremos un Mapa público de problemas del edificio (#02), haremos encuestas antes de votar en HCC/HCF (#03), seguimiento semanal a reclamos (#04), guías «Tu trámite en 1 minuto» (#05), guardias presenciales en el Centro (#06) y seguimiento semanal de planillas de auxiliares en Decanato y DAF (#07).'
    );
  }

  if (
    q.includes('psicolog') ||
    q.includes('estres') ||
    q.includes('acoso') ||
    q.includes('segur') ||
    q.includes('cultura') ||
    q.includes('bienestar')
  ) {
    return (
      'En 04. Área de Interacción Social (#18–#20): 1) Guía clara para pedir cita gratuita en Bienestar Social del Monoblock y talleres de manejo del estrés con Psicología antes de exámenes (#18). 2) Canal confidencial de escucha y acompañamiento ante acoso o discriminación (#19). 3) Bienvenidas y actividades culturales fuera de fechas de exámenes (#20).'
    );
  }

  if (
    q.includes('deporte') ||
    q.includes('futsal') ||
    q.includes('gaming') ||
    q.includes('valorant') ||
    q.includes('dota') ||
    q.includes('smash')
  ) {
    return (
      'En 05. Área de Deportes (#21–#22): organizaremos campeonatos relámpago de futsal, básquet y vóley en fines de semana para armar selecciones abiertas con respaldo IDH (#21), además de torneos gaming de VALORANT, Dota 2 y Super Smash Bros. con eliminatorias de noche para no cruzar materias (#22).'
    );
  }

  if (q.includes('quien') || q.includes('deymar') || q.includes('ejecutivo') || q.includes('plancha')) {
    return (
      'PUG (Participación, Unión y Gestión) es el frente estudiantil para el CEI y Co-Gobierno de Informática (FCPN - UMSA) 2026–2028, encabezado por Univ. Deymar Brian Patty Montoya como candidato a Primer Secretario Ejecutivo, con 27 propuestas concretas ordenadas en las 6 áreas de la Convocatoria.'
    );
  }

  if (q.includes('red') || q.includes('whatsapp') || q.includes('tiktok') || q.includes('facebook') || q.includes('grupo')) {
    return (
      'Puedes unirte a nuestros canales oficiales directamente desde la página: Grupo de WhatsApp, TikTok (@pug_informatica) y nuestra página oficial de Facebook.'
    );
  }

  return (
    '¡Hola! Soy InforBot PUG. Puedo explicarte cualquiera de nuestras 27 propuestas oficiales 2026–2028 en las 6 áreas de la Convocatoria: Institucional (#01–#07), Académico (#08–#13), Extensión (#14–#17), Interacción Social (#18–#20), Deportes (#21–#22) y Tech y Edificio (#23–#27).'
  );
}
