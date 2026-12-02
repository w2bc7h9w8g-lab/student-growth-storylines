// Mock data for the Journey demo. All names and records are fictitious.
export type DimensionId = "academica" | "linguistica" | "social" | "emocional" | "criativa";
export type SkillStatus = "conquista" | "desenvolvimento" | "oportunidades";

export interface Dimension { id: DimensionId; name: string; short: string; color: string; description: string }
export interface Competency { id: string; name: string; dimension: DimensionId }
export interface Student { id: string; name: string; grade: string; className: string; homeroom: string }
export interface JourneyRecord {
  id: string; studentId: string; date: string; dimension: DimensionId; competency: string;
  teacher: string; context: string; observation: string; evidence?: string; nextStep?: string;
  status: SkillStatus; isNew?: boolean;
}

export const DEMO_TODAY = "2027-11-20";
export const SCHOOL_YEAR = 2027;

export const DIMENSIONS: Dimension[] = [
  { id: "academica", name: "Acadêmica", short: "ACA", color: "var(--dim-academica)", description: "Raciocínio, leitura e resolução de problemas" },
  { id: "linguistica", name: "Linguística", short: "LIN", color: "var(--dim-linguistica)", description: "Comunicação, escrita e expressão em inglês" },
  { id: "social", name: "Social", short: "SOC", color: "var(--dim-social)", description: "Colaboração e convivência" },
  { id: "emocional", name: "Emocional", short: "EMO", color: "var(--dim-emocional)", description: "Autonomia e autorregulação" },
  { id: "criativa", name: "Criativa", short: "CRI", color: "var(--dim-criativa)", description: "Criatividade e pensamento crítico" },
];
export const dimensionById = (id: DimensionId) => DIMENSIONS.find((d) => d.id === id) ?? DIMENSIONS[0]!;

export const COMPETENCIES: Competency[] = [
  { id: "leitura", name: "Leitura", dimension: "academica" },
  { id: "resolucao", name: "Resolução de problemas", dimension: "academica" },
  { id: "escrita", name: "Escrita", dimension: "linguistica" },
  { id: "comunicacao", name: "Comunicação", dimension: "linguistica" },
  { id: "ingles", name: "Expressão em inglês", dimension: "linguistica" },
  { id: "colaboracao", name: "Colaboração", dimension: "social" },
  { id: "autonomia", name: "Autonomia", dimension: "emocional" },
  { id: "autorregulacao", name: "Autorregulação", dimension: "emocional" },
  { id: "criatividade", name: "Criatividade", dimension: "criativa" },
  { id: "pensamento", name: "Pensamento crítico", dimension: "criativa" },
];
export const competencyName = (id: string) => COMPETENCIES.find((c) => c.id === id)?.name ?? id;

export const STATUS: Record<SkillStatus, { label: string; tone: string }> = {
  conquista: { label: "Conquista", tone: "success" },
  desenvolvimento: { label: "Em desenvolvimento", tone: "info" },
  oportunidades: { label: "Precisa de novas oportunidades", tone: "warm" },
};

export const CLASSES = ["3A", "3B", "4A", "4B", "5A", "5B"];
export const HOMEROOMS: Record<string, string> = {
  "3A": "Ms. Patrícia Gomes", "3B": "Ms. Renata Duarte", "4A": "Ms. Carolina Reis",
  "4B": "Mr. Felipe Andrade", "5A": "Ms. Beatriz Moura", "5B": "Mr. Thomas Wright",
};
export const SPECIALISTS = ["Mr. David Collins", "Prof. Ana Beatriz Lopes", "Prof. Ricardo Alves", "Prof. Juliana Prado"];
export const TEACHERS = [...Object.values(HOMEROOMS), ...SPECIALISTS].sort((a, b) => a.localeCompare(b));

const s = (id: string, name: string, className: string): Student => ({
  id, name, className, grade: `Grade ${className[0]}`, homeroom: HOMEROOMS[className] ?? "",
});
export const STUDENTS: Student[] = [
  s("lucas-martins", "Lucas Martins", "4A"), s("sofia-almeida", "Sofia Almeida", "4A"),
  s("gabriel-costa", "Gabriel Costa", "4B"), s("laura-mendes", "Laura Mendes", "4B"),
  s("helena-ribeiro", "Helena Ribeiro", "3A"), s("alice-nogueira", "Alice Nogueira", "3A"),
  s("arthur-barbosa", "Arthur Barbosa", "3B"), s("miguel-fernandes", "Miguel Fernandes", "5A"),
  s("theo-carvalho", "Theo Carvalho", "5A"), s("valentina-souza", "Valentina Souza", "5B"),
  s("pedro-henrique-lima", "Pedro Henrique Lima", "5B"), s("manuela-rocha", "Manuela Rocha", "3B"),
];
export const studentById = (id: string) => STUDENTS.find((x) => x.id === id);

const L = (n: number, date: string, dimension: DimensionId, competency: string, teacher: string, context: string, observation: string, status: SkillStatus, evidence?: string, nextStep?: string): JourneyRecord => ({
  id: `lucas-${n}`, studentId: "lucas-martins", date, dimension, competency, teacher, context, observation, status,
  ...(evidence ? { evidence } : {}), ...(nextStep ? { nextStep } : {}),
});

const LUCAS: JourneyRecord[] = [
  L(1, "2027-02-12", "emocional", "autorregulacao", "Ms. Carolina Reis", "Primeira semana — rotina de chegada", "Nos primeiros dias, Lucas precisou de lembretes frequentes para organizar materiais e iniciar as tarefas. Respondeu bem quando a rotina foi apresentada em um quadro visual.", "oportunidades", "Foto do quadro de rotina da turma", "Manter o quadro de rotina visível e combinar um check-in rápido na chegada."),
  L(2, "2027-02-26", "linguistica", "ingles", "Mr. David Collins", "Show and Tell", "Apresentou um objeto de casa usando frases curtas em inglês. Recorreu ao português em dois momentos, mas retomou o inglês com apoio de palavras-chave no quadro.", "desenvolvimento", "Áudio de 1 min da apresentação", "Oferecer um banco de expressões para apresentações curtas."),
  L(3, "2027-03-11", "academica", "resolucao", "Prof. Ana Beatriz Lopes", "Desafio de frações com material concreto", "Usou as barras de frações para comparar 1/2 e 2/4 e explicou ao colega por que eram equivalentes. Registrou a resposta, mas não o processo.", "desenvolvimento", "Foto da folha de registro do desafio", "Incentivar o registro do raciocínio com desenhos ou etapas."),
  L(4, "2027-03-25", "social", "colaboracao", "Ms. Carolina Reis", "Projeto em grupo — Ecossistemas", "Assumiu o papel de organizador do material do grupo e cuidou para que todos tivessem acesso às imagens. Ainda tende a concluir partes sozinho quando o grupo atrasa.", "desenvolvimento", undefined, "Propor papéis rotativos no próximo projeto."),
  L(5, "2027-04-08", "academica", "leitura", "Ms. Carolina Reis", "Leitura guiada — nível M", "Leu o trecho com fluência adequada e fez inferências sobre a motivação da personagem principal, citando uma passagem do texto.", "conquista", "Registro de leitura guiada (ficha)", "Ampliar para textos informativos com gráficos e legendas."),
  L(6, "2027-04-29", "criativa", "criatividade", "Prof. Ricardo Alves", "Artes — colagem com materiais recicláveis", "Testou três composições antes de escolher a final e explicou suas escolhas de cor relacionando-as ao tema 'cidade à noite'.", "conquista", "Foto da colagem finalizada"),
  L(7, "2027-05-13", "linguistica", "escrita", "Ms. Carolina Reis", "Produção de texto narrativo", "Organizou começo, meio e fim com clareza. Usou poucos conectivos e repetiu 'e então' ao longo do texto. Revisou ortografia com o checklist da turma.", "desenvolvimento", "Rascunho e versão final do texto", "Trabalhar um repertório de conectivos temporais."),
  L(8, "2027-05-27", "emocional", "autonomia", "Ms. Carolina Reis", "Estações de aprendizagem", "Circulou entre as estações seguindo o roteiro sem precisar de lembretes e pediu ajuda apenas quando encontrou uma instrução ambígua.", "conquista", undefined, "Oferecer gradualmente escolhas de ordem das estações."),
  L(9, "2027-06-10", "linguistica", "ingles", "Mr. David Collins", "Debate simples — 'Should we have homework?'", "Formulou duas opiniões completas em inglês ('I think... because...') e respondeu a uma pergunta de um colega sem trocar de idioma.", "conquista", "Vídeo curto do debate (ilustrativo)"),
  L(10, "2027-06-24", "social", "colaboracao", "Prof. Juliana Prado", "Educação física — jogo cooperativo", "Durante o jogo, sugeriu uma estratégia ao time e aceitou quando o grupo escolheu outra. Incentivou um colega que hesitava em participar.", "conquista"),
  L(11, "2027-08-12", "emocional", "autorregulacao", "Ms. Carolina Reis", "Retorno do recesso — avaliação diagnóstica de leitura", "Demonstrou ansiedade ao receber uma atividade cronometrada; usou a estratégia de respiração combinada com a turma e concluiu a atividade.", "desenvolvimento", undefined, "Antecipar atividades cronometradas e revisar estratégias de calma."),
  L(12, "2027-08-26", "criativa", "pensamento", "Prof. Ana Beatriz Lopes", "Feira de ciências — hipótese e teste", "Questionou o resultado do próprio experimento ao perceber que a quantidade de água não foi igual nos dois vasos e propôs repetir o teste.", "conquista", "Diário de bordo do experimento", "Valorizar a revisão de hipóteses como parte do método."),
  L(13, "2027-09-09", "academica", "resolucao", "Prof. Ana Beatriz Lopes", "Problemas de múltiplas etapas", "Resolveu problemas de duas etapas registrando cada passo. Em problemas com três etapas, ainda se perde na ordem das operações.", "desenvolvimento", "Folha de resolução com anotações", "Usar organizadores visuais para problemas mais longos."),
  L(14, "2027-09-30", "linguistica", "comunicacao", "Ms. Carolina Reis", "Assembleia de turma", "Apresentou à turma a proposta do grupo para o cantinho de leitura, falando com clareza e respondendo às dúvidas dos colegas.", "conquista"),
  L(15, "2027-10-14", "linguistica", "escrita", "Ms. Carolina Reis", "Texto de opinião", "Usou conectivos como 'além disso' e 'por outro lado' e estruturou dois argumentos com exemplos. Revisou o texto a partir do feedback de um colega.", "conquista", "Versão final com marcações de revisão", "Explorar a elaboração de contra-argumentos."),
  L(16, "2027-10-28", "social", "colaboracao", "Ms. Carolina Reis", "Projeto 'Nossa cidade'", "Quando o grupo atrasou, propôs dividir as tarefas restantes em vez de fazê-las sozinho, mostrando evolução em relação ao projeto de março.", "conquista", "Quadro de divisão de tarefas do grupo"),
  L(17, "2027-11-05", "linguistica", "ingles", "Mr. David Collins", "Book talk em inglês", "Recomendou um livro aos colegas em inglês por cerca de dois minutos, com vocabulário variado e poucas pausas.", "conquista", "Áudio da apresentação (ilustrativo)", "Estimular leituras em inglês de maior extensão."),
  L(18, "2027-11-12", "academica", "resolucao", "Prof. Ana Beatriz Lopes", "Revisão de problemas de múltiplas etapas", "Com o organizador visual, resolveu problemas de três etapas e explicou o processo a um colega.", "conquista", "Organizador visual preenchido"),
];

const TEMPLATES: Array<[DimensionId, string, string, string, SkillStatus]> = [
  ["academica", "leitura", "Leitura compartilhada", "Identificou a ideia principal do texto e relacionou com uma experiência pessoal.", "conquista"],
  ["academica", "resolucao", "Atividade de geometria", "Explorou diferentes estratégias para classificar figuras, com apoio de material concreto.", "desenvolvimento"],
  ["linguistica", "ingles", "Roda de conversa em inglês", "Participou com frases curtas e buscou vocabulário novo com os colegas.", "desenvolvimento"],
  ["linguistica", "escrita", "Diário de aprendizagem", "Registrou o que aprendeu na semana com organização e frases completas.", "conquista"],
  ["linguistica", "comunicacao", "Apresentação de pesquisa", "Apresentou o tema escolhido; ainda lê bastante o roteiro durante a fala.", "desenvolvimento"],
  ["social", "colaboracao", "Trabalho em duplas", "Escutou a proposta do colega e chegaram juntos a uma solução combinada.", "conquista"],
  ["social", "colaboracao", "Projeto em grupo", "Tem participado mais nas discussões quando recebe um papel definido.", "oportunidades"],
  ["emocional", "autonomia", "Organização do material", "Organizou o próprio material e iniciou a tarefa sem lembretes.", "conquista"],
  ["emocional", "autorregulacao", "Momento de transição", "Precisou de apoio para retomar a atividade após o intervalo; respondeu bem à combinação prévia.", "oportunidades"],
  ["criativa", "criatividade", "Oficina de artes", "Propôs uma solução original para a composição usando materiais inesperados.", "conquista"],
  ["criativa", "pensamento", "Discussão de ciências", "Formulou perguntas sobre o experimento e comparou resultados com os colegas.", "desenvolvimento"],
];

function lcg(seed: number) { let x = seed; return () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; }
const MONTH_DAYS = ["02-15", "03-10", "03-28", "04-14", "05-06", "05-22", "06-12", "08-18", "09-04", "09-22", "10-08", "10-21", "11-04", "11-16"];

function generate(student: Student, idx: number): JourneyRecord[] {
  const rand = lcg(idx * 97 + 13);
  const sparse = ["arthur-barbosa", "valentina-souza", "pedro-henrique-lima"].includes(student.id);
  const days = sparse ? MONTH_DAYS.slice(0, 8) : MONTH_DAYS;
  return days.filter(() => rand() > 0.22).map((md, i) => {
    const t = TEMPLATES[Math.floor(rand() * TEMPLATES.length)] ?? TEMPLATES[0]!;
    const teacher = t[0] === "linguistica" && t[1] === "ingles" ? "Mr. David Collins" : t[0] === "criativa" && t[1] === "criatividade" ? "Prof. Ricardo Alves" : student.homeroom;
    return { id: `${student.id}-${i}`, studentId: student.id, date: `${SCHOOL_YEAR}-${md}`, dimension: t[0], competency: t[1], teacher, context: t[2], observation: t[3], status: t[4] };
  });
}

export const SEED_RECORDS: JourneyRecord[] = [
  ...LUCAS,
  ...STUDENTS.filter((x) => x.id !== "lucas-martins").flatMap((st, i) => generate(st, i + 1)),
].sort((a, b) => b.date.localeCompare(a.date));

export const MONTHS = [
  { key: "02", label: "Fev" }, { key: "03", label: "Mar" }, { key: "04", label: "Abr" }, { key: "05", label: "Mai" },
  { key: "06", label: "Jun" }, { key: "07", label: "Jul" }, { key: "08", label: "Ago" }, { key: "09", label: "Set" },
  { key: "10", label: "Out" }, { key: "11", label: "Nov" },
];

export const PERIODS = [
  { id: "ano", label: "Ano letivo completo", from: "2027-01-01", to: "2027-12-31" },
  { id: "s1", label: "1º semestre", from: "2027-01-01", to: "2027-07-31" },
  { id: "s2", label: "2º semestre", from: "2027-08-01", to: "2027-12-31" },
  { id: "30d", label: "Últimos 30 dias", from: "2027-10-21", to: "2027-12-31" },
];
export const periodById = (id: string) => PERIODS.find((p) => p.id === id) ?? PERIODS[0]!;

export function daysBetween(a: string, b: string) {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
}
export function formatDate(d: string, opts: Intl.DateTimeFormatOptions = { day: "2-digit", month: "short", year: "numeric" }) {
  return new Intl.DateTimeFormat("pt-BR", { ...opts, timeZone: "UTC" }).format(new Date(`${d}T12:00:00Z`));
}
export function initials(name: string) {
  const parts = name.split(" ");
  return `${parts[0]?.[0] ?? ""}${parts[parts.length - 1]?.[0] ?? ""}`.toUpperCase();
}

/** Follow-up status: neutral, based only on documentation recency/volume. */
export function followUp(records: JourneyRecord[]) {
  const last = records[0]?.date;
  const gap = last ? daysBetween(last, DEMO_TODAY) : 999;
  if (gap > 45 || records.length < 5) return { id: "atencao", label: "Mais observações", gap } as const;
  if (gap > 21) return { id: "revisar", label: "Atualizar registros", gap } as const;
  return { id: "em-dia", label: "Acompanhamento em dia", gap } as const;
}
