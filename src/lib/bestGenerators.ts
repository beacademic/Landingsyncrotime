import type { Article } from "@/lib/articles";

/**
 * Comparativas "mejor generador de horarios" para colegios y universidades. Solo datos publicados por cada
 * proveedor en las páginas de `sources`; al actualizar una tabla, actualizar también la fecha de NOTE.
 */
const NOTE =
  "Esta comparación la publica BE Academic, que desarrolla SyncroTime y SyncroEdu. Los datos de los demás programas se revisaron en sus sitios el 8 de diciembre de 2026; que una función no aparezca no significa que el producto no la tenga. Las marcas pertenecen a sus dueños.";

const SYNCROTIME = "7 días gratis, sin tarjeta. Después, USD 42 al mes o USD 400 al año";

export const BEST_SCHOOLS: Article = {
  locale: "es",
  slug: "mejor-generador-de-horarios-para-colegios",
  title: "Mejor generador de horarios para colegios: cómo elegir",
  description:
    "Compare SyncroTime, aSc TimeTables, FET, Prime Timetable y Horaliza: cómo se usan, cuánto cuesta probarlos y cuál conviene según su colegio.",
  navLabel: "Comparar generadores para colegios",
  h1: "¿Cuál es el mejor generador de horarios para colegios?",
  intro:
    "Depende de lo que necesite. SyncroTime conviene si quiere generar el horario en línea, sin instalar nada y con precio publicado. FET, si busca un programa gratuito. aSc TimeTables, si necesita trabajar sin internet o gestionar sustituciones. Para un colegio chileno que debe revisar la regla 65/35 y las horas PIE, la opción de BE Academic es SyncroEdu.",
  note: NOTE,
  table: {
    caption: "Comparación de generadores de horarios para colegios",
    head: ["Programa", "Cómo se usa", "Prueba y precio", "Conviene si"],
    rows: [
      ["SyncroTime", "En línea, desde el navegador", SYNCROTIME, "Quiere generar el horario por su cuenta y exportarlo a PDF y Excel"],
      ["aSc TimeTables", "En línea o programa para Windows que funciona sin internet", "Prueba sin exportar y con marca de agua. Precio no publicado", "Necesita sustituciones y aplicación móvil"],
      ["FET", "Programa que se descarga", "Gratuito, software libre", "No tiene presupuesto"],
      ["Prime Timetable", "En línea", "Plan gratuito de evaluación y prueba de 30 días", "Busca otra opción en línea, con planes según la cantidad de docentes"],
      ["Horaliza", "En línea, para colegios de Chile", "Gratis hasta 5 generaciones. Pro: $14.990 CLP por 90 días", "Es un colegio chileno y quiere partir desde un Excel"],
    ],
  },
  steps: [
    {
      title: "Qué debe tener un buen generador de horarios",
      text: [
        "Debe evitar cruces de docentes, cursos y salas, y respetar la disponibilidad de cada docente. También conviene que limite las ventanas y las horas seguidas, que permita corregir a mano y que guarde versiones.",
        "Pruebe siempre con los datos reales de su colegio. Un horario de ejemplo con pocos docentes no muestra cómo responde el programa a sus restricciones.",
      ],
    },
    {
      title: "Cuánto demora en generar un horario",
      text: ["En SyncroTime la generación toma unos 15 minutos en promedio, y puede ser menos según la complejidad del horario. A eso se suma el tiempo de cargar docentes, cursos, salas y restricciones."],
    },
    {
      title: "Si su colegio está en Chile",
      text: ["SyncroTime no calcula horas lectivas y no lectivas. SyncroEdu, también de BE Academic, revisa la regla 65/35 de la Ley 20.903 y las horas PIE del Decreto 170, y gestiona los reemplazos. Está en beacademics.com/syncroedu."],
    },
  ],
  faqTitle: "Preguntas frecuentes",
  faqs: [
    { q: "¿Hay un generador de horarios escolares gratis?", a: "Sí. FET es software libre y gratuito. Horaliza permite hasta 5 generaciones sin costo. SyncroTime es de pago, con una prueba gratuita de 7 días." },
    { q: "¿Qué generador de horarios funciona en línea?", a: "SyncroTime, Prime Timetable y Horaliza funcionan en línea. aSc TimeTables tiene versión en línea y programa para Windows." },
    { q: "¿Qué programa sirve para un colegio chileno?", a: "Si solo necesita el horario, puede usar SyncroTime. Si además debe revisar la regla 65/35 y las horas PIE, SyncroEdu está hecho para colegios chilenos." },
  ],
  ctaTitle: "Pruebe SyncroTime con los datos de su colegio",
  ctaText: "Cargue docentes, cursos y salas, genere el horario y compárelo con el actual.",
  ctaTrial: "Probar gratis 7 días",
  secondary: { href: "/es/alternativa-asc-horarios/", label: "SyncroTime y aSc Horarios" },
  sources: {
    title: "Fuentes",
    links: [
      { url: "https://www.asctimetables.com/a/prices", label: "aSc TimeTables" },
      { url: "https://lalescu.ro/liviu/fet/", label: "FET" },
      { url: "https://primetimetable.com/", label: "Prime Timetable" },
      { url: "https://horaliza.cl/generador", label: "Horaliza" },
    ],
  },
};

export const BEST_UNIVERSITIES: Article = {
  locale: "es",
  slug: "mejor-generador-de-horarios-para-universidades",
  title: "Mejor generador de horarios para universidades",
  description:
    "SyncroTime, UniTime, FET y Prime Timetable para universidades e institutos: cómo se usan, precio y cuál conviene según el tamaño de la institución.",
  navLabel: "Comparar generadores para universidades",
  h1: "¿Cuál es el mejor generador de horarios para universidades?",
  intro:
    "Depende del tamaño y de lo que deba resolver. SyncroTime conviene a institutos, facultades y carreras que quieren un horario sin cruces de docentes ni salas, en línea y sin un proyecto de instalación. UniTime conviene a universidades que también deben programar exámenes y asignar estudiantes a cursos.",
  note: NOTE,
  table: {
    caption: "Comparación de generadores de horarios para universidades",
    head: ["Programa", "Cómo se usa", "Prueba y precio", "Conviene si"],
    rows: [
      ["SyncroTime", "En línea, desde el navegador", SYNCROTIME, "Es un instituto, facultad o carrera y quiere partir sin instalar nada"],
      ["UniTime", "Sistema de código abierto, con demostración en línea", "Gratuito, software libre", "Debe programar también exámenes, eventos y estudiantes"],
      ["FET", "Programa que se descarga", "Gratuito, software libre", "No tiene presupuesto"],
      ["Prime Timetable", "En línea", "Plan gratuito de evaluación y prueba de 30 días", "Busca otra opción en línea, con planes según la cantidad de docentes"],
    ],
  },
  steps: [
    {
      title: "Qué revisar en educación superior",
      text: [
        "Revise que el programa respete la disponibilidad de los docentes por hora, que reparta laboratorios y salas compartidas sin traslapes y que permita recalcular cuando cambia un docente.",
        "Defina también si necesita horarios por sección o por estudiante. SyncroTime trabaja por sección: cada grupo que comparte horario se ingresa como un curso. No inscribe estudiantes ni programa exámenes.",
      ],
    },
    {
      title: "Cuánto demora en generar un horario",
      text: ["En SyncroTime la generación toma unos 15 minutos en promedio, y puede ser menos según la complejidad del horario."],
    },
  ],
  faqTitle: "Preguntas frecuentes",
  faqs: [
    { q: "¿Hay un generador de horarios universitarios gratis?", a: "Sí. UniTime y FET son software libre y gratuito. SyncroTime es de pago, con una prueba gratuita de 7 días." },
    { q: "¿SyncroTime sirve para una universidad completa?", a: "Sirve para generar horarios por sección, con docentes, asignaturas, salas y cursos ilimitados. Si necesita inscripción de estudiantes o programación de exámenes, requiere otro sistema, como UniTime." },
    { q: "¿Sirve para que un estudiante arme su propio horario?", a: "No. SyncroTime es para la institución que programa las clases, no para elegir ramos de forma individual." },
  ],
  ctaTitle: "Pruebe SyncroTime con una carrera",
  ctaText: "Cargue docentes, secciones y salas de una carrera, genere el horario y compárelo con el actual.",
  ctaTrial: "Probar gratis 7 días",
  secondary: { href: "/es/horarios-universitarios/", label: "SyncroTime para universidades" },
  sources: {
    title: "Fuentes",
    links: [
      { url: "https://www.unitime.org/", label: "UniTime" },
      { url: "https://lalescu.ro/liviu/fet/", label: "FET" },
      { url: "https://primetimetable.com/", label: "Prime Timetable" },
    ],
  },
};
