import type { PlannerTaskTemplate } from "./types";
import type { PlannerTask } from "@/store/types";

/**
 * Checklist padrão da primeira jornada: 12 tarefas que cobrem os oito componentes
 * do problema (planejamento; trabalho e renda; contrato e impostos; moradia;
 * conectividade; documentos e visto; comunidade e idioma; segurança e confiança),
 * com o bem-estar (rotina, fuso e saúde) como tema transversal.
 */
export const plannerTemplates: PlannerTaskTemplate[] = [
  {
    id: "income",
    category: "work",
    priority: "high",
    title: { pt: "Confirmar se seu trabalho permite viajar", en: "Confirm your work allows you to travel", es: "Confirmar si tu trabajo permite viajar" },
    description: {
      pt: "Converse com a gestão ou com os clientes: há visitas presenciais obrigatórias? Por quanto tempo e em quais condições você pode trabalhar de outro lugar? Sua atividade pode ser feita a distância? Use a checagem “Meu trabalho permite viajar?” no guia de contratação.",
      en: "Talk to your manager or clients: are in-person visits required? For how long and under which conditions can you work from elsewhere? Can your activity be done remotely? Use the “Can my work travel?” check in the contract guide.",
      es: "Habla con tu gestión o tus clientes: ¿hay visitas presenciales obligatorias? ¿Por cuánto tiempo y en qué condiciones puedes trabajar desde otro lugar? ¿Tu actividad puede hacerse a distancia? Usa la verificación “¿Mi trabajo permite viajar?” en la guía de contratación.",
    },
  },
  {
    id: "finance",
    category: "work",
    priority: "high",
    title: { pt: "Montar uma reserva financeira", en: "Build a financial reserve", es: "Armar una reserva financiera" },
    description: {
      pt: "Calcule uma reserva para alguns meses de custo de vida e para a passagem de volta. Se a renda variar, use a média dos meses mais fracos, não dos melhores.",
      en: "Set aside a reserve for a few months of living costs and for the trip back. If your income varies, use the average of your weakest months, not your best.",
      es: "Calcula una reserva para algunos meses de costo de vida y para el pasaje de regreso. Si tus ingresos varían, usa el promedio de los meses más flojos, no de los mejores.",
    },
  },
  {
    id: "contract",
    category: "contract",
    priority: "high",
    sensitive: true,
    title: { pt: "Entender seu contrato e seus impostos", en: "Understand your contract and taxes", es: "Entender tu contrato y tus impuestos" },
    description: {
      pt: "Confira no guia de contratação o que muda para CLT, PJ, freelancer, autônomo ou contrato internacional. Se for PJ ou autônomo, veja com um contador como emitir notas e recolher impostos enquanto viaja.",
      en: "Check in the contract guide what changes for CLT, PJ, freelance, self-employed or international contracts. If you are PJ or self-employed, ask an accountant how to issue invoices and pay taxes while traveling.",
      es: "Revisa en la guía de contratación qué cambia para CLT, PJ, freelance, autónomo o contrato internacional. Si eres PJ o autónomo, consulta con un contador cómo emitir facturas y pagar impuestos mientras viajas.",
    },
  },
  {
    id: "destination",
    category: "planning",
    priority: "high",
    title: { pt: "Escolher um primeiro destino no Brasil", en: "Choose a first destination in Brazil", es: "Elegir un primer destino en Brasil" },
    description: {
      pt: "Comece com uma viagem curta dentro do país, sem visto, câmbio nem mudança de fuso, para testar a rotina. Compare custo, internet, segurança e comunidade local nas páginas de destino. O exterior pode ser o próximo passo.",
      en: "Start with a short trip within the country, with no visa, currency exchange or time-zone change, to test your routine. Compare cost, internet, safety and local community on the destination pages. Going abroad can be the next step.",
      es: "Empieza con un viaje corto dentro del país, sin visado, cambio de moneda ni cambio de huso, para probar la rutina. Compara costo, internet, seguridad y comunidad local en las páginas de destino. El exterior puede ser el próximo paso.",
    },
  },
  {
    id: "costs",
    category: "planning",
    priority: "high",
    title: { pt: "Estimar o custo da viagem", en: "Estimate the cost of the trip", es: "Estimar el costo del viaje" },
    description: {
      pt: "Liste transporte, moradia, alimentação, coworking, seguro, taxas e impostos e some uma margem para imprevistos. A calculadora em cada destino compara esse custo com a sua renda.",
      en: "List transport, housing, food, coworking, insurance, fees and taxes and add a margin for the unexpected. The calculator on each destination compares that cost with your income.",
      es: "Enumera transporte, alojamiento, comida, coworking, seguro, tasas e impuestos y suma un margen para imprevistos. La calculadora de cada destino compara ese costo con tus ingresos.",
    },
  },
  {
    id: "housing",
    category: "housing",
    priority: "medium",
    title: { pt: "Pesquisar moradia", en: "Research housing", es: "Investigar alojamiento" },
    description: {
      pt: "Avalie coliving, hospedagem de longa duração ou moradia temporária. Reserve as primeiras semanas antes de chegar e desconfie de pagamentos fora de plataformas conhecidas.",
      en: "Consider coliving, long-stay rentals or temporary housing. Book the first weeks before arriving and be wary of payments outside known platforms.",
      es: "Evalúa coliving, alojamiento de larga estancia o vivienda temporal. Reserva las primeras semanas antes de llegar y desconfía de pagos fuera de plataformas conocidas.",
    },
  },
  {
    id: "connectivity",
    category: "connectivity",
    priority: "high",
    title: { pt: "Garantir internet e equipamentos", en: "Secure internet and equipment", es: "Asegurar internet y equipos" },
    description: {
      pt: "Confirme a velocidade da internet na moradia, tenha um plano B (coworking, chip de outra operadora ou roteador móvel) e leve o notebook revisado, com backup em nuvem e autenticação em dois fatores.",
      en: "Confirm the internet speed where you'll stay, have a plan B (coworking, a SIM from another carrier or a mobile hotspot) and bring a serviced laptop with cloud backup and two-factor authentication.",
      es: "Confirma la velocidad de internet en el alojamiento, ten un plan B (coworking, un chip de otra operadora o un router móvil) y lleva el portátil revisado, con copia en la nube y autenticación en dos pasos.",
    },
  },
  {
    id: "documents",
    category: "documents",
    priority: "medium",
    sensitive: true,
    title: { pt: "Organizar documentos (e visto, se for ao exterior)", en: "Organize documents (and a visa, if going abroad)", es: "Organizar documentos (y visado, si vas al exterior)" },
    description: {
      pt: "Para viagens no Brasil, leve documento com foto e guarde cópias digitais em local seguro. Antes de ir ao exterior, confira nos canais oficiais do país as regras de entrada para o seu passaporte, o tempo de permanência e se trabalhar remotamente é permitido.",
      en: "For trips within Brazil, bring a photo ID and keep digital copies somewhere safe. Before going abroad, check the country's official channels for entry rules for your passport, length of stay and whether remote work is allowed.",
      es: "Para viajes dentro de Brasil, lleva un documento con foto y guarda copias digitales en un lugar seguro. Antes de ir al exterior, consulta en los canales oficiales del país las reglas de entrada para tu pasaporte, el tiempo de permanencia y si se permite trabajar en remoto.",
    },
  },
  {
    id: "community",
    category: "community",
    priority: "medium",
    title: { pt: "Encontrar comunidade no destino", en: "Find community at the destination", es: "Encontrar comunidad en el destino" },
    description: {
      pt: "Pergunte na comunidade quem já trabalhou de lá, procure grupos locais e coworkings para não chegar sem contatos. Se for a um lugar com outro idioma, aprenda o básico antes.",
      en: "Ask in the community who has worked from there, look for local groups and coworking spaces so you don't arrive without contacts. If the place speaks another language, learn the basics first.",
      es: "Pregunta en la comunidad quién ya trabajó desde allí, busca grupos locales y coworkings para no llegar sin contactos. Si el lugar habla otro idioma, aprende lo básico antes.",
    },
  },
  {
    id: "routine",
    category: "wellbeing",
    priority: "medium",
    title: { pt: "Planejar rotina, horários e descanso", en: "Plan your routine, hours and rest", es: "Planificar rutina, horarios y descanso" },
    description: {
      pt: "Defina horários de trabalho e de descanso, um lugar fixo para trabalhar e, se houver outro fuso, a sua disponibilidade para a equipe ou os clientes. Viajar trabalhando sem rotina costuma levar a sobrecarga e isolamento.",
      en: "Set working and rest hours, a fixed place to work and, if there's a time difference, your availability for your team or clients. Working while traveling without a routine often leads to overload and isolation.",
      es: "Define horarios de trabajo y de descanso, un lugar fijo para trabajar y, si hay otro huso, tu disponibilidad para el equipo o los clientes. Viajar trabajando sin rutina suele llevar a la sobrecarga y al aislamiento.",
    },
  },
  {
    id: "health",
    category: "wellbeing",
    priority: "high",
    sensitive: true,
    title: { pt: "Organizar saúde e seguro", en: "Arrange health care and insurance", es: "Organizar salud y seguro" },
    description: {
      pt: "Veja se seu plano de saúde cobre o destino ou contrate um seguro adequado, confira vacinas recomendadas e leve receitas de medicamentos de uso contínuo.",
      en: "Check whether your health plan covers the destination or get suitable insurance, check recommended vaccines and bring prescriptions for ongoing medication.",
      es: "Verifica si tu plan de salud cubre el destino o contrata un seguro adecuado, revisa las vacunas recomendadas y lleva recetas de medicamentos de uso continuo.",
    },
  },
  {
    id: "emergency",
    category: "safety",
    priority: "high",
    title: { pt: "Criar rede de apoio e plano de emergência", en: "Build a support network and emergency plan", es: "Crear red de apoyo y plan de emergencia" },
    description: {
      pt: "Combine com a família como e quando vão se falar, compartilhe sua localização com alguém de confiança, defina contatos de emergência, guarde dinheiro para a volta e critérios para decidir voltar antes do previsto. No exterior, anote o endereço do consulado.",
      en: "Agree with your family how and when you will talk, share your location with someone you trust, set emergency contacts, keep money for the trip back and criteria for returning earlier than planned. Abroad, note the consulate's address.",
      es: "Acuerda con tu familia cómo y cuándo hablarán, comparte tu ubicación con alguien de confianza, define contactos de emergencia, guarda dinero para el regreso y criterios para volver antes de lo previsto. En el exterior, anota la dirección del consulado.",
    },
  },
];

export function defaultPlanner(): PlannerTask[] {
  return plannerTemplates.map((t) => ({
    id: t.id,
    templateId: t.id,
    category: t.category,
    priority: t.priority,
    done: false,
    notes: "",
    custom: false,
  }));
}

export function getTemplate(id?: string) {
  return plannerTemplates.find((t) => t.id === id);
}
