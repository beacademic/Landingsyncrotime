import type { Article } from "@/lib/articles";

/**
 * Comparación con aSc TimeTables. Solo datos publicados en asctimetables.com el día de revisión;
 * al actualizar la tabla, actualizar también la fecha.
 */
export const ASC_ALTERNATIVE: Article = {
  locale: "es",
  slug: "alternativa-asc-horarios",
  title: "Alternativa a aSc Horarios en línea",
  description:
    "SyncroTime frente a aSc TimeTables: dónde funciona cada uno, cómo se prueba, precio y en qué casos conviene cada programa de horarios escolares.",
  navLabel: "Alternativa a aSc Horarios",
  h1: "Alternativa a aSc Horarios: comparación con SyncroTime",
  intro:
    "aSc TimeTables (aSc Horarios) y SyncroTime generan horarios escolares de forma automática. Se diferencian sobre todo en dónde funcionan, cómo se prueban, cómo se cobran y qué módulos incluyen.",
  note: "Esta comparación la publica SyncroTime. Los datos de aSc se revisaron en su sitio el 27 de noviembre de 2026; confirme condiciones y precios con el proveedor. Las marcas pertenecen a sus dueños.",
  table: {
    caption: "Comparación entre SyncroTime y aSc TimeTables",
    head: ["Aspecto", "SyncroTime", "aSc TimeTables"],
    rows: [
      ["Dónde funciona", "En la nube, desde el navegador", "En línea o programa para Windows que funciona sin internet"],
      ["Generación automática", "Sí", "Sí"],
      ["Prueba", "7 días, sin tarjeta, con exportación a Excel y a PDF con sello de agua", "Prueba sin la función de exportar y con marca de agua en las impresiones"],
      ["Precio", "USD 42 al mes o USD 400 al año", "A pedido"],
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
    { q: "¿SyncroTime importa archivos de aSc Horarios?", a: "No de forma directa. Los datos se cargan a mano o con archivos CSV de docentes, cursos, asignaturas y salas." },
    { q: "¿SyncroTime es gratis?", a: "No. Tiene una prueba de 7 días sin tarjeta de crédito; después cuesta USD 42 al mes o USD 400 al año." },
    { q: "¿Sirve para colegios en Chile?", a: "Sí. Si además necesita validar la regla 65/35 y las horas PIE, BE Academic ofrece SyncroEdu." },
  ],
  ctaTitle: "Pruébelo con los datos de su colegio",
  ctaText: "Cargue sus docentes, cursos, asignaturas y salas, genere el horario y expórtelo durante la prueba.",
  ctaTrial: "Probar gratis 7 días",
  secondary: { href: "/es/como-hacer-un-horario-escolar/", label: "Guía para hacer horarios" },
  sources: { title: "Fuente", links: [{ url: "https://www.asctimetables.com/", label: "Sitio de aSc TimeTables" }] },
};
