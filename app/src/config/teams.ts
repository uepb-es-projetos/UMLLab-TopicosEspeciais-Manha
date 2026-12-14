import type { ClassShift, ProjectRequirement } from '../types/uml';

export interface ClassTeamInfo {
  id: string;
  name: string;
  description: string;
  problemStatement: string;
  po: string;
  integrantes: string;
  preloadedRequirements?: ProjectRequirement[];
}

export const ACTIVE_SHIFT: ClassShift = 'MANHA';

export const TEAMS_BY_SHIFT: Record<ClassShift, ClassTeamInfo[]> = {
  MANHA: [
    {
      id: 'E1',
      name: 'Agendamento de Barbearia',
      description:
        'Tecnologia para conectar clientes e barbeiros, eliminando a dependência do WhatsApp, organizando os horários disponíveis em tempo real e fornecendo controle financeiro simplificado.',
      problemStatement:
        'Dependência de processos manuais (WhatsApp e atendimento presencial) para consultar disponibilidade, realizar e confirmar agendamentos de barbearia.',
      po: 'Nilton Junior',
      integrantes:
        'Nilton Junior (PO / Backend), Rafael Borja (UX / Backend), João Kleber Sousa Medeiros (Qualidade e Doc / Backend)',
      preloadedRequirements: [
        { id: 'req_barb_rf01', code: 'RF01', title: 'Cadastro de usuários (clientes e barbeiros)', kind: 'RF' },
        { id: 'req_barb_rf03', code: 'RF03', title: 'Autenticação e login no sistema', kind: 'RF' },
        { id: 'req_barb_rf06', code: 'RF06', title: 'Listagem de barbeiros disponíveis', kind: 'RF' },
        { id: 'req_barb_rf07', code: 'RF07', title: 'Listagem de serviços com valores e duração', kind: 'RF' },
        { id: 'req_barb_rf09', code: 'RF09', title: 'Consulta de datas e horários disponíveis', kind: 'RF' },
        { id: 'req_barb_rf10', code: 'RF10', title: 'Realização de agendamento de horário', kind: 'RF' },
        { id: 'req_barb_rf12', code: 'RF12', title: 'Consulta de agendamentos realizados', kind: 'RF' },
        { id: 'req_barb_rf13', code: 'RF13', title: 'Cancelamento e remarcação de agendamentos', kind: 'RF' },
        { id: 'req_barb_rf15', code: 'RF15', title: 'Gerenciamento de serviços pelo barbeiro', kind: 'RF' },
        { id: 'req_barb_rf17', code: 'RF17', title: 'Consulta financeira e acompanhamento de receita', kind: 'RF' },
        { id: 'req_barb_rnf01', code: 'RNF01', title: 'Usabilidade intuitiva e acessível', kind: 'RNF' },
        { id: 'req_barb_rnf02', code: 'RNF02', title: 'Responsividade em dispositivos móveis e desktop', kind: 'RNF' },
        { id: 'req_barb_rnf05', code: 'RNF05', title: 'Integridade dos dados sem duplicidade de horários', kind: 'RNF' },
      ],
    },
  ],
  NOITE: [],
};

export function getTeamsForShift(shift: ClassShift): ClassTeamInfo[] {
  return TEAMS_BY_SHIFT[shift];
}
