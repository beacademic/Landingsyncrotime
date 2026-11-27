/**
 * Guía "Cómo hacer un horario escolar sin topes" (solo en español). Describe un método general y, al mencionar
 * SyncroTime, solo funciones que la plataforma ya tiene.
 */
export const GUIDE_SLUG = "como-hacer-un-horario-escolar";
export const GUIDE_PATH = `/es/${GUIDE_SLUG}/`;

export const SCHEDULE_GUIDE = {
  title: "Cómo hacer un horario escolar sin topes: guía paso a paso",
  description:
    "Guía para armar un horario escolar sin cruces de docentes ni salas: datos que necesita, orden de trabajo, restricciones y revisión final.",
  navLabel: "Guía para hacer horarios",
  h1: "Cómo hacer un horario escolar sin topes",
  intro:
    "Un tope ocurre cuando un docente, un curso o una sala quedan asignados a dos actividades en el mismo bloque. Se evitan ordenando bien los datos antes de empezar y resolviendo primero lo más difícil.",
  steps: [
    {
      title: "1. Defina la jornada",
      text: ["Anote los días de clases, la cantidad de bloques por día, su duración y los recreos. Todo el horario se arma sobre esta grilla; cambiarla después obliga a rehacer buena parte del trabajo."],
    },
    {
      title: "2. Reúna los datos",
      text: [
        "Necesita la lista de docentes con sus horas de contrato y disponibilidad, los cursos, las asignaturas con sus horas semanales y las salas, incluidos laboratorios, gimnasio y salas de computación.",
        "Antes de seguir, compruebe que las horas del plan de estudio de cada curso quepan en la jornada y que las horas asignadas a cada docente no superen su contrato.",
      ],
    },
    {
      title: "3. Separe las reglas obligatorias de las preferencias",
      text: [
        "Obligatorio es lo que, si no se cumple, deja el horario inservible: un docente que no está un día, una sala especializada única o un máximo legal de horas.",
        "Preferencia es lo deseable: pocas ventanas, asignaturas distribuidas en distintos días o un máximo de horas seguidas. Anotarlas aparte evita que una preferencia bloquee una solución válida.",
      ],
    },
    {
      title: "4. Ubique primero lo más difícil",
      text: ["Empiece por los docentes con menos disponibilidad, las salas compartidas y las clases de bloques dobles. Lo flexible se acomoda después; al revés, los últimos casos suelen quedar sin espacio."],
    },
    {
      title: "5. Revise cruces, ventanas y carga",
      text: [
        "Revise el horario tres veces: por docente, por curso y por sala. En cada vista busque bloques duplicados, horas faltantes, ventanas excesivas y días muy cargados.",
        "Comparta una versión preliminar con el equipo antes de publicarlo.",
      ],
    },
    {
      title: "6. Guarde versiones",
      text: ["Los cambios de última hora son habituales. Conservar cada versión permite volver atrás y explicar qué cambió."],
    },
  ],
  checklistTitle: "Lista de comprobación antes de publicar",
  checklist: [
    "Ningún docente, curso o sala aparece dos veces en el mismo bloque.",
    "Cada curso completa las horas semanales de todas sus asignaturas.",
    "Se respetan los días y bloques en que cada docente no está disponible.",
    "Las clases que requieren una sala especial la tienen asignada.",
    "Las horas de cada docente coinciden con lo asignado en su contrato.",
  ],
  faqs: [
    { q: "¿Cuánto demora hacer un horario escolar?", a: "A mano depende del tamaño del establecimiento y de sus restricciones, y suele requerir varias rondas de ajustes. Un generador automático calcula la distribución a partir de los datos y las reglas que usted carga." },
    { q: "¿Se puede hacer el horario en Excel?", a: "Sí, para establecimientos pequeños. La dificultad es que la planilla no detecta por sí sola los cruces entre cursos, docentes y salas, salvo que se construyan esas comprobaciones." },
    { q: "¿Qué hacer si no existe una solución sin topes?", a: "Revise las reglas obligatorias: casi siempre hay una disponibilidad demasiado estrecha, una sala sobreutilizada o más horas asignadas que bloques disponibles." },
  ],
  ctaTitle: "Genere el horario automáticamente",
  ctaText: "SyncroTime arma el horario a partir de sus docentes, salas y restricciones, detecta topes al editarlo y exporta a PDF y Excel.",
  ctaTrial: "Probar gratis 7 días",
} as const;
