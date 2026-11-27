import type { PlannerTaskTemplate } from "./types";
import type { PlannerTask } from "@/store/types";

/** Checklist padrão da primeira jornada. */
export const plannerTemplates: PlannerTaskTemplate[] = [
  {
    id: "income",
    category: "work",
    priority: "high",
    title: { pt: "Confirmar se seu trabalho permite viajar", en: "Confirm your work allows you to travel", es: "Confirmar si tu trabajo permite viajar" },
    description: {
      pt: "Converse com a gestão ou com os clientes: há visitas presenciais obrigatórias? Por quanto tempo e em quais condições você pode trabalhar de outro lugar? Sua atividade pode ser feita a distância? Se for buscar novas fontes de renda, mapeie clientes, vagas ou projetos antes de viajar.",
      en: "Talk to your manager or clients: are in-person visits required? For how long and under which conditions can you work from elsewhere? Can your activity be done remotely? If you need new income sources, map clients, jobs or projects before you travel.",
      es: "Habla con tu gestión o tus clientes: ¿hay visitas presenciales obligatorias? ¿Por cuánto tiempo y en qué condiciones puedes trabajar desde otro lugar? ¿Tu actividad puede hacerse a distancia? Si buscarás nuevas fuentes de ingresos, identifica clientes, vacantes o proyectos antes de viajar.",
    },
  },
  {
    id: "finance",
    category: "finance",
    priority: "high",
    title: { pt: "Verificar estabilidade financeira", en: "Check your financial stability", es: "Verificar la estabilidad financiera" },
    description: {
      pt: "Calcule uma reserva de emergência para alguns meses, considere variação cambial e verifique como receberá pagamentos fora do país.",
      en: "Calculate an emergency fund for a few months, consider exchange-rate swings and check how you will receive payments abroad.",
      es: "Calcula un fondo de emergencia para algunos meses, considera la variación cambiaria y verifica cómo recibirás pagos en el exterior.",
    },
  },
  {
    id: "documents",
    category: "documents",
    priority: "high",
    sensitive: true,
    title: { pt: "Organizar documentos", en: "Organize your documents", es: "Organizar documentos" },
    description: {
      pt: "Passaporte com validade, documentos de identificação, comprovantes de renda e cópias digitais em local seguro.",
      en: "A valid passport, ID documents, proof of income and digital copies stored somewhere safe.",
      es: "Pasaporte vigente, documentos de identidad, comprobantes de ingresos y copias digitales en un lugar seguro.",
    },
  },
  {
    id: "destination",
    category: "destination",
    priority: "medium",
    title: { pt: "Escolher um primeiro destino no Brasil", en: "Choose a first destination in Brazil", es: "Elegir un primer destino en Brasil" },
    description: {
      pt: "Comece com uma viagem curta dentro do país, sem visto, câmbio nem mudança de fuso, para testar a rotina. Compare custo, internet, segurança e comunidade local. O exterior pode ser o próximo passo.",
      en: "Start with a short trip within the country, with no visa, currency exchange or time-zone change, to test your routine. Compare cost, internet, safety and local community. Going abroad can be the next step.",
      es: "Empieza con un viaje corto dentro del país, sin visado, cambio de moneda ni cambio de huso, para probar la rutina. Compara costo, internet, seguridad y comunidad local. El exterior puede ser el próximo paso.",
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
    title: { pt: "Verificar conectividade", en: "Check connectivity", es: "Verificar la conectividad" },
    description: {
      pt: "Confirme a velocidade da internet na moradia, pesquise chips locais ou eSIM e tenha um plano B (coworking ou roteador móvel).",
      en: "Confirm internet speed where you'll stay, look into local SIM cards or eSIM and have a plan B (a coworking space or mobile hotspot).",
      es: "Confirma la velocidad de internet en el alojamiento, investiga chips locales o eSIM y ten un plan B (coworking o router móvil).",
    },
  },
  {
    id: "timezone",
    category: "work",
    priority: "medium",
    title: { pt: "Avaliar fuso horário", en: "Evaluate the time zone", es: "Evaluar el huso horario" },
    description: {
      pt: "Compare o fuso do destino com o da sua equipe ou clientes e combine horários de disponibilidade antes de viajar.",
      en: "Compare the destination's time zone with your team's or clients' and agree on availability hours before you travel.",
      es: "Compara el huso horario del destino con el de tu equipo o clientes y acuerda horarios de disponibilidad antes de viajar.",
    },
  },
  {
    id: "costs",
    category: "finance",
    priority: "high",
    title: { pt: "Planejar custos", en: "Plan your costs", es: "Planificar los costos" },
    description: {
      pt: "Liste passagens, moradia, alimentação, transporte, coworking, seguro, taxas bancárias e impostos. Some uma margem para imprevistos.",
      en: "List flights, housing, food, transport, coworking, insurance, bank fees and taxes. Add a margin for the unexpected.",
      es: "Enumera pasajes, alojamiento, comida, transporte, coworking, seguro, comisiones bancarias e impuestos. Suma un margen para imprevistos.",
    },
  },
  {
    id: "visa",
    category: "documents",
    priority: "high",
    sensitive: true,
    title: { pt: "Pesquisar questões de visto", en: "Research visa requirements", es: "Investigar cuestiones de visado" },
    description: {
      pt: "Verifique nos canais oficiais do país de destino as regras de entrada para o seu passaporte, tempo de permanência e se há visto específico para trabalho remoto.",
      en: "Check the destination country's official channels for entry rules for your passport, length of stay and whether there is a specific remote-work visa.",
      es: "Consulta en los canales oficiales del país de destino las reglas de entrada para tu pasaporte, tiempo de permanencia y si existe una visa específica para trabajo remoto.",
    },
  },
  {
    id: "health",
    category: "health",
    priority: "high",
    sensitive: true,
    title: { pt: "Organizar seguro e saúde", en: "Arrange insurance and health care", es: "Organizar seguro y salud" },
    description: {
      pt: "Contrate seguro com cobertura adequada ao destino, verifique vacinas recomendadas e leve receitas de medicamentos de uso contínuo.",
      en: "Get insurance with adequate coverage for the destination, check recommended vaccines and bring prescriptions for ongoing medication.",
      es: "Contrata un seguro con cobertura adecuada al destino, verifica las vacunas recomendadas y lleva recetas de medicamentos de uso continuo.",
    },
  },
  {
    id: "equipment",
    category: "equipment",
    priority: "medium",
    title: { pt: "Preparar equipamentos de trabalho", en: "Prepare your work equipment", es: "Preparar el equipo de trabajo" },
    description: {
      pt: "Notebook revisado, adaptadores de tomada, backup em nuvem, gerenciador de senhas e autenticação em dois fatores ativada.",
      en: "A serviced laptop, plug adapters, cloud backup, a password manager and two-factor authentication turned on.",
      es: "Portátil revisado, adaptadores de enchufe, copia de seguridad en la nube, gestor de contraseñas y autenticación en dos pasos activada.",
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
