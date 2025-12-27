// Simulação do arquivo Markdown (Janeiro e Fevereiro de 2026)
const rawMarkdown = `
01/01 a 02/01 | Lua Crescente em Gêmeos (AR) -> Colheita de flores, controle de pragas.
03/01 a 04/01 | Lua Cheia em Câncer (ÁGUA) -> Rega abundante, clonagem e adubação foliar.
05/01 a 07/01 | Lua Cheia em Leão (FOGO) -> Plantio de sementes, poda de limpeza.
08/01 a 09/01 | Lua Minguante em Virgem (TERRA) -> Transplante, preparo de solo, adubação de raiz.
10/01 a 12/01 | Lua Minguante em Libra (AR) -> Colheita de ervas, secagem.
13/01 a 14/01 | Lua Nova em Escorpião (ÁGUA) -> Irrigação profunda, aplicar fertilizantes de crescimento.
15/01 a 16/01 | Lua Nova em Sagitário (FOGO) -> Controle de pragas, semeadura de plantas de fruto.
17/01 a 19/01 | Lua Crescente em Capricórnio (TERRA) -> Compostagem, podas estruturais.
20/01 a 21/01 | Lua Crescente em Aquário (AR) -> Aeração do solo, colheita.
22/01 a 24/01 | Lua Cheia em Peixes (ÁGUA) -> Clonagem, rega, germinação.
25/01 a 26/01 | Lua Cheia em Áries (FOGO) -> Poda apical, colheita de frutos.
27/01 a 28/01 | Lua Minguante em Touro (TERRA) -> Transplante, adubação orgânica sólida.
29/01 a 31/01 | Lua Minguante em Gêmeos (AR) -> Manutenção de estufa, colheita.
01/02 a 02/02 | Lua Cheia em Câncer (ÁGUA) -> Rega abundante, germinação.
03/02 a 05/02 | Lua Cheia em Leão (FOGO) -> Plantio, colheita para sementes.
`;

export type ElementType = 'Fogo' | 'Água' | 'Terra' | 'Ar';

export interface DayData {
  date: string; // ISO YYYY-MM-DD
  dateDisplay: string;
  phase: string;
  sign: string;
  element: ElementType;
  action: string;
  tags: string[];
}

export interface CalendarData {
  [key: string]: DayData;
}

// Helpers para identificar tags
const getTags = (text: string): string[] => {
  const tags: string[] = [];
  const lowerText = text.toLowerCase();
  
  if (lowerText.includes('rega') || lowerText.includes('irrigação')) tags.push('Rega');
  if (lowerText.includes('poda')) tags.push('Poda');
  if (lowerText.includes('clon')) tags.push('Clones');
  if (lowerText.includes('transplante')) tags.push('Transplante');
  if (lowerText.includes('aduba') || lowerText.includes('fertiliz')) tags.push('Adubação');
  if (lowerText.includes('colheita')) tags.push('Colheita');
  if (lowerText.includes('praga') || lowerText.includes('controle')) tags.push('Pragas');
  if (lowerText.includes('semente') || lowerText.includes('germin')) tags.push('Sementes');
  
  return tags;
};

const normalizeElement = (raw: string): ElementType => {
  const upper = raw.toUpperCase();
  if (upper.includes('FOGO')) return 'Fogo';
  if (upper.includes('ÁGUA') || upper.includes('AGUA')) return 'Água';
  if (upper.includes('TERRA')) return 'Terra';
  if (upper.includes('AR')) return 'Ar';
  return 'Terra'; // Default fallback
};

export const parseCalendar = (): CalendarData => {
  const lines = rawMarkdown.trim().split('\n');
  const calendar: CalendarData = {};
  const year = 2026;

  lines.forEach(line => {
    // Regex para capturar: DD/MM a DD/MM | Fase em Signo (ELEMENTO) -> Ação
    // Ex: 01/01 a 02/01 | Lua Crescente em Gêmeos (AR) -> Colheita...
    const regex = /(\d{2}\/\d{2}) a (\d{2}\/\d{2})\s*\|\s*(.*?) em (.*?) \((.*?)\)\s*->\s*(.*)/;
    const match = line.match(regex);

    if (match) {
      const [_, startStr, endStr, phase, sign, elementRaw, action] = match;
      
      const [startDay, startMonth] = startStr.split('/').map(Number);
      const [endDay, endMonth] = endStr.split('/').map(Number);

      const startDate = new Date(year, startMonth - 1, startDay);
      const endDate = new Date(year, endMonth - 1, endDay);

      // Iterar por cada dia do intervalo
      for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
        const isoDate = d.toISOString().split('T')[0];
        const dayString = d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });

        calendar[isoDate] = {
          date: isoDate,
          dateDisplay: dayString,
          phase: phase.trim(),
          sign: sign.trim(),
          element: normalizeElement(elementRaw),
          action: action.trim(),
          tags: getTags(action)
        };
      }
    }
  });

  return calendar;
};

export const calendarData = parseCalendar();
