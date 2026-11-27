import type { Article } from "@/lib/articles";

/** Guia em português (Brasil). Só cita funções que o SyncroTime já tem. */
export const PT_GUIDE: Article = {
  locale: "pt",
  slug: "como-fazer-horario-escolar",
  title: "Como fazer horário escolar: guia e programa",
  description:
    "Passo a passo para montar o horário escolar sem choques de professores, turmas ou salas, e o que avaliar em um programa gerador de horários.",
  navLabel: "Como fazer horário escolar",
  h1: "Como fazer o horário escolar sem choques",
  intro:
    "Há um choque quando um professor, uma turma ou uma sala ficam com duas atividades na mesma aula. Para evitar, organize os dados antes de começar e resolva primeiro o que é mais difícil.",
  steps: [
    { title: "1. Defina a grade de aulas", text: ["Anote os dias letivos, o número de aulas por dia, a duração de cada uma e os intervalos. Todo o horário é montado sobre essa grade; mudá-la depois obriga a refazer boa parte do trabalho."] },
    {
      title: "2. Reúna os dados",
      text: [
        "Você precisa da lista de professores com carga horária e disponibilidade, das turmas, das disciplinas com aulas semanais e das salas, incluindo laboratórios, quadra e sala de informática.",
        "Antes de continuar, confira se as aulas de cada turma cabem na grade e se as aulas atribuídas a cada professor não passam da carga contratada.",
      ],
    },
    {
      title: "3. Separe regras obrigatórias de preferências",
      text: [
        "Obrigatório é aquilo que, se não for cumprido, torna o horário inútil: o professor que não vai em um dia, a sala especializada única ou um limite legal de horas.",
        "Preferência é o desejável: poucas janelas, disciplinas distribuídas em dias diferentes ou um limite de aulas seguidas. Anotar à parte evita que uma preferência impeça uma solução válida.",
      ],
    },
    { title: "4. Encaixe primeiro o mais difícil", text: ["Comece pelos professores com menos disponibilidade, pelas salas compartilhadas e pelas aulas geminadas. O que é flexível se acomoda depois."] },
    {
      title: "5. Revise choques, janelas e carga",
      text: ["Revise o horário três vezes: por professor, por turma e por sala. Procure aulas duplicadas, aulas faltando, janelas excessivas e dias muito carregados. Compartilhe uma versão preliminar com a equipe antes de publicar."],
    },
    {
      title: "Planilha ou programa para fazer horário escolar?",
      text: [
        "A planilha funciona em escolas pequenas, mas não detecta sozinha os choques entre turmas, professores e salas, a menos que você construa essas verificações.",
        "Um gerador de horário escolar calcula a distribuição a partir dos dados e das restrições. Antes de escolher, verifique se ele respeita a disponibilidade de cada professor e as salas, se permite carregar dados em lote, se deixa ajustar o resultado à mão e em quais formatos exporta.",
      ],
    },
    {
      title: "Como montar o horário no SyncroTime",
      text: [
        "Cadastre professores, turmas, disciplinas e salas, um a um ou por carga em massa com arquivos CSV. Defina disponibilidades e limites de aulas, gere o horário, ajuste o que precisar e exporte em PDF ou Excel.",
        "O SyncroTime é um serviço pago: o teste gratuito dura 7 dias e não pede cartão de crédito. Depois, o plano custa US$ 42 por mês ou US$ 400 por ano.",
      ],
    },
  ],
  checklistTitle: "Conferência antes de publicar",
  checklist: [
    "Nenhum professor, turma ou sala aparece duas vezes na mesma aula.",
    "Cada turma completa as aulas semanais de todas as disciplinas.",
    "Os dias e horários em que cada professor não pode são respeitados.",
    "As aulas que exigem sala especial têm a sala atribuída.",
    "As aulas de cada professor conferem com a carga contratada.",
  ],
  faqTitle: "Perguntas frequentes",
  faqs: [
    { q: "Existe programa gratuito para montar horário escolar?", a: "Há ferramentas com versões gratuitas ou de avaliação; confira os limites de cada uma. O SyncroTime não é gratuito: oferece 7 dias de teste, sem cartão de crédito." },
    { q: "Dá para fazer o horário escolar no Excel?", a: "Sim, em escolas pequenas. A dificuldade é conferir manualmente os choques entre turmas, professores e salas a cada mudança." },
    { q: "O que fazer quando não existe solução sem choques?", a: "Revise as regras obrigatórias: em geral há uma disponibilidade apertada demais, uma sala sobrecarregada ou mais aulas atribuídas do que horários disponíveis." },
  ],
  ctaTitle: "Gere o horário automaticamente",
  ctaText: "O SyncroTime monta o horário a partir de professores, salas e restrições, e exporta em PDF e Excel.",
  ctaTrial: "Testar grátis por 7 dias",
  secondary: { href: "/pt/horarios-universitarios/", label: "Horários universitários" },
};
