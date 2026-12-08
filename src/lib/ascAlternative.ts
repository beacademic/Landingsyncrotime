import type { Article } from "@/lib/articles";

/**
 * Comparación con aSc TimeTables. Solo datos publicados en asctimetables.com el día de revisión;
 * al actualizar la tabla, actualizar también la fecha.
 */
export const ASC_ALTERNATIVE: Article = {
  locale: "es",
  slug: "alternativa-asc-horarios",
  title: "aSc Horarios: qué es, precio y alternativas",
  description:
    "Qué es aSc Horarios, si es gratis, cuánto cuesta, si funciona en Mac y cómo se compara con SyncroTime, una alternativa en línea con precio publicado.",
  languages: {
    "es-CL": "https://beacademics.com/recursos/syncroedu-y-asc-horarios/",
    es: "https://syncrotime.com/es/alternativa-asc-horarios/",
    "x-default": "https://syncrotime.com/es/alternativa-asc-horarios/",
  },
  navLabel: "Alternativa a aSc Horarios",
  h1: "aSc Horarios: qué es, precio y una alternativa en línea",
  intro:
    "aSc Horarios (aSc TimeTables) es un programa de la empresa eslovaca Applied Software Consultants que genera horarios escolares de forma automática. SyncroTime es una alternativa en línea, con precio publicado y prueba de 7 días, para colegios y universidades de México, Colombia y otros países. Si su colegio está en Chile, revise también SyncroEdu.",
  note: "Esta comparación la publica SyncroTime. Los datos de aSc se revisaron en su sitio el 8 de diciembre de 2026; confirme condiciones y precios con el proveedor. Las marcas pertenecen a sus dueños.",
  table: {
    caption: "Comparación entre SyncroTime y aSc TimeTables",
    head: ["Aspecto", "SyncroTime", "aSc TimeTables"],
    rows: [
      ["Dónde funciona", "En la nube, desde el navegador", "En línea (Mac, Windows, Linux y ChromiumOS) o programa para Windows que funciona sin internet"],
      ["Generación automática", "Sí", "Sí"],
      ["Prueba", "7 días, sin tarjeta, con exportación a Excel y a PDF con sello de agua", "Prueba sin límite de tiempo, sin la función de exportar y con marca de agua en las impresiones"],
      ["Precio", "USD 42 al mes o USD 400 al año", "No publicado en su sitio"],
      ["Sustituciones", "No incluye un módulo de sustituciones", "Incluye módulo de sustituciones"],
      ["Aplicación móvil", "No tiene aplicación propia", "Tiene aplicación móvil"],
    ],
  },
  steps: [
    { title: "Cuándo conviene aSc TimeTables", text: ["Si necesita trabajar sin internet en un computador con Windows, o quiere gestionar las sustituciones y usar una aplicación móvil dentro del mismo producto."] },
    { title: "Cuándo conviene SyncroTime", text: ["Si prefiere trabajar desde el navegador sin instalar nada, conocer el precio antes de contactar a un vendedor y probar la exportación a PDF y Excel antes de pagar."] },
    {
      title: "Cómo cambiar de programa",
      text: [
        "SyncroTime carga docentes, cursos, asignaturas y salas desde archivos CSV. No lee directamente archivos de aSc, por lo que debe preparar esas listas en una planilla y revisar las restricciones de cada docente.",
        "Conviene generar un horario de prueba con los datos reales y compararlo con el actual antes de decidir.",
      ],
    },
  ],
  faqTitle: "Preguntas frecuentes",
  faqs: [
    { q: "¿aSc Horarios es gratis?", a: "Tiene una prueba gratuita sin límite de tiempo, que no permite exportar y pone marca de agua en las impresiones. Para usarlo sin esas restricciones hay que comprar la licencia." },
    { q: "¿Cuánto cuesta aSc Horarios?", a: "Su sitio no publicaba precios al 8 de diciembre de 2026; hay que consultarlos con el proveedor. SyncroTime cuesta USD 42 al mes o USD 400 al año." },
    { q: "¿aSc Horarios funciona en Mac?", a: "Sí, en su versión en línea. El programa que se instala es solo para Windows. SyncroTime también funciona en Mac, desde el navegador." },
    { q: "¿Conviene descargar aSc Horarios full o con crack?", a: "No. Es una copia sin licencia y puede traer programas maliciosos que expongan los datos de su colegio. Use la prueba oficial de aSc o la prueba de 7 días de SyncroTime." },
    { q: "¿Qué alternativas hay a aSc Horarios?", a: "SyncroTime, si busca un generador en línea para colegios o universidades. SyncroEdu, si es un colegio chileno que además debe revisar la regla 65/35 y las horas PIE. También existen Peñalara GHC, Horaliza y DsHorario, entre otros." },
    { q: "¿SyncroTime importa archivos de aSc Horarios?", a: "No de forma directa. Los datos se cargan a mano o con archivos CSV de docentes, cursos, asignaturas y salas." },
    { q: "¿SyncroTime es gratis?", a: "No. Tiene una prueba de 7 días sin tarjeta de crédito; después cuesta USD 42 al mes o USD 400 al año." },
    { q: "¿SyncroTime se puede usar en México, Colombia y otros países?", a: "Sí. Funciona desde el navegador, se contrata en línea y se cobra en dólares. No valida la normativa laboral o educativa de cada país." },
    { q: "¿Sirve para colegios en Chile?", a: "Sí. Si además necesita validar la regla 65/35 y las horas PIE, BE Academic ofrece SyncroEdu." },
  ],
  ctaTitle: "Pruébelo con los datos de su colegio",
  ctaText: "Cargue sus docentes, cursos, asignaturas y salas, genere el horario y expórtelo durante la prueba.",
  ctaTrial: "Probar gratis 7 días",
  secondary: { href: "/es/como-hacer-un-horario-escolar/", label: "Guía para hacer horarios" },
  sources: { title: "Fuentes y más información", links: [{ url: "https://www.asctimetables.com/", label: "Sitio de aSc TimeTables" }, { url: "https://www.asctimetables.com/a/prices", label: "Prueba y precios de aSc TimeTables" }, { url: "https://beacademics.com/recursos/syncroedu-y-asc-horarios/", label: "SyncroEdu y aSc Horarios, para colegios en Chile" }] },
};
