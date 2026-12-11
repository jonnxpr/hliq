/* HLIQ Shared State, Catalog & Seed Data (HLIQ Platform + HLIQ IA) */
    const STORAGE_KEY = 'hliq_spa_v21_platform';
    const HLIQ_SYNC_META_KEY = 'hliq_ia_last_sync';

    const EVENT_CATALOG = {
      OBLIGATION_CONFIRMATION_REQUESTED: { label: 'Confirmação do Plano Solicitada', scope: 'PUBLICO', kind: 'Evento', desc: 'Confirmação do plano solicitada ao produto responsável.' },
      OBLIGATION_CONFIRMED: { label: 'Obrigação Confirmada', scope: 'PUBLICO', kind: 'Evento', desc: 'Responsável confirmou a obrigação.' },
      APPROVAL_REQUESTED: { label: 'Alçada Solicitada', scope: 'PUBLICO', kind: 'Evento', desc: 'Aprovação de alçada solicitada ao responsável.' },
      APPROVAL_GRANTED: { label: 'Alçada Aprovada', scope: 'PUBLICO', kind: 'Evento', desc: 'Alçada aprovada pelo responsável.' },
      OBLIGATION_REJECTED: { label: 'Obrigação Rejeitada', scope: 'PUBLICO', kind: 'Evento', desc: 'Rejeitada na validação contra o plano.' },
      OBLIGATION_CANCELLED: { label: 'Obrigação Cancelada', scope: 'PUBLICO', kind: 'Evento', desc: 'Obrigação cancelada.' },
      OBLIGATION_SETTLED: { label: 'Obrigação Liquidada', scope: 'PUBLICO', kind: 'Evento', desc: 'Liquidação concluída com confirmação financeira.' },
      OBLIGATION_NOT_SETTLED: { label: 'Obrigação Não Liquidada', scope: 'PUBLICO', kind: 'Evento', desc: 'Não liquidada por bloqueio, expiração ou limite de tentativas.' },
      SETTLE_OBLIGATION: { label: 'Liquidação Enviada', scope: 'PUBLICO', kind: 'Comando', desc: 'Obrigação enviada ao arranjo de pagamento para liquidação.' },
      PAYMENT_DELIVERED: { label: 'Desembolso Liquidado', scope: 'PUBLICO', kind: 'Evento', desc: 'Desembolso liquidado no arranjo.' },
      PAYMENT_RECEIVED: { label: 'Recebimento Confirmado', scope: 'PUBLICO', kind: 'Evento', desc: 'Recebimento confirmado em Pagamentos ou Conta Reserva.' },
      PAYMENT_FAILED: { label: 'Falha no Pagamento', scope: 'PUBLICO', kind: 'Evento', desc: 'Falha ao efetivar a liquidação no arranjo.' },
      OBLIGATION_REGISTERED: { label: 'Obrigação Registrada', scope: 'INTERNO', kind: 'Evento', desc: 'Obrigação recebida e registrada no HLIQ.' },
      OBLIGATION_READY_TO_SETTLE: { label: 'Pronta para Liquidação', scope: 'INTERNO', kind: 'Evento', desc: 'Obrigação liberada para liquidação.' },
      SETTLEMENT_SCHEDULED: { label: 'Liquidação Agendada', scope: 'INTERNO', kind: 'Evento', desc: 'Retida na janela de processamento aguardando horário de corte.' },
      SETTLEMENT_REQUESTED: { label: 'Liquidação em Execução', scope: 'INTERNO', kind: 'Evento', desc: 'Enviada ao arranjo; aguardando confirmação.' },
      PAYMENT_MATCHED: { label: 'Recebimento Identificado', scope: 'INTERNO', kind: 'Evento', desc: 'Entrada identificada e vinculada à obrigação.' },
      OBLIGATION_EXPIRED: { label: 'Prazo Expirado', scope: 'INTERNO', kind: 'Evento', desc: 'Prazo limite ultrapassado sem efetivação.' },
      RETRY_LIMIT_EXCEEDED: { label: 'Limite de Tentativas Excedido', scope: 'INTERNO', kind: 'Evento', desc: 'Número máximo de tentativas do plano esgotado.' },
    };

    const FRIENDLY_LABELS = {
      scheme: { PIX: 'Pix', BOLEPIX: 'Bolepix', STR: 'TED / STR', CORE_BANKING: 'Conta Interna' },
      direction: { CASHOUT: 'Desembolso', CASHIN: 'Recebimento' },
      pattern: { SINGLE_TRANSFER: 'Transferência Única', DIRECT_CASHOUT: 'Desembolso Direto', IDENTIFIED_RECEIPTS: 'Recebimento Identificado' },
      fallback: { NEXT_SCHEME: 'Próximo Arranjo', SCHEDULE_NEXT_DAY: 'Próximo Dia Útil', CANCEL: 'Cancelar Obrigação' },
      duration: { PT30S: '30 seg', PT60S: '1 min', PT120S: '2 min', P180D: '180 dias' },
      product: {
        // Varejo (Investimentos e Crédito)
        'CDB-POS': 'CDB Pós',
        VEICULOS: 'Rodas / Veículos',
        SOLAR: 'Solar',
        EGV: 'EGV',
        CONSIGNADO: 'Consignado CLT',
        'EMPRESTIMO-PESSOAL': 'Empréstimo Pessoal',
        'CHEQUE-ESPECIAL': 'Cheque Especial',
        CONSORCIO: 'Consórcio',
        // Atacado (Captação, Moeda Local, FX, Recebíveis, Rotativo)
        'CAPTACAO-LOCAL': 'Captação Local',
        TVM: 'TVM (Mercado Capitais)',
        DERIVATIVOS: 'Derivativos',
        'PRODUTOS-AGRO': 'Produtos Agro',
        'REPASSES-BNDES': 'Repasses BNDES',
        'NOTA-COMERCIAL': 'Nota Comercial (Nota BV)',
        'CAPITAL-GIRO': 'Capital de Giro',
        FIANCAS: 'Fianças',
        'MOEDA-ESTRANGEIRA': 'Moeda Estrangeira',
        CAMBIO: 'Câmbio',
        RECEBIVEIS: 'Recebíveis & Duplicatas',
        'ROTATIVO-PJ': 'Rotativo PJ',
        // BackOffice / Transversais
        TESOURARIA: 'Tesouraria',
        'COMISSAO-REBATE': 'Comissão e Rebate',
        COBRANCA: 'Cobrança',
      },
      operator: {
        'BV-CREDITO': 'BV Crédito',
        'BV-VAREJO': 'BV Varejo',
        'BV-INVEST': 'BV Investimentos',
        'BV-ATACADO': 'BV Atacado (CIB)',
        'BV-MERCADOS': 'BV Mercados & XSell',
        'BV-FX': 'BV Câmbio & FX',
        'BV-RECEBIVEIS': 'BV Recebíveis',
        'BV-TESOURARIA': 'BV Tesouraria',
        'BV-VENDAS': 'BV Vendas',
        'BV-COBRANCA': 'BV Cobrança',
      },
      readback: { PENDING: 'Aguardando Produto', NOT_SETTLED: 'Bloqueada (Não Liquidada)' },
      planStatus: { ACTIVE: 'Ativo', DRAFT: 'Rascunho' },
      orderStatus: {
        SETTLEMENT_REQUESTED: 'Aguardando Retorno',
        PAYMENT_DELIVERED: 'Liquidada',
        PAYMENT_RECEIVED: 'Recebida',
        PAYMENT_FAILED: 'Falha no Arranjo',
      },
    };

    function labelEvent(code) { return EVENT_CATALOG[code]?.label || code; }
    function labelScheme(code) { return FRIENDLY_LABELS.scheme[code] || code; }
    function labelDirection(code) { return FRIENDLY_LABELS.direction[code] || code; }
    function labelPattern(code) { return FRIENDLY_LABELS.pattern[code] || code; }
    function labelFallback(code) { return FRIENDLY_LABELS.fallback[code] || code; }
    function labelDuration(code) { return FRIENDLY_LABELS.duration[code] || code; }
    function labelProduct(code) { return FRIENDLY_LABELS.product[code] || code; }
    function labelOperator(code) { return FRIENDLY_LABELS.operator[code] || code; }
    function labelReadback(code) { return FRIENDLY_LABELS.readback[code] || code; }
    function labelPlanStatus(code) { return FRIENDLY_LABELS.planStatus[code] || code; }
    function labelOrderStatus(code) { return FRIENDLY_LABELS.orderStatus[code] || code; }

    // 4 Fases da Esteira de Liquidação
    const PHASES = [
      { id: 'Matching', label: 'Matching', subtitle: 'Recepção, identificação e validação pelo plano' },
      { id: 'Clearing', label: 'Clearing', subtitle: 'Conferência de recurso, alçada e janela' },
      { id: 'Settlement', label: 'Settlement', subtitle: 'Execução no arranjo e confirmação' },
      { id: 'Fails', label: 'Fails', subtitle: 'Falhas, retentativa e fallback' },
    ];

    // Etapas granulares para Fluxo por Etapa & Readback
    const FLOW_STAGES = [
      { id: 'RECEPCAO_VALIDACAO', phase: 'Matching', label: 'Recepção & Identificação', desc: 'Validação contra o plano e identificação de recebimentos.' },
      { id: 'READBACK_PLANO', phase: 'Matching', label: 'Readback do Plano', desc: 'Aguardando confirmação do responsável.', isReadback: true },
      { id: 'CONFERENCIA_ALCADA', phase: 'Clearing', label: 'Recurso & Alçada', desc: 'Conferência de saldo e aprovação de alçada.', isReadback: true },
      { id: 'JANELA_AGENDAMENTO', phase: 'Clearing', label: 'Janela / Corte', desc: 'Aguardando janela de processamento ou próximo dia útil.' },
      { id: 'EXECUCAO_PAYMENTS', phase: 'Settlement', label: 'Em Execução', desc: 'Enviadas ao arranjo aguardando confirmação.' },
      { id: 'FAILOVER_RETRY', phase: 'Fails', label: 'Falha & Retentativa', desc: 'Falha no arranjo em retentativa ou troca de meio.' },
      { id: 'DESFECHO', phase: 'Settlement', label: 'Concluídas / Encerradas', desc: 'Liquidadas, identificadas ou encerradas sem liquidação.' },
    ];

    const STATUS_META = {
      REGISTERED: { label: 'Registrada', tone: 'blue' },
      AWAITING_PLAN_READBACK: { label: 'Aguardando Confirmação', tone: 'amber' },
      AWAITING_APPROVAL_READBACK: { label: 'Aguardando Alçada', tone: 'amber' },
      BLOCKED_NOT_SETTLED: { label: 'Bloqueada', tone: 'red' },
      SCHEDULED_WINDOW: { label: 'Agendada na Janela', tone: 'purple' },
      SETTLEMENT_REQUESTED: { label: 'Em Execução', tone: 'blue' },
      RETRYING_FALLBACK: { label: 'Em Retentativa', tone: 'amber' },
      SETTLED: { label: 'Liquidada', tone: 'green' },
      NOT_SETTLED: { label: 'Não Liquidada', tone: 'red' },
      REJECTED: { label: 'Rejeitada', tone: 'red' },
      CANCELLED: { label: 'Cancelada', tone: 'slate' },
    };

    const REAL_STATUS_PRESETS = [
      { id: 'all', label: 'Todas' },
      { id: 'delayed', label: 'Com Atraso' },
      { id: 'readback_pending', label: 'Readback Pendente' },
      { id: 'readback_not_settled', label: 'Bloqueadas' },
      { id: 'retrying', label: 'Em Retentativa' },
      { id: 'not_settled_or_expired', label: 'Não Liquidadas' },
    ];

    const COLUMN_DEFS = [
      { id: 'planId', label: 'Plano de Liquidação' },
      { id: 'references', label: 'Contrato' },
      { id: 'dates', label: 'Vencimento / Corte' },
      { id: 'scheme', label: 'Arranjo / Tentativas' },
      { id: 'delay', label: 'Situação / Atraso' },
    ];

    /* =========================================================================
       2. DADOS MOCK INICIAIS (ESTRITAMENTE ADERENTES AOS CONTRATOS DO MACRO-VISAO)
       ========================================================================= */
    function createInitialState() {
      const plans = [
        {
          segment: 'Varejo',
          status: 'ACTIVE',
          identification: {
            planId: 'PLN-CONSIGNADO',
            version: 1,
            effectivePeriod: { from: '2026-11-01', to: null },
            owner: { productId: 'CONSIGNADO', operatorId: 'BV-CREDITO' },
          },
          eligibility: {
            directions: ['CASHIN', 'CASHOUT'],
            settlementPatterns: ['DIRECT_CASHOUT', 'IDENTIFIED_RECEIPTS', 'SINGLE_TRANSFER'],
          },
          routing: { allowedScheme: ['PIX', 'STR', 'CORE_BANKING'] },
          policies: {
            amount: { currencies: ['BRL'] },
            calendar: { calendarId: 'FEBRABAN' },
            businessHours: { timezone: 'America/Sao_Paulo', from: '08:00', to: '18:00' },
            cutoff: { time: '17:00', timezone: 'America/Sao_Paulo' },
            limits: { min: 0.01, dailyAmount: 50000000.0 },
            retry: { maximumAttempts: 3, interval: 'PT30S', fallback: ['NEXT_SCHEME', 'SCHEDULE_NEXT_DAY', 'CANCEL'] },
            obligationRetention: { max: 'P180D' },
            readback: { events: ['NOT_SETTLED', 'PENDING'] },
          },
        },
        {
          segment: 'Varejo',
          status: 'ACTIVE',
          identification: {
            planId: 'PLN-CONSIGNADO-REP',
            version: 1,
            effectivePeriod: { from: '2026-11-15', to: null },
            owner: { productId: 'CONSIGNADO', operatorId: 'BV-CREDITO' },
          },
          eligibility: {
            directions: ['CASHIN'],
            settlementPatterns: ['IDENTIFIED_RECEIPTS'],
          },
          routing: { allowedScheme: ['STR', 'PIX', 'CORE_BANKING'] },
          policies: {
            amount: { currencies: ['BRL'] },
            calendar: { calendarId: 'FEBRABAN' },
            businessHours: { timezone: 'America/Sao_Paulo', from: '08:00', to: '18:00' },
            cutoff: { time: '17:00', timezone: 'America/Sao_Paulo' },
            limits: { min: 100.0, dailyAmount: 75000000.0 },
            retry: { maximumAttempts: 2, interval: 'PT60S', fallback: ['NEXT_SCHEME', 'SCHEDULE_NEXT_DAY'] },
            obligationRetention: { max: 'P180D' },
            readback: { events: ['NOT_SETTLED', 'PENDING'] },
          },
        },
        {
          segment: 'Varejo',
          status: 'ACTIVE',
          identification: {
            planId: 'PLN-VEICULOS',
            version: 2,
            effectivePeriod: { from: '2026-10-15', to: null },
            owner: { productId: 'VEICULOS', operatorId: 'BV-VAREJO' },
          },
          eligibility: {
            directions: ['CASHIN', 'CASHOUT'],
            settlementPatterns: ['DIRECT_CASHOUT', 'IDENTIFIED_RECEIPTS'],
          },
          routing: { allowedScheme: ['PIX', 'STR'] },
          policies: {
            amount: { currencies: ['BRL'] },
            calendar: { calendarId: 'FEBRABAN' },
            businessHours: { timezone: 'America/Sao_Paulo', from: '07:00', to: '20:00' },
            cutoff: { time: '17:30', timezone: 'America/Sao_Paulo' },
            limits: { min: 100.0, dailyAmount: 80000000.0 },
            retry: { maximumAttempts: 3, interval: 'PT60S', fallback: ['NEXT_SCHEME', 'SCHEDULE_NEXT_DAY'] },
            obligationRetention: { max: 'P180D' },
            readback: { events: ['NOT_SETTLED', 'PENDING'] },
          },
        },
        {
          segment: 'Varejo',
          status: 'ACTIVE',
          identification: {
            planId: 'PLN-VEICULOS-PORT',
            version: 1,
            effectivePeriod: { from: '2026-11-01', to: null },
            owner: { productId: 'VEICULOS', operatorId: 'BV-VAREJO' },
          },
          eligibility: {
            directions: ['CASHIN', 'CASHOUT'],
            settlementPatterns: ['SINGLE_TRANSFER', 'IDENTIFIED_RECEIPTS'],
          },
          routing: { allowedScheme: ['STR', 'PIX'] },
          policies: {
            amount: { currencies: ['BRL'] },
            calendar: { calendarId: 'FEBRABAN' },
            businessHours: { timezone: 'America/Sao_Paulo', from: '08:00', to: '18:00' },
            cutoff: { time: '17:00', timezone: 'America/Sao_Paulo' },
            limits: { min: 100.0, dailyAmount: 60000000.0 },
            retry: { maximumAttempts: 2, interval: 'PT60S', fallback: ['NEXT_SCHEME', 'CANCEL'] },
            obligationRetention: { max: 'P180D' },
            readback: { events: ['NOT_SETTLED', 'PENDING'] },
          },
        },
        {
          segment: 'Atacado',
          status: 'ACTIVE',
          identification: {
            planId: 'PLN-ATACADO-GIRO',
            version: 1,
            effectivePeriod: { from: '2026-11-01', to: null },
            owner: { productId: 'CAPITAL-GIRO', operatorId: 'BV-ATACADO' },
          },
          eligibility: {
            directions: ['CASHIN', 'CASHOUT'],
            settlementPatterns: ['SINGLE_TRANSFER', 'DIRECT_CASHOUT', 'IDENTIFIED_RECEIPTS'],
          },
          routing: { allowedScheme: ['STR', 'BOLEPIX', 'CORE_BANKING'] },
          policies: {
            amount: { currencies: ['BRL'] },
            calendar: { calendarId: 'FEBRABAN' },
            businessHours: { timezone: 'America/Sao_Paulo', from: '08:00', to: '17:30' },
            cutoff: { time: '17:00', timezone: 'America/Sao_Paulo' },
            limits: { min: 1000.0, dailyAmount: 250000000.0 },
            retry: { maximumAttempts: 2, interval: 'PT120S', fallback: ['NEXT_SCHEME', 'CANCEL'] },
            obligationRetention: { max: 'P180D' },
            readback: { events: ['NOT_SETTLED', 'PENDING'] },
          },
        },
        {
          segment: 'Atacado',
          status: 'ACTIVE',
          identification: {
            planId: 'PLN-ATACADO-GIRO-BPX',
            version: 1,
            effectivePeriod: { from: '2026-12-01', to: null },
            owner: { productId: 'CAPITAL-GIRO', operatorId: 'BV-ATACADO' },
          },
          eligibility: {
            directions: ['CASHIN', 'CASHOUT'],
            settlementPatterns: ['IDENTIFIED_RECEIPTS', 'DIRECT_CASHOUT'],
          },
          routing: { allowedScheme: ['BOLEPIX', 'STR', 'CORE_BANKING'] },
          policies: {
            amount: { currencies: ['BRL'] },
            calendar: { calendarId: 'FEBRABAN' },
            businessHours: { timezone: 'America/Sao_Paulo', from: '08:00', to: '18:00' },
            cutoff: { time: '17:30', timezone: 'America/Sao_Paulo' },
            limits: { min: 500.0, dailyAmount: 120000000.0 },
            retry: { maximumAttempts: 3, interval: 'PT60S', fallback: ['NEXT_SCHEME', 'SCHEDULE_NEXT_DAY'] },
            obligationRetention: { max: 'P180D' },
            readback: { events: ['NOT_SETTLED', 'PENDING'] },
          },
        },
        {
          segment: 'Atacado',
          status: 'ACTIVE',
          identification: {
            planId: 'PLN-TESOURARIA',
            version: 1,
            effectivePeriod: { from: '2026-09-01', to: null },
            owner: { productId: 'TESOURARIA', operatorId: 'BV-TESOURARIA' },
          },
          eligibility: {
            directions: ['CASHIN', 'CASHOUT'],
            settlementPatterns: ['SINGLE_TRANSFER'],
          },
          routing: { allowedScheme: ['STR', 'CORE_BANKING'] },
          policies: {
            amount: { currencies: ['BRL'] },
            calendar: { calendarId: 'FEBRABAN' },
            businessHours: { timezone: 'America/Sao_Paulo', from: '08:30', to: '17:00' },
            cutoff: { time: '16:45', timezone: 'America/Sao_Paulo' },
            limits: { min: 5000.0, dailyAmount: 500000000.0 },
            retry: { maximumAttempts: 2, interval: 'PT60S', fallback: ['SCHEDULE_NEXT_DAY', 'CANCEL'] },
            obligationRetention: { max: 'P180D' },
            readback: { events: ['NOT_SETTLED', 'PENDING'] },
          },
        },
        {
          segment: 'Atacado',
          status: 'ACTIVE',
          identification: {
            planId: 'PLN-VENDAS-COMISSAO',
            version: 1,
            effectivePeriod: { from: '2026-11-10', to: null },
            owner: { productId: 'COMISSAO-REBATE', operatorId: 'BV-VENDAS' },
          },
          eligibility: {
            directions: ['CASHOUT'],
            settlementPatterns: ['DIRECT_CASHOUT'],
          },
          routing: { allowedScheme: ['BOLEPIX', 'CORE_BANKING', 'STR'] },
          policies: {
            amount: { currencies: ['BRL'] },
            calendar: { calendarId: 'FEBRABAN' },
            businessHours: { timezone: 'America/Sao_Paulo', from: '08:00', to: '18:00' },
            cutoff: { time: '17:00', timezone: 'America/Sao_Paulo' },
            limits: { min: 10.0, dailyAmount: 15000000.0 },
            retry: { maximumAttempts: 3, interval: 'PT30S', fallback: ['NEXT_SCHEME', 'SCHEDULE_NEXT_DAY'] },
            obligationRetention: { max: 'P180D' },
            readback: { events: ['NOT_SETTLED', 'PENDING'] },
          },
        },
        {
          segment: 'Varejo',
          status: 'ACTIVE',
          identification: {
            planId: 'PLN-COBRANCA',
            version: 1,
            effectivePeriod: { from: '2026-11-01', to: null },
            owner: { productId: 'COBRANCA', operatorId: 'BV-COBRANCA' },
          },
          eligibility: {
            directions: ['CASHIN'],
            settlementPatterns: ['IDENTIFIED_RECEIPTS'],
          },
          routing: { allowedScheme: ['PIX', 'STR', 'CORE_BANKING'] },
          policies: {
            amount: { currencies: ['BRL'] },
            calendar: { calendarId: 'FEBRABAN' },
            businessHours: { timezone: 'America/Sao_Paulo', from: '00:00', to: '23:59' },
            cutoff: { time: '17:30', timezone: 'America/Sao_Paulo' },
            limits: { min: 0.01, dailyAmount: 120000000.0 },
            retry: { maximumAttempts: 2, interval: 'PT60S', fallback: ['SCHEDULE_NEXT_DAY'] },
            obligationRetention: { max: 'P180D' },
            readback: { events: ['NOT_SETTLED', 'PENDING'] },
          },
        },
        // --- Demais Produtos de Varejo (macro-visao.html) ---
        {
          segment: 'Varejo',
          status: 'ACTIVE',
          identification: { planId: 'PLN-SOLAR', version: 1, effectivePeriod: { from: '2026-10-01', to: null }, owner: { productId: 'SOLAR', operatorId: 'BV-VAREJO' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['DIRECT_CASHOUT', 'IDENTIFIED_RECEIPTS'] },
          routing: { allowedScheme: ['PIX', 'STR'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '07:00', to: '20:00' }, cutoff: { time: '17:30', timezone: 'America/Sao_Paulo' }, limits: { min: 500.0, dailyAmount: 45000000.0 }, retry: { maximumAttempts: 3, interval: 'PT60S', fallback: ['NEXT_SCHEME', 'SCHEDULE_NEXT_DAY'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        {
          segment: 'Varejo',
          status: 'ACTIVE',
          identification: { planId: 'PLN-EGV', version: 1, effectivePeriod: { from: '2026-10-01', to: null }, owner: { productId: 'EGV', operatorId: 'BV-CREDITO' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['SINGLE_TRANSFER', 'IDENTIFIED_RECEIPTS'] },
          routing: { allowedScheme: ['PIX', 'STR', 'CORE_BANKING'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '08:00', to: '19:00' }, cutoff: { time: '17:00', timezone: 'America/Sao_Paulo' }, limits: { min: 1000.0, dailyAmount: 60000000.0 }, retry: { maximumAttempts: 3, interval: 'PT30S', fallback: ['NEXT_SCHEME', 'SCHEDULE_NEXT_DAY'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        {
          segment: 'Varejo',
          status: 'ACTIVE',
          identification: { planId: 'PLN-CDB-POS', version: 1, effectivePeriod: { from: '2026-09-15', to: null }, owner: { productId: 'CDB-POS', operatorId: 'BV-INVEST' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['SINGLE_TRANSFER', 'IDENTIFIED_RECEIPTS'] },
          routing: { allowedScheme: ['CORE_BANKING', 'PIX', 'STR'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '07:00', to: '21:00' }, cutoff: { time: '18:00', timezone: 'America/Sao_Paulo' }, limits: { min: 100.0, dailyAmount: 90000000.0 }, retry: { maximumAttempts: 2, interval: 'PT30S', fallback: ['NEXT_SCHEME', 'SCHEDULE_NEXT_DAY'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        {
          segment: 'Varejo',
          status: 'ACTIVE',
          identification: { planId: 'PLN-EP-VAREJO', version: 1, effectivePeriod: { from: '2026-10-10', to: null }, owner: { productId: 'EMPRESTIMO-PESSOAL', operatorId: 'BV-CREDITO' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['DIRECT_CASHOUT', 'IDENTIFIED_RECEIPTS'] },
          routing: { allowedScheme: ['PIX', 'CORE_BANKING', 'STR'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '00:00', to: '23:59' }, cutoff: { time: '17:30', timezone: 'America/Sao_Paulo' }, limits: { min: 200.0, dailyAmount: 30000000.0 }, retry: { maximumAttempts: 3, interval: 'PT30S', fallback: ['NEXT_SCHEME', 'CANCEL'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        {
          segment: 'Varejo',
          status: 'ACTIVE',
          identification: { planId: 'PLN-CHEQUE-ESP', version: 1, effectivePeriod: { from: '2026-10-01', to: null }, owner: { productId: 'CHEQUE-ESPECIAL', operatorId: 'BV-VAREJO' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['SINGLE_TRANSFER', 'IDENTIFIED_RECEIPTS'] },
          routing: { allowedScheme: ['CORE_BANKING', 'PIX'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '00:00', to: '23:59' }, cutoff: { time: '20:00', timezone: 'America/Sao_Paulo' }, limits: { min: 1.0, dailyAmount: 20000000.0 }, retry: { maximumAttempts: 2, interval: 'PT30S', fallback: ['SCHEDULE_NEXT_DAY'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        {
          segment: 'Varejo',
          status: 'ACTIVE',
          identification: { planId: 'PLN-CONSORCIO', version: 1, effectivePeriod: { from: '2026-10-20', to: null }, owner: { productId: 'CONSORCIO', operatorId: 'BV-VAREJO' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['DIRECT_CASHOUT', 'IDENTIFIED_RECEIPTS'] },
          routing: { allowedScheme: ['STR', 'PIX'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '08:00', to: '18:00' }, cutoff: { time: '17:00', timezone: 'America/Sao_Paulo' }, limits: { min: 150.0, dailyAmount: 25000000.0 }, retry: { maximumAttempts: 2, interval: 'PT60S', fallback: ['NEXT_SCHEME', 'SCHEDULE_NEXT_DAY'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        // --- Demais Produtos de Atacado (macro-visao.html) ---
        {
          segment: 'Atacado',
          status: 'ACTIVE',
          identification: { planId: 'PLN-CAPTACAO-LOCAL', version: 1, effectivePeriod: { from: '2026-09-01', to: null }, owner: { productId: 'CAPTACAO-LOCAL', operatorId: 'BV-MERCADOS' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['SINGLE_TRANSFER', 'IDENTIFIED_RECEIPTS'] },
          routing: { allowedScheme: ['STR', 'CORE_BANKING'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '08:30', to: '17:00' }, cutoff: { time: '16:45', timezone: 'America/Sao_Paulo' }, limits: { min: 10000.0, dailyAmount: 400000000.0 }, retry: { maximumAttempts: 2, interval: 'PT60S', fallback: ['SCHEDULE_NEXT_DAY', 'CANCEL'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        {
          segment: 'Atacado',
          status: 'ACTIVE',
          identification: { planId: 'PLN-TVM', version: 1, effectivePeriod: { from: '2026-09-10', to: null }, owner: { productId: 'TVM', operatorId: 'BV-MERCADOS' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['SINGLE_TRANSFER', 'IDENTIFIED_RECEIPTS'] },
          routing: { allowedScheme: ['STR', 'CORE_BANKING'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '08:30', to: '17:00' }, cutoff: { time: '16:30', timezone: 'America/Sao_Paulo' }, limits: { min: 50000.0, dailyAmount: 350000000.0 }, retry: { maximumAttempts: 2, interval: 'PT120S', fallback: ['SCHEDULE_NEXT_DAY', 'CANCEL'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        {
          segment: 'Atacado',
          status: 'ACTIVE',
          identification: { planId: 'PLN-DERIVATIVOS', version: 1, effectivePeriod: { from: '2026-09-01', to: null }, owner: { productId: 'DERIVATIVOS', operatorId: 'BV-MERCADOS' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['SINGLE_TRANSFER'] },
          routing: { allowedScheme: ['STR', 'CORE_BANKING'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '08:30', to: '17:00' }, cutoff: { time: '16:45', timezone: 'America/Sao_Paulo' }, limits: { min: 1000.0, dailyAmount: 300000000.0 }, retry: { maximumAttempts: 2, interval: 'PT60S', fallback: ['SCHEDULE_NEXT_DAY', 'CANCEL'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        {
          segment: 'Atacado',
          status: 'ACTIVE',
          identification: { planId: 'PLN-AGRO', version: 2, effectivePeriod: { from: '2026-10-01', to: null }, owner: { productId: 'PRODUTOS-AGRO', operatorId: 'BV-ATACADO' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['SINGLE_TRANSFER', 'DIRECT_CASHOUT', 'IDENTIFIED_RECEIPTS'] },
          routing: { allowedScheme: ['STR', 'BOLEPIX', 'CORE_BANKING'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '08:00', to: '17:30' }, cutoff: { time: '17:00', timezone: 'America/Sao_Paulo' }, limits: { min: 5000.0, dailyAmount: 200000000.0 }, retry: { maximumAttempts: 3, interval: 'PT60S', fallback: ['NEXT_SCHEME', 'SCHEDULE_NEXT_DAY'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        {
          segment: 'Atacado',
          status: 'ACTIVE',
          identification: { planId: 'PLN-BNDES', version: 1, effectivePeriod: { from: '2026-10-05', to: null }, owner: { productId: 'REPASSES-BNDES', operatorId: 'BV-ATACADO' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['SINGLE_TRANSFER', 'IDENTIFIED_RECEIPTS'] },
          routing: { allowedScheme: ['STR', 'CORE_BANKING'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '08:00', to: '17:00' }, cutoff: { time: '16:30', timezone: 'America/Sao_Paulo' }, limits: { min: 10000.0, dailyAmount: 180000000.0 }, retry: { maximumAttempts: 2, interval: 'PT120S', fallback: ['SCHEDULE_NEXT_DAY', 'CANCEL'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        {
          segment: 'Atacado',
          status: 'ACTIVE',
          identification: { planId: 'PLN-NOTA-BV', version: 1, effectivePeriod: { from: '2026-10-12', to: null }, owner: { productId: 'NOTA-COMERCIAL', operatorId: 'BV-ATACADO' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['SINGLE_TRANSFER', 'IDENTIFIED_RECEIPTS'] },
          routing: { allowedScheme: ['STR', 'CORE_BANKING'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '08:00', to: '17:30' }, cutoff: { time: '17:00', timezone: 'America/Sao_Paulo' }, limits: { min: 50000.0, dailyAmount: 220000000.0 }, retry: { maximumAttempts: 2, interval: 'PT60S', fallback: ['SCHEDULE_NEXT_DAY'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        {
          segment: 'Atacado',
          status: 'ACTIVE',
          identification: { planId: 'PLN-FIANCAS', version: 1, effectivePeriod: { from: '2026-10-01', to: null }, owner: { productId: 'FIANCAS', operatorId: 'BV-ATACADO' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['IDENTIFIED_RECEIPTS', 'SINGLE_TRANSFER'] },
          routing: { allowedScheme: ['CORE_BANKING', 'STR', 'BOLEPIX'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '08:00', to: '17:30' }, cutoff: { time: '17:00', timezone: 'America/Sao_Paulo' }, limits: { min: 500.0, dailyAmount: 100000000.0 }, retry: { maximumAttempts: 2, interval: 'PT60S', fallback: ['NEXT_SCHEME', 'SCHEDULE_NEXT_DAY'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        {
          segment: 'Atacado',
          status: 'ACTIVE',
          identification: { planId: 'PLN-TRADE-FINANCE', version: 1, effectivePeriod: { from: '2026-09-20', to: null }, owner: { productId: 'MOEDA-ESTRANGEIRA', operatorId: 'BV-FX' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['SINGLE_TRANSFER', 'IDENTIFIED_RECEIPTS'] },
          routing: { allowedScheme: ['STR', 'CORE_BANKING'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '08:30', to: '16:30' }, cutoff: { time: '16:00', timezone: 'America/Sao_Paulo' }, limits: { min: 10000.0, dailyAmount: 260000000.0 }, retry: { maximumAttempts: 2, interval: 'PT120S', fallback: ['SCHEDULE_NEXT_DAY', 'CANCEL'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        {
          segment: 'Atacado',
          status: 'ACTIVE',
          identification: { planId: 'PLN-CAMBIO-FX', version: 1, effectivePeriod: { from: '2026-09-20', to: null }, owner: { productId: 'CAMBIO', operatorId: 'BV-FX' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['SINGLE_TRANSFER', 'DIRECT_CASHOUT', 'IDENTIFIED_RECEIPTS'] },
          routing: { allowedScheme: ['STR', 'BOLEPIX', 'CORE_BANKING'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '08:30', to: '17:00' }, cutoff: { time: '16:30', timezone: 'America/Sao_Paulo' }, limits: { min: 1000.0, dailyAmount: 300000000.0 }, retry: { maximumAttempts: 2, interval: 'PT60S', fallback: ['NEXT_SCHEME', 'SCHEDULE_NEXT_DAY'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        {
          segment: 'Atacado',
          status: 'ACTIVE',
          identification: { planId: 'PLN-RECEBIVEIS', version: 2, effectivePeriod: { from: '2026-10-15', to: null }, owner: { productId: 'RECEBIVEIS', operatorId: 'BV-RECEBIVEIS' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['DIRECT_CASHOUT', 'IDENTIFIED_RECEIPTS'] },
          routing: { allowedScheme: ['BOLEPIX', 'STR', 'CORE_BANKING'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '08:00', to: '18:00' }, cutoff: { time: '17:00', timezone: 'America/Sao_Paulo' }, limits: { min: 500.0, dailyAmount: 190000000.0 }, retry: { maximumAttempts: 3, interval: 'PT30S', fallback: ['NEXT_SCHEME', 'SCHEDULE_NEXT_DAY'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
        {
          segment: 'Atacado',
          status: 'ACTIVE',
          identification: { planId: 'PLN-ROTATIVO-PJ', version: 1, effectivePeriod: { from: '2026-10-01', to: null }, owner: { productId: 'ROTATIVO-PJ', operatorId: 'BV-ATACADO' } },
          eligibility: { directions: ['CASHIN', 'CASHOUT'], settlementPatterns: ['SINGLE_TRANSFER', 'IDENTIFIED_RECEIPTS'] },
          routing: { allowedScheme: ['CORE_BANKING', 'BOLEPIX', 'STR'] },
          policies: { amount: { currencies: ['BRL'] }, calendar: { calendarId: 'FEBRABAN' }, businessHours: { timezone: 'America/Sao_Paulo', from: '07:00', to: '20:00' }, cutoff: { time: '17:30', timezone: 'America/Sao_Paulo' }, limits: { min: 100.0, dailyAmount: 140000000.0 }, retry: { maximumAttempts: 2, interval: 'PT30S', fallback: ['NEXT_SCHEME', 'SCHEDULE_NEXT_DAY'] }, obligationRetention: { max: 'P180D' }, readback: { events: ['NOT_SETTLED', 'PENDING'] } },
        },
      ];

      const obligations = [
        {
          obligationId: 'OBL-01JCVP8YQ6J83S2F',
          planId: 'PLN-CONSIGNADO',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'CONSIGNADO', operatorId: 'BV-CREDITO' },
          direction: 'CASHOUT',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 1500.0, currency: 'BRL' },
          debtor: { partyId: 'BV-CREDITO', accountId: 'ACC-TREASURY-01' },
          creditor: { partyId: 'CUSTOMER-123', accountId: 'ACC-DEST-123' },
          references: { businessReference: 'CONTRACT-9988', correlationId: 'CORR-001' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:00:00-03:00',
          createdAt: '2027-01-14T09:12:10-03:00',
          phase: 'Matching',
          flowStage: 'READBACK_PLANO',
          status: 'AWAITING_PLAN_READBACK',
          readback: {
            state: 'PENDING',
            type: 'PLAN_CONFIRMATION',
            requestedEvent: 'OBLIGATION_CONFIRMATION_REQUESTED',
            requestedAt: '2027-01-14T09:12:14-03:00',
            message: 'Aguardando confirmação do responsável Consignado sobre o plano PLN-CONSIGNADO v1.',
          },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [],
          events: [
            { ts: '09:12:10', name: 'OBLIGATION_REGISTERED', detail: 'Obrigação recebida e registrada no HLIQ' },
            { ts: '09:12:14', name: 'OBLIGATION_CONFIRMATION_REQUESTED', detail: 'Readback do plano enviado para Consignado — aguardando resposta' },
          ],
        },
        {
          obligationId: 'OBL-01JCVQ2K9M44AT01',
          planId: 'PLN-ATACADO-GIRO',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'CAPITAL-GIRO', operatorId: 'BV-ATACADO' },
          direction: 'CASHOUT',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 4850000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-ATACADO', accountId: 'ACC-TESOURARIA-CIB' },
          creditor: { partyId: 'CORP-ALFA-IND', accountId: 'ACC-STR-341-9981' },
          references: { businessReference: 'CIB-GIRO-2026-441', correlationId: 'CORR-441' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:00:00-03:00',
          createdAt: '2027-01-14T10:05:00-03:00',
          phase: 'Clearing',
          flowStage: 'CONFERENCIA_ALCADA',
          status: 'AWAITING_APPROVAL_READBACK',
          readback: {
            state: 'PENDING',
            type: 'APPROVAL',
            requestedEvent: 'APPROVAL_REQUESTED',
            requestedAt: '2027-01-14T10:06:02-03:00',
            message: 'Aguardando aprovação de alçada pelo responsável Capital de Giro (valor acima do limite automático).',
          },
          delay: { isDelayed: true, severity: 'warning', reason: 'Readback de alçada aguardando resposta há 42 min', minutesLate: 42, affectedScheme: null },
          orders: [],
          events: [
            { ts: '10:05:00', name: 'OBLIGATION_REGISTERED', detail: 'Obrigação de desembolso registrada' },
            { ts: '10:05:18', name: 'OBLIGATION_READY_TO_SETTLE', detail: 'Validada contra o plano PLN-ATACADO-GIRO' },
            { ts: '10:06:02', name: 'APPROVAL_REQUESTED', detail: 'Readback de alçada enviado para Capital de Giro — aguardando resposta' },
          ],
        },
        {
          obligationId: 'OBL-01JCVQ7B2N90RD02',
          planId: 'PLN-VENDAS-COMISSAO',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'COMISSAO-REBATE', operatorId: 'BV-VENDAS' },
          direction: 'CASHOUT',
          settlementPattern: 'DIRECT_CASHOUT',
          amount: { value: 185000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-VENDAS', accountId: 'ACC-COMISSAO-01' },
          creditor: { partyId: 'PARCEIRO-DELTA', accountId: 'ACC-EXT-237-112' },
          references: { businessReference: 'REBATE-2026-089', correlationId: 'CORR-089' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:00:00-03:00',
          createdAt: '2027-01-14T08:40:00-03:00',
          phase: 'Clearing',
          flowStage: 'CONFERENCIA_ALCADA',
          status: 'BLOCKED_NOT_SETTLED',
          readback: {
            state: 'NOT_SETTLED',
            type: 'APPROVAL',
            requestedEvent: 'APPROVAL_REQUESTED',
            requestedAt: '2027-01-14T08:41:10-03:00',
            message: 'Disparo bloqueado: produto Comissão e Rebate sinalizou divergência de conta favorecida no readback.',
          },
          delay: { isDelayed: true, severity: 'danger', reason: 'Bloqueada no Readback — não pode ser disparada', minutesLate: 95, affectedScheme: null },
          orders: [],
          events: [
            { ts: '08:40:00', name: 'OBLIGATION_REGISTERED', detail: 'Obrigação de rebate recebida' },
            { ts: '08:41:10', name: 'APPROVAL_REQUESTED', detail: 'Solicitação de readback enviada para Comissão e Rebate' },
            { ts: '08:55:20', name: 'OBLIGATION_NOT_SETTLED', detail: 'Readback bloqueado pelo produto — disparo impedido' },
          ],
        },
        {
          obligationId: 'OBL-01JCVR1X8P12FL03',
          planId: 'PLN-VEICULOS',
          planVersion: 2,
          segment: 'Varejo',
          owner: { productId: 'VEICULOS', operatorId: 'BV-VAREJO' },
          direction: 'CASHOUT',
          settlementPattern: 'DIRECT_CASHOUT',
          amount: { value: 64200.0, currency: 'BRL' },
          debtor: { partyId: 'BV-VAREJO', accountId: 'ACC-DESEMB-AUTO' },
          creditor: { partyId: 'LOJA-AUTO-SUL', accountId: 'ACC-PIX-001-778' },
          references: { businessReference: 'FIN-VEIC-77210', correlationId: 'CORR-772' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:30:00-03:00',
          createdAt: '2027-01-14T11:15:00-03:00',
          phase: 'Fails',
          flowStage: 'FAILOVER_RETRY',
          status: 'RETRYING_FALLBACK',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: true, severity: 'warning', reason: 'Falha no Pix (instabilidade SPI) — Fallback acionado para TED / STR (Tentativa 2/3)', minutesLate: 24, affectedScheme: 'PIX' },
          orders: [
            { orderId: 'ORD-PIX-9011', attempt: 1, scheme: 'PIX', sentAt: '11:15:30', status: 'PAYMENT_FAILED', detail: 'Timeout SPI / Indisponibilidade momentânea no arranjo Pix' },
            { orderId: 'ORD-STR-9012', attempt: 2, scheme: 'STR', sentAt: '11:16:35', status: 'SETTLEMENT_REQUESTED', detail: 'Troca automática para próximo arranjo (TED / STR) conforme plano' },
          ],
          events: [
            { ts: '11:15:00', name: 'OBLIGATION_REGISTERED', detail: 'Desembolso de Veículos recebido' },
            { ts: '11:15:30', name: 'SETTLE_OBLIGATION', detail: 'Enviada para liquidação via Pix' },
            { ts: '11:16:02', name: 'PAYMENT_FAILED', detail: 'Falha reportada no arranjo Pix' },
            { ts: '11:16:30', name: 'OBLIGATION_READY_TO_SETTLE', detail: 'Fallback acionou troca de arranjo: Pix → TED / STR' },
            { ts: '11:16:35', name: 'SETTLE_OBLIGATION', detail: 'Reenviada para liquidação via TED / STR' },
          ],
        },
        {
          obligationId: 'OBL-01JCVR9M5Q45ST04',
          planId: 'PLN-ATACADO-GIRO',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'CAPITAL-GIRO', operatorId: 'BV-ATACADO' },
          direction: 'CASHOUT',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 2350000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-ATACADO', accountId: 'ACC-TESOURARIA-CIB' },
          creditor: { partyId: 'AGRO-VERDE-SA', accountId: 'ACC-STR-033-5521' },
          references: { businessReference: 'CIB-GIRO-2026-445', correlationId: 'CORR-445' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:00:00-03:00',
          createdAt: '2027-01-14T12:20:00-03:00',
          phase: 'Settlement',
          flowStage: 'EXECUCAO_PAYMENTS',
          status: 'SETTLEMENT_REQUESTED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: true, severity: 'warning', reason: 'Retorno TED / STR acima do tempo esperado (+19 min aguardando confirmação)', minutesLate: 19, affectedScheme: 'STR' },
          orders: [
            { orderId: 'ORD-STR-9040', attempt: 1, scheme: 'STR', sentAt: '12:21:10', status: 'SETTLEMENT_REQUESTED', detail: 'Enviada ao executor de pagamentos (TED / STR) — aguardando confirmação' },
          ],
          events: [
            { ts: '12:20:00', name: 'OBLIGATION_REGISTERED', detail: 'Obrigação registrada' },
            { ts: '12:20:40', name: 'APPROVAL_GRANTED', detail: 'Alçada concedida por Capital de Giro' },
            { ts: '12:21:10', name: 'SETTLE_OBLIGATION', detail: 'Enviada para liquidação via TED / STR' },
            { ts: '12:21:11', name: 'SETTLEMENT_REQUESTED', detail: 'HLIQ aguardando retorno do executor' },
          ],
        },
        {
          obligationId: 'OBL-01JCVS4T2W88CT05',
          planId: 'PLN-TESOURARIA',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'TESOURARIA', operatorId: 'BV-TESOURARIA' },
          direction: 'CASHOUT',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 9200000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-TESOURARIA', accountId: 'ACC-TESOURARIA-01' },
          creditor: { partyId: 'CONTRAPARTE-B3', accountId: 'ACC-STR-000-001' },
          references: { businessReference: 'TES-LIQ-2026-882', correlationId: 'CORR-882' },
          dueDate: '2027-01-15',
          expireAt: '2027-01-15T16:45:00-03:00',
          createdAt: '2027-01-14T16:51:00-03:00',
          phase: 'Clearing',
          flowStage: 'JANELA_AGENDAMENTO',
          status: 'SCHEDULED_WINDOW',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: true, severity: 'warning', reason: 'Recebida após horário de corte (16:45) — reagendada para o próximo dia útil', minutesLate: 15, affectedScheme: 'STR' },
          orders: [],
          events: [
            { ts: '16:51:00', name: 'OBLIGATION_REGISTERED', detail: 'Obrigação recebida após horário de corte 16:45' },
            { ts: '16:51:04', name: 'SETTLEMENT_SCHEDULED', detail: 'Retida na janela de processamento para o próximo dia útil' },
          ],
        },
        {
          obligationId: 'OBL-01JCVS8R1K33EX06',
          planId: 'PLN-CONSIGNADO',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'CONSIGNADO', operatorId: 'BV-CREDITO' },
          direction: 'CASHOUT',
          settlementPattern: 'DIRECT_CASHOUT',
          amount: { value: 8400.0, currency: 'BRL' },
          debtor: { partyId: 'BV-CREDITO', accountId: 'ACC-TREASURY-01' },
          creditor: { partyId: 'CUSTOMER-882', accountId: 'ACC-EXT-104-009' },
          references: { businessReference: 'CONTRACT-8812', correlationId: 'CORR-812' },
          dueDate: '2027-01-13',
          expireAt: '2027-01-13T17:00:00-03:00',
          createdAt: '2027-01-13T15:10:00-03:00',
          phase: 'Fails',
          flowStage: 'DESFECHO',
          status: 'NOT_SETTLED',
          readback: {
            state: 'NOT_SETTLED',
            type: 'POST_FAILURE',
            requestedEvent: 'OBLIGATION_NOT_SETTLED',
            requestedAt: '2027-01-13T17:00:01-03:00',
            message: 'Tentativas esgotadas (Pix e TED rejeitados por conta encerrada) e prazo limite ultrapassado.',
          },
          delay: { isDelayed: true, severity: 'danger', reason: 'Falha Pix + TED (conta destino encerrada) — limite de tentativas atingido e prazo expirado', minutesLate: 180, affectedScheme: 'PIX' },
          orders: [
            { orderId: 'ORD-PIX-8801', attempt: 1, scheme: 'PIX', sentAt: '15:10:15', status: 'PAYMENT_FAILED', detail: 'Chave/conta destino encerrada no participante recebedor' },
            { orderId: 'ORD-STR-8802', attempt: 2, scheme: 'STR', sentAt: '15:11:00', status: 'PAYMENT_FAILED', detail: 'TED devolvida — conta destino encerrada' },
            { orderId: 'ORD-COR-8803', attempt: 3, scheme: 'CORE_BANKING', sentAt: '15:12:00', status: 'PAYMENT_FAILED', detail: 'Conta não elegível para liquidação interna' },
          ],
          events: [
            { ts: '15:10:00', name: 'OBLIGATION_REGISTERED', detail: 'Obrigação registrada' },
            { ts: '15:10:15', name: 'SETTLE_OBLIGATION', detail: 'Tentativa 1 via PIX' },
            { ts: '15:10:22', name: 'PAYMENT_FAILED', detail: 'Falha PIX — conta encerrada' },
            { ts: '15:12:08', name: 'RETRY_LIMIT_EXCEEDED', detail: '3/3 tentativas do plano esgotadas' },
            { ts: '17:00:01', name: 'OBLIGATION_EXPIRED', detail: 'Prazo expireAt atingido' },
            { ts: '17:00:02', name: 'OBLIGATION_NOT_SETTLED', detail: 'Evento final publicado ao responsável CONSIGNADO' },
          ],
        },
        {
          obligationId: 'OBL-01JCVT1P9L66OK07',
          planId: 'PLN-VEICULOS',
          planVersion: 2,
          segment: 'Varejo',
          owner: { productId: 'VEICULOS', operatorId: 'BV-VAREJO' },
          direction: 'CASHOUT',
          settlementPattern: 'DIRECT_CASHOUT',
          amount: { value: 91500.0, currency: 'BRL' },
          debtor: { partyId: 'BV-VAREJO', accountId: 'ACC-DESEMB-AUTO' },
          creditor: { partyId: 'CONCESS-PRIME', accountId: 'ACC-PIX-341-440' },
          references: { businessReference: 'FIN-VEIC-77190', correlationId: 'CORR-719' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:30:00-03:00',
          createdAt: '2027-01-14T09:30:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'ORD-PIX-9002', attempt: 1, scheme: 'PIX', sentAt: '09:30:12', status: 'PAYMENT_DELIVERED', detail: 'Liquidada em tempo real via PIX' },
          ],
          events: [
            { ts: '09:30:00', name: 'OBLIGATION_REGISTERED', detail: 'Obrigação registrada' },
            { ts: '09:30:05', name: 'OBLIGATION_READY_TO_SETTLE', detail: 'Validada no plano PLN-VEICULOS' },
            { ts: '09:30:12', name: 'SETTLE_OBLIGATION', detail: 'Enviada para liquidação via Pix' },
            { ts: '09:30:15', name: 'PAYMENT_DELIVERED', detail: 'Confirmação recebida de Payments' },
            { ts: '09:30:16', name: 'OBLIGATION_SETTLED', detail: 'Notificação publicada para VEICULOS e Financeiro' },
          ],
        },
        {
          obligationId: 'OBL-01JCVT5H4J22IN08',
          planId: 'PLN-COBRANCA',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'COBRANCA', operatorId: 'BV-COBRANCA' },
          direction: 'CASHIN',
          settlementPattern: 'IDENTIFIED_RECEIPTS',
          amount: { value: 4250.0, currency: 'BRL' },
          debtor: { partyId: 'CUSTOMER-554', accountId: 'ACC-EXT-260-118' },
          creditor: { partyId: 'BV-COBRANCA', accountId: 'ACC-RECEB-01' },
          references: { businessReference: 'PARC-2026-55401', correlationId: 'CORR-554' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:30:00-03:00',
          createdAt: '2027-01-14T08:00:00-03:00',
          phase: 'Matching',
          flowStage: 'RECEPCAO_VALIDACAO',
          status: 'REGISTERED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [],
          events: [
            { ts: '08:00:00', name: 'OBLIGATION_REGISTERED', detail: 'Obrigação a receber registrada aguardando entrada financeira' },
          ],
        },
        {
          obligationId: 'OBL-01JCVT9C3D11IN09',
          planId: 'PLN-ATACADO-GIRO',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'CAPITAL-GIRO', operatorId: 'BV-ATACADO' },
          direction: 'CASHIN',
          settlementPattern: 'IDENTIFIED_RECEIPTS',
          amount: { value: 1250000.0, currency: 'BRL' },
          debtor: { partyId: 'CORP-BETA-LOG', accountId: 'ACC-EXT-001-889' },
          creditor: { partyId: 'BV-ATACADO', accountId: 'ACC-RESERVA-BOLSÃO' },
          references: { businessReference: 'CIB-PARC-2026-104', correlationId: 'CORR-104' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:00:00-03:00',
          createdAt: '2027-01-14T08:15:00-03:00',
          phase: 'Matching',
          flowStage: 'RECEPCAO_VALIDACAO',
          status: 'REGISTERED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [],
          events: [
            { ts: '08:15:00', name: 'OBLIGATION_REGISTERED', detail: 'Parcela a receber registrada aguardando identificação em Conta Reserva' },
          ],
        },
        {
          obligationId: 'OBL-01JCVU2W7M99OK10',
          planId: 'PLN-TESOURARIA',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'TESOURARIA', operatorId: 'BV-TESOURARIA' },
          direction: 'CASHIN',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 6400000.0, currency: 'BRL' },
          debtor: { partyId: 'INST-MERCADO-02', accountId: 'ACC-STR-001-220' },
          creditor: { partyId: 'BV-TESOURARIA', accountId: 'ACC-TESOURARIA-01' },
          references: { businessReference: 'TES-REC-2026-309', correlationId: 'CORR-309' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T16:45:00-03:00',
          createdAt: '2027-01-14T10:12:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'ORD-STR-9021', attempt: 1, scheme: 'STR', sentAt: '10:12:40', status: 'PAYMENT_RECEIVED', detail: 'Recebimento liquidado via STR' },
          ],
          events: [
            { ts: '10:12:00', name: 'OBLIGATION_REGISTERED', detail: 'Obrigação de recebimento registrada' },
            { ts: '10:12:40', name: 'PAYMENT_RECEIVED', detail: 'Entrada confirmada via TED / STR' },
            { ts: '10:12:41', name: 'PAYMENT_MATCHED', detail: 'Entrada vinculada a OBL-01JCVU2W7M99OK10' },
            { ts: '10:12:42', name: 'OBLIGATION_SETTLED', detail: 'Recebimento confirmado e publicado' },
          ],
        },
        {
          obligationId: 'OBL-01JCVU8K1P44IN11',
          planId: 'PLN-COBRANCA',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'COBRANCA', operatorId: 'BV-COBRANCA' },
          direction: 'CASHIN',
          settlementPattern: 'IDENTIFIED_RECEIPTS',
          amount: { value: 18750.0, currency: 'BRL' },
          debtor: { partyId: 'CUSTOMER-712', accountId: 'ACC-EXT-341-662' },
          creditor: { partyId: 'BV-COBRANCA', accountId: 'ACC-RESERVA-BOLSÃO' },
          references: { businessReference: 'PARC-2026-71209', correlationId: 'CORR-712' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:30:00-03:00',
          createdAt: '2027-01-14T09:45:00-03:00',
          phase: 'Matching',
          flowStage: 'RECEPCAO_VALIDACAO',
          status: 'REGISTERED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: true, severity: 'warning', reason: 'Recebimento via TED / STR na Conta Reserva sem identificação automática há 36 min', minutesLate: 36, affectedScheme: 'STR' },
          orders: [],
          events: [
            { ts: '09:45:00', name: 'OBLIGATION_REGISTERED', detail: 'Obrigação de recebimento registrada aguardando entrada' },
            { ts: '11:30:12', name: 'PAYMENT_RECEIVED', detail: 'Entrada recebida na Conta Reserva sem referência automática' },
          ],
        },
        {
          obligationId: 'OBL-01JCVV3M9R77IN12',
          planId: 'PLN-CONSIGNADO-REP',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'CONSIGNADO', operatorId: 'BV-CREDITO' },
          direction: 'CASHIN',
          settlementPattern: 'IDENTIFIED_RECEIPTS',
          amount: { value: 312400.0, currency: 'BRL' },
          debtor: { partyId: 'CONVENIO-INSS-01', accountId: 'ACC-PIX-001-902' },
          creditor: { partyId: 'BV-CREDITO', accountId: 'ACC-RECEB-CONSIG' },
          references: { businessReference: 'LOTE-CONSIG-2026-12', correlationId: 'CORR-912' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:00:00-03:00',
          createdAt: '2027-01-14T10:40:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'REC-PIX-9055', attempt: 1, scheme: 'PIX', sentAt: '10:40:18', status: 'PAYMENT_RECEIVED', detail: 'Recebimento de lote liquidado via Pix' },
          ],
          events: [
            { ts: '10:40:00', name: 'OBLIGATION_REGISTERED', detail: 'Recebimento de lote Consignado registrado' },
            { ts: '10:40:18', name: 'PAYMENT_RECEIVED', detail: 'Entrada recebida via Pix' },
            { ts: '10:40:19', name: 'PAYMENT_MATCHED', detail: 'Recebimento identificado automaticamente' },
            { ts: '10:40:20', name: 'OBLIGATION_SETTLED', detail: 'Recebimento liquidado e publicado para Consignado' },
          ],
        },
        // --- Obrigações dos demais produtos de Varejo (macro-visao.html) ---
        {
          obligationId: 'OBL-01JCVW1A2S01SL13',
          planId: 'PLN-SOLAR',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'SOLAR', operatorId: 'BV-VAREJO' },
          direction: 'CASHOUT',
          settlementPattern: 'DIRECT_CASHOUT',
          amount: { value: 38900.0, currency: 'BRL' },
          debtor: { partyId: 'BV-VAREJO', accountId: 'ACC-DESEMB-SOLAR' },
          creditor: { partyId: 'INTEGRADOR-HELIO-SOLAR', accountId: 'ACC-PIX-341-512' },
          references: { businessReference: 'SOLAR-INT-2026-501', correlationId: 'CORR-501' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:30:00-03:00',
          createdAt: '2027-01-14T11:02:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'ORD-PIX-9101', attempt: 1, scheme: 'PIX', sentAt: '11:02:14', status: 'PAYMENT_DELIVERED', detail: 'Desembolso ao integrador Solar liquidado via Pix' },
          ],
          events: [
            { ts: '11:02:00', name: 'OBLIGATION_REGISTERED', detail: 'Desembolso Solar a terceiro (integrador) registrado' },
            { ts: '11:02:14', name: 'SETTLE_OBLIGATION', detail: 'Enviada para liquidação via Pix' },
            { ts: '11:02:17', name: 'PAYMENT_DELIVERED', detail: 'Pagamento entregue ao integrador' },
            { ts: '11:02:18', name: 'OBLIGATION_SETTLED', detail: 'Desembolso Solar liquidado' },
          ],
        },
        {
          obligationId: 'OBL-01JCVW4B7S02SL14',
          planId: 'PLN-SOLAR',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'SOLAR', operatorId: 'BV-VAREJO' },
          direction: 'CASHIN',
          settlementPattern: 'IDENTIFIED_RECEIPTS',
          amount: { value: 1480.0, currency: 'BRL' },
          debtor: { partyId: 'CUSTOMER-SOL-309', accountId: 'ACC-EXT-033-801' },
          creditor: { partyId: 'BV-VAREJO', accountId: 'ACC-RECEB-SOLAR' },
          references: { businessReference: 'SOLAR-PARC-2026-509', correlationId: 'CORR-509' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:30:00-03:00',
          createdAt: '2027-01-14T09:15:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'REC-PIX-9104', attempt: 1, scheme: 'PIX', sentAt: '09:16:05', status: 'PAYMENT_RECEIVED', detail: 'Parcela Solar identificada automaticamente via Pix' },
          ],
          events: [
            { ts: '09:15:00', name: 'OBLIGATION_REGISTERED', detail: 'Recebimento de parcela Solar registrado' },
            { ts: '09:16:05', name: 'PAYMENT_MATCHED', detail: 'Parcela identificada automaticamente' },
            { ts: '09:16:06', name: 'OBLIGATION_SETTLED', detail: 'Recebimento Solar liquidado' },
          ],
        },
        {
          obligationId: 'OBL-01JCVW8C3E01EG15',
          planId: 'PLN-EGV',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'EGV', operatorId: 'BV-CREDITO' },
          direction: 'CASHOUT',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 42000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-CREDITO', accountId: 'ACC-DESEMB-EGV' },
          creditor: { partyId: 'CUSTOMER-EGV-410', accountId: 'ACC-PIX-237-908' },
          references: { businessReference: 'EGV-2026-310', correlationId: 'CORR-310' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:00:00-03:00',
          createdAt: '2027-01-14T10:25:00-03:00',
          phase: 'Settlement',
          flowStage: 'EXECUCAO_PAYMENTS',
          status: 'SETTLEMENT_REQUESTED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'ORD-PIX-9110', attempt: 1, scheme: 'PIX', sentAt: '10:25:22', status: 'SETTLEMENT_REQUESTED', detail: 'Desembolso EGV enviado via Pix — aguardando confirmação' },
          ],
          events: [
            { ts: '10:25:00', name: 'OBLIGATION_REGISTERED', detail: 'Desembolso EGV (garantia de veículo) registrado' },
            { ts: '10:25:22', name: 'SETTLE_OBLIGATION', detail: 'Enviada para liquidação via Pix' },
          ],
        },
        {
          obligationId: 'OBL-01JCVX1D9C01CD16',
          planId: 'PLN-CDB-POS',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'CDB-POS', operatorId: 'BV-INVEST' },
          direction: 'CASHIN',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 25000.0, currency: 'BRL' },
          debtor: { partyId: 'INVEST-PF-994', accountId: 'ACC-CC-BV-994' },
          creditor: { partyId: 'BV-INVEST', accountId: 'ACC-CAPT-CDB-POS' },
          references: { businessReference: 'CDB-POS-2026-994', correlationId: 'CORR-994' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T18:00:00-03:00',
          createdAt: '2027-01-14T11:20:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'ORD-COR-9115', attempt: 1, scheme: 'CORE_BANKING', sentAt: '11:20:04', status: 'PAYMENT_RECEIVED', detail: 'Aplicação CDB Pós liquidada via Conta Interna' },
          ],
          events: [
            { ts: '11:20:00', name: 'OBLIGATION_REGISTERED', detail: 'Aplicação CDB Pós recebida' },
            { ts: '11:20:04', name: 'PAYMENT_RECEIVED', detail: 'Transferência interna confirmada' },
            { ts: '11:20:05', name: 'OBLIGATION_SETTLED', detail: 'Aplicação CDB Pós liquidada' },
          ],
        },
        {
          obligationId: 'OBL-01JCVX3E5P01EP17',
          planId: 'PLN-EP-VAREJO',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'EMPRESTIMO-PESSOAL', operatorId: 'BV-CREDITO' },
          direction: 'CASHOUT',
          settlementPattern: 'DIRECT_CASHOUT',
          amount: { value: 12500.0, currency: 'BRL' },
          debtor: { partyId: 'BV-CREDITO', accountId: 'ACC-DESEMB-EP' },
          creditor: { partyId: 'CUSTOMER-EP-844', accountId: 'ACC-PIX-260-844' },
          references: { businessReference: 'EP-VAREJO-2026-844', correlationId: 'CORR-844' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:30:00-03:00',
          createdAt: '2027-01-14T11:45:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'ORD-PIX-9120', attempt: 1, scheme: 'PIX', sentAt: '11:45:08', status: 'PAYMENT_DELIVERED', detail: 'Empréstimo Pessoal desembolsado via Pix' },
          ],
          events: [
            { ts: '11:45:00', name: 'OBLIGATION_REGISTERED', detail: 'Desembolso de Empréstimo Pessoal registrado' },
            { ts: '11:45:08', name: 'PAYMENT_DELIVERED', detail: 'Pagamento entregue via Pix' },
            { ts: '11:45:09', name: 'OBLIGATION_SETTLED', detail: 'Empréstimo Pessoal liquidado' },
          ],
        },
        {
          obligationId: 'OBL-01JCVX6F2C01CE18',
          planId: 'PLN-CHEQUE-ESP',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'CHEQUE-ESPECIAL', operatorId: 'BV-VAREJO' },
          direction: 'CASHIN',
          settlementPattern: 'IDENTIFIED_RECEIPTS',
          amount: { value: 2150.0, currency: 'BRL' },
          debtor: { partyId: 'CUSTOMER-CE-112', accountId: 'ACC-CC-BV-112' },
          creditor: { partyId: 'BV-VAREJO', accountId: 'ACC-ROTATIVO-PF' },
          references: { businessReference: 'CHEQUE-ESP-2026-112', correlationId: 'CORR-112' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T20:00:00-03:00',
          createdAt: '2027-01-14T12:10:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'REC-COR-9124', attempt: 1, scheme: 'CORE_BANKING', sentAt: '12:10:02', status: 'PAYMENT_RECEIVED', detail: 'Cobertura de Cheque Especial liquidada em Conta Interna' },
          ],
          events: [
            { ts: '12:10:00', name: 'OBLIGATION_REGISTERED', detail: 'Recebimento de cobertura Cheque Especial registrado' },
            { ts: '12:10:02', name: 'OBLIGATION_SETTLED', detail: 'Cobertura liquidada em Conta Interna' },
          ],
        },
        {
          obligationId: 'OBL-01JCVX9G8C01CS19',
          planId: 'PLN-CONSORCIO',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'CONSORCIO', operatorId: 'BV-VAREJO' },
          direction: 'CASHOUT',
          settlementPattern: 'DIRECT_CASHOUT',
          amount: { value: 85000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-VAREJO', accountId: 'ACC-CONSORCIO-01' },
          creditor: { partyId: 'VENDEDOR-BEM-077', accountId: 'ACC-STR-001-077' },
          references: { businessReference: 'CONSORCIO-CARTA-2026-077', correlationId: 'CORR-077' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:00:00-03:00',
          createdAt: '2027-01-14T10:50:00-03:00',
          phase: 'Matching',
          flowStage: 'READBACK_PLANO',
          status: 'AWAITING_PLAN_READBACK',
          readback: {
            state: 'PENDING',
            type: 'PLAN_CONFIRMATION',
            requestedEvent: 'OBLIGATION_CONFIRMATION_REQUESTED',
            requestedAt: '2027-01-14T10:50:15-03:00',
            message: 'Aguardando confirmação do produto Consórcio para liberação da carta contemplada ao vendedor.',
          },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [],
          events: [
            { ts: '10:50:00', name: 'OBLIGATION_REGISTERED', detail: 'Liberação de carta contemplada de Consórcio registrada' },
            { ts: '10:50:15', name: 'OBLIGATION_CONFIRMATION_REQUESTED', detail: 'Readback do plano enviado para Consórcio — aguardando resposta' },
          ],
        },
        // --- Obrigações dos demais produtos de Atacado (macro-visao.html) ---
        {
          obligationId: 'OBL-01JCVY1H4C01CL20',
          planId: 'PLN-CAPTACAO-LOCAL',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'CAPTACAO-LOCAL', operatorId: 'BV-MERCADOS' },
          direction: 'CASHIN',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 3200000.0, currency: 'BRL' },
          debtor: { partyId: 'FUNDO-INSTITUCIONAL-XP', accountId: 'ACC-STR-102-771' },
          creditor: { partyId: 'BV-MERCADOS', accountId: 'ACC-CAPTACAO-LOCAL' },
          references: { businessReference: 'CDB-LOCAL-2026-771', correlationId: 'CORR-771' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T16:45:00-03:00',
          createdAt: '2027-01-14T09:55:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'REC-STR-9130', attempt: 1, scheme: 'STR', sentAt: '09:55:42', status: 'PAYMENT_RECEIVED', detail: 'Captação CDB / Letra Financeira recebida via TED / STR' },
          ],
          events: [
            { ts: '09:55:00', name: 'OBLIGATION_REGISTERED', detail: 'Recebimento de Captação Local (CDB) registrado' },
            { ts: '09:55:42', name: 'PAYMENT_RECEIVED', detail: 'Entrada confirmada via TED / STR' },
            { ts: '09:55:43', name: 'OBLIGATION_SETTLED', detail: 'Captação Local liquidada' },
          ],
        },
        {
          obligationId: 'OBL-01JCVY3J9T01TV21',
          planId: 'PLN-TVM',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'TVM', operatorId: 'BV-MERCADOS' },
          direction: 'CASHOUT',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 5600000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-MERCADOS', accountId: 'ACC-TVM-EMISSOES' },
          creditor: { partyId: 'EMISSORA-INFRA-SA', accountId: 'ACC-STR-341-209' },
          references: { businessReference: 'DEB-INFRA-2026-209', correlationId: 'CORR-209' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T16:30:00-03:00',
          createdAt: '2027-01-14T10:15:00-03:00',
          phase: 'Clearing',
          flowStage: 'JANELA_AGENDAMENTO',
          status: 'SCHEDULED_WINDOW',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [],
          events: [
            { ts: '10:15:00', name: 'OBLIGATION_REGISTERED', detail: 'Liquidação de Debêntures (TVM) registrada' },
            { ts: '10:15:20', name: 'SETTLEMENT_SCHEDULED', detail: 'Agendada na janela de liquidação B3 / STR' },
          ],
        },
        {
          obligationId: 'OBL-01JCVY6K2D01DV22',
          planId: 'PLN-DERIVATIVOS',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'DERIVATIVOS', operatorId: 'BV-MERCADOS' },
          direction: 'CASHOUT',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 780000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-MERCADOS', accountId: 'ACC-DERIVATIVOS-01' },
          creditor: { partyId: 'EXPORTADORA-SOL-SA', accountId: 'ACC-STR-237-615' },
          references: { businessReference: 'NDF-USD-2026-615', correlationId: 'CORR-615' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T16:45:00-03:00',
          createdAt: '2027-01-14T11:35:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'ORD-STR-9140', attempt: 1, scheme: 'STR', sentAt: '11:36:00', status: 'PAYMENT_DELIVERED', detail: 'Liquidação pela diferença de NDF liquidada via TED / STR' },
          ],
          events: [
            { ts: '11:35:00', name: 'OBLIGATION_REGISTERED', detail: 'Ajuste de NDF / Derivativos registrado' },
            { ts: '11:36:00', name: 'SETTLE_OBLIGATION', detail: 'Enviada para liquidação via TED / STR' },
            { ts: '11:36:45', name: 'OBLIGATION_SETTLED', detail: 'Ajuste de Derivativos liquidado' },
          ],
        },
        {
          obligationId: 'OBL-01JCVY8L6A01AG23',
          planId: 'PLN-AGRO',
          planVersion: 2,
          segment: 'Atacado',
          owner: { productId: 'PRODUTOS-AGRO', operatorId: 'BV-ATACADO' },
          direction: 'CASHOUT',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 3900000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-ATACADO', accountId: 'ACC-AGRO-CIB' },
          creditor: { partyId: 'COOP-CERRADO-AGRO', accountId: 'ACC-STR-001-301' },
          references: { businessReference: 'CCB-AGRO-2026-301', correlationId: 'CORR-301' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:00:00-03:00',
          createdAt: '2027-01-14T10:30:00-03:00',
          phase: 'Clearing',
          flowStage: 'CONFERENCIA_ALCADA',
          status: 'AWAITING_APPROVAL_READBACK',
          readback: {
            state: 'PENDING',
            type: 'APPROVAL',
            requestedEvent: 'APPROVAL_REQUESTED',
            requestedAt: '2027-01-14T10:31:00-03:00',
            message: 'Aguardando aprovação de alçada do produto Produtos Agro para desembolso CCB Agro.',
          },
          delay: { isDelayed: true, severity: 'warning', reason: 'Readback de alçada Agro pendente há 28 min', minutesLate: 28, affectedScheme: null },
          orders: [],
          events: [
            { ts: '10:30:00', name: 'OBLIGATION_REGISTERED', detail: 'Desembolso CCB Agro registrado' },
            { ts: '10:31:00', name: 'APPROVAL_REQUESTED', detail: 'Alçada solicitada para Produtos Agro — aguardando resposta' },
          ],
        },
        {
          obligationId: 'OBL-01JCVZ1M1A02AG24',
          planId: 'PLN-AGRO',
          planVersion: 2,
          segment: 'Atacado',
          owner: { productId: 'PRODUTOS-AGRO', operatorId: 'BV-ATACADO' },
          direction: 'CASHIN',
          settlementPattern: 'IDENTIFIED_RECEIPTS',
          amount: { value: 1450000.0, currency: 'BRL' },
          debtor: { partyId: 'FAZENDA-HORIZONTE', accountId: 'ACC-EXT-001-118' },
          creditor: { partyId: 'BV-ATACADO', accountId: 'ACC-RESERVA-BOLSÃO' },
          references: { businessReference: 'CPRF-SOJA-2026-118', correlationId: 'CORR-118' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:00:00-03:00',
          createdAt: '2027-01-14T09:05:00-03:00',
          phase: 'Matching',
          flowStage: 'RECEPCAO_VALIDACAO',
          status: 'REGISTERED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [],
          events: [
            { ts: '09:05:00', name: 'OBLIGATION_REGISTERED', detail: 'Recebimento de liquidação CPR-F registrado aguardando entrada em Conta Reserva' },
          ],
        },
        {
          obligationId: 'OBL-01JCVZ3N5B01BN25',
          planId: 'PLN-BNDES',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'REPASSES-BNDES', operatorId: 'BV-ATACADO' },
          direction: 'CASHOUT',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 2750000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-ATACADO', accountId: 'ACC-REPASSE-BNDES' },
          creditor: { partyId: 'INDUSTRIA-MAQ-SUL', accountId: 'ACC-STR-033-044' },
          references: { businessReference: 'BNDES-FINAME-2026-044', correlationId: 'CORR-044' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T16:30:00-03:00',
          createdAt: '2027-01-14T11:10:00-03:00',
          phase: 'Settlement',
          flowStage: 'EXECUCAO_PAYMENTS',
          status: 'SETTLEMENT_REQUESTED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'ORD-STR-9155', attempt: 1, scheme: 'STR', sentAt: '11:12:00', status: 'SETTLEMENT_REQUESTED', detail: 'Repasse Finame / BNDES enviado via TED / STR' },
          ],
          events: [
            { ts: '11:10:00', name: 'OBLIGATION_REGISTERED', detail: 'Repasse BNDES Finame registrado' },
            { ts: '11:11:20', name: 'APPROVAL_GRANTED', detail: 'Alçada BNDES aprovada' },
            { ts: '11:12:00', name: 'SETTLE_OBLIGATION', detail: 'Enviada para liquidação via TED / STR' },
          ],
        },
        {
          obligationId: 'OBL-01JCVZ5P8N01NB26',
          planId: 'PLN-NOTA-BV',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'NOTA-COMERCIAL', operatorId: 'BV-ATACADO' },
          direction: 'CASHOUT',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 4100000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-ATACADO', accountId: 'ACC-NOTA-BV' },
          creditor: { partyId: 'GRUPO-LOGISTICA-BR', accountId: 'ACC-STR-341-512' },
          references: { businessReference: 'NOTABV-2026-512', correlationId: 'CORR-512' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:00:00-03:00',
          createdAt: '2027-01-14T10:00:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'ORD-STR-9160', attempt: 1, scheme: 'STR', sentAt: '10:02:10', status: 'PAYMENT_DELIVERED', detail: 'Desembolso Nota BV liquidado via TED / STR' },
          ],
          events: [
            { ts: '10:00:00', name: 'OBLIGATION_REGISTERED', detail: 'Nota Comercial Privada (Nota BV) registrada' },
            { ts: '10:02:10', name: 'SETTLE_OBLIGATION', detail: 'Enviada para liquidação via TED / STR' },
            { ts: '10:03:05', name: 'OBLIGATION_SETTLED', detail: 'Nota BV liquidada' },
          ],
        },
        {
          obligationId: 'OBL-01JCVZ7Q2F01FN27',
          planId: 'PLN-FIANCAS',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'FIANCAS', operatorId: 'BV-ATACADO' },
          direction: 'CASHIN',
          settlementPattern: 'IDENTIFIED_RECEIPTS',
          amount: { value: 145000.0, currency: 'BRL' },
          debtor: { partyId: 'CONSTRUTORA-OMEGA', accountId: 'ACC-CC-BV-190' },
          creditor: { partyId: 'BV-ATACADO', accountId: 'ACC-COMISS-FIANCA' },
          references: { businessReference: 'FIANCA-2026-190', correlationId: 'CORR-190' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:00:00-03:00',
          createdAt: '2027-01-14T09:40:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'REC-COR-9165', attempt: 1, scheme: 'CORE_BANKING', sentAt: '09:40:25', status: 'PAYMENT_RECEIVED', detail: 'Comissão de Fiança Financeira recebida em Conta Interna' },
          ],
          events: [
            { ts: '09:40:00', name: 'OBLIGATION_REGISTERED', detail: 'Recebimento de comissão de Fiança registrado' },
            { ts: '09:40:25', name: 'OBLIGATION_SETTLED', detail: 'Comissão de Fiança liquidada' },
          ],
        },
        {
          obligationId: 'OBL-01JCVZ9R4M01ME28',
          planId: 'PLN-TRADE-FINANCE',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'MOEDA-ESTRANGEIRA', operatorId: 'BV-FX' },
          direction: 'CASHOUT',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 3150000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-FX', accountId: 'ACC-TRADE-FINANCE' },
          creditor: { partyId: 'METALURGICA-EXPORT-SA', accountId: 'ACC-STR-237-402' },
          references: { businessReference: 'ACC-TRADE-2026-402', correlationId: 'CORR-402' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T16:00:00-03:00',
          createdAt: '2027-01-14T11:50:00-03:00',
          phase: 'Clearing',
          flowStage: 'JANELA_AGENDAMENTO',
          status: 'SCHEDULED_WINDOW',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [],
          events: [
            { ts: '11:50:00', name: 'OBLIGATION_REGISTERED', detail: 'Adiantamento de Contrato de Câmbio (ACC / Trade Finance) registrado' },
            { ts: '11:50:30', name: 'SETTLEMENT_SCHEDULED', detail: 'Aguardando janela de liquidação FX (cutoff 16:00)' },
          ],
        },
        {
          obligationId: 'OBL-01JCW02S7F01FX29',
          planId: 'PLN-CAMBIO-FX',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'CAMBIO', operatorId: 'BV-FX' },
          direction: 'CASHIN',
          settlementPattern: 'IDENTIFIED_RECEIPTS',
          amount: { value: 1920000.0, currency: 'BRL' },
          debtor: { partyId: 'PARCEIRO-FX-GLOBAL', accountId: 'ACC-STR-104-885' },
          creditor: { partyId: 'BV-FX', accountId: 'ACC-CAMBIO-BRL' },
          references: { businessReference: 'FX-EXPORT-2026-885', correlationId: 'CORR-885' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T16:30:00-03:00',
          createdAt: '2027-01-14T10:22:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'REC-STR-9172', attempt: 1, scheme: 'STR', sentAt: '10:23:05', status: 'PAYMENT_RECEIVED', detail: 'Liquidação perna BRL de Câmbio Exportação via TED / STR' },
          ],
          events: [
            { ts: '10:22:00', name: 'OBLIGATION_REGISTERED', detail: 'Recebimento Câmbio Exportação (perna BRL) registrado' },
            { ts: '10:23:05', name: 'OBLIGATION_SETTLED', detail: 'Perna BRL de Câmbio liquidada' },
          ],
        },
        {
          obligationId: 'OBL-01JCW05T1R01RC30',
          planId: 'PLN-RECEBIVEIS',
          planVersion: 2,
          segment: 'Atacado',
          owner: { productId: 'RECEBIVEIS', operatorId: 'BV-RECEBIVEIS' },
          direction: 'CASHOUT',
          settlementPattern: 'DIRECT_CASHOUT',
          amount: { value: 620000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-RECEBIVEIS', accountId: 'ACC-ANTECIPA-MAIS' },
          creditor: { partyId: 'FORNECEDOR-TEC-LTDA', accountId: 'ACC-BOLEPIX-341-620' },
          references: { businessReference: 'RISCO-SACADO-2026-411', correlationId: 'CORR-411' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:00:00-03:00',
          createdAt: '2027-01-14T12:05:00-03:00',
          phase: 'Fails',
          flowStage: 'FAILOVER_RETRY',
          status: 'RETRYING_FALLBACK',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: true, severity: 'warning', reason: 'Falha no Bolepix para fornecedor (Risco Sacado) — Fallback acionado para TED / STR (Tentativa 2/3)', minutesLate: 14, affectedScheme: 'BOLEPIX' },
          orders: [
            { orderId: 'ORD-BOLEPIX-9180', attempt: 1, scheme: 'BOLEPIX', sentAt: '12:05:18', status: 'PAYMENT_FAILED', detail: 'Bolepix do fornecedor acima do limite instantâneo' },
            { orderId: 'ORD-STR-9181', attempt: 2, scheme: 'STR', sentAt: '12:06:00', status: 'SETTLEMENT_REQUESTED', detail: 'Troca automática para TED / STR conforme plano PLN-RECEBIVEIS' },
          ],
          events: [
            { ts: '12:05:00', name: 'OBLIGATION_REGISTERED', detail: 'Desembolso Risco Sacado / Antecipa Mais registrado' },
            { ts: '12:05:18', name: 'SETTLE_OBLIGATION', detail: 'Enviada para liquidação via Bolepix' },
            { ts: '12:05:35', name: 'PAYMENT_FAILED', detail: 'Falha no arranjo Bolepix — fallback acionado' },
            { ts: '12:06:00', name: 'SETTLE_OBLIGATION', detail: 'Reenviada via TED / STR (fallback)' },
          ],
        },
        {
          obligationId: 'OBL-01JCW08U3R02RC31',
          planId: 'PLN-RECEBIVEIS',
          planVersion: 2,
          segment: 'Atacado',
          owner: { productId: 'RECEBIVEIS', operatorId: 'BV-RECEBIVEIS' },
          direction: 'CASHIN',
          settlementPattern: 'IDENTIFIED_RECEIPTS',
          amount: { value: 485000.0, currency: 'BRL' },
          debtor: { partyId: 'SACADO-REDE-VAREJO', accountId: 'ACC-STR-237-621' },
          creditor: { partyId: 'BV-RECEBIVEIS', accountId: 'ACC-RECEB-DUPLIC' },
          references: { businessReference: 'ANTECIPA-DUP-2026-620', correlationId: 'CORR-620' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:00:00-03:00',
          createdAt: '2027-01-14T09:20:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'REC-STR-9184', attempt: 1, scheme: 'STR', sentAt: '09:22:10', status: 'PAYMENT_RECEIVED', detail: 'Liquidação de Duplicata Escritural identificada via TED / STR' },
          ],
          events: [
            { ts: '09:20:00', name: 'OBLIGATION_REGISTERED', detail: 'Recebimento de Duplicata Escritural registrado' },
            { ts: '09:22:10', name: 'OBLIGATION_SETTLED', detail: 'Recebimento de Duplicata liquidado' },
          ],
        },
        {
          obligationId: 'OBL-01JCW11V6P01RT32',
          planId: 'PLN-ROTATIVO-PJ',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'ROTATIVO-PJ', operatorId: 'BV-ATACADO' },
          direction: 'CASHOUT',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 450000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-ATACADO', accountId: 'ACC-CONTA-GARANT' },
          creditor: { partyId: 'DISTRIBUIDORA-NORTE-PJ', accountId: 'ACC-CC-PJ-095' },
          references: { businessReference: 'CONTA-GARANT-2026-095', correlationId: 'CORR-095' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:30:00-03:00',
          createdAt: '2027-01-14T11:08:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'ORD-COR-9190', attempt: 1, scheme: 'CORE_BANKING', sentAt: '11:08:04', status: 'PAYMENT_DELIVERED', detail: 'Liberação de Conta Garantida liquidada em Conta Interna' },
          ],
          events: [
            { ts: '11:08:00', name: 'OBLIGATION_REGISTERED', detail: 'Desembolso de Conta Garantida (Rotativo PJ) registrado' },
            { ts: '11:08:04', name: 'OBLIGATION_SETTLED', detail: 'Liberação de Rotativo PJ liquidada em Conta Interna' },
          ],
        },
        {
          obligationId: 'OBL-01JCVX1501VE01',
          planId: 'PLN-VEICULOS-PORT',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'VEICULOS', operatorId: 'BV-CREDITO' },
          direction: 'CASHOUT',
          settlementPattern: 'DIRECT_CASHOUT',
          amount: { value: 58400.0, currency: 'BRL' },
          debtor: { partyId: 'BV-CREDITO', accountId: 'ACC-ORIG-VEIC-01' },
          creditor: { partyId: 'CONCESS-AUTO-PRIME', accountId: 'ACC-EXT-341-910' },
          references: { businessReference: 'FIN-VEIC-1501-01', correlationId: 'CORR-4121' },
          dueDate: '2027-01-15',
          expireAt: '2027-01-15T17:30:00-03:00',
          createdAt: '2027-01-15T14:15:00-03:00',
          phase: 'Clearing',
          flowStage: 'JANELA_AGENDAMENTO',
          status: 'SCHEDULED_WINDOW',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: true, severity: 'warning', reason: 'Contrato portado (Financiamento Rodas) — retido na janela de 15/01/2027 para cancelamento', minutesLate: 25, affectedScheme: 'PIX' },
          portabilityFlag: true,
          orders: [],
          events: [
            { ts: '14:15:00', name: 'OBLIGATION_REGISTERED', detail: 'Desembolso Rodas / Veículos registrado para 15/01/2027' },
            { ts: '14:16:10', name: 'SETTLEMENT_SCHEDULED', detail: 'Agendada na janela de liquidação' },
          ],
        },
        {
          obligationId: 'OBL-01JCVX1501CG02',
          planId: 'PLN-ATACADO-GIRO',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'CAPITAL-GIRO', operatorId: 'BV-ATACADO' },
          direction: 'CASHOUT',
          settlementPattern: 'SINGLE_TRANSFER',
          amount: { value: 1120000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-ATACADO', accountId: 'ACC-ORIG-CIB-01' },
          creditor: { partyId: 'INDUSTRIA-PAULISTA-SA', accountId: 'ACC-EXT-033-841' },
          references: { businessReference: 'CIB-GIRO-1501-02', correlationId: 'CORR-4122' },
          dueDate: '2027-01-15',
          expireAt: '2027-01-15T17:00:00-03:00',
          createdAt: '2027-01-15T11:20:00-03:00',
          phase: 'Clearing',
          flowStage: 'CONFERENCIA_ALCADA',
          status: 'AWAITING_APPROVAL_READBACK',
          readback: { state: 'PENDING', type: 'APPROVAL', requestedEvent: 'APPROVAL_REQUESTED', requestedAt: '2027-01-15T11:25:00-03:00', message: 'Aguardando aprovação de alçada de Capital de Giro (15/01/2027).' },
          delay: { isDelayed: true, severity: 'warning', reason: 'Readback de alçada pendente desde 15/01/2027', minutesLate: 60, affectedScheme: null },
          orders: [],
          events: [
            { ts: '11:20:00', name: 'OBLIGATION_REGISTERED', detail: 'Desembolso Capital de Giro registrado para 15/01/2027' },
            { ts: '11:25:00', name: 'APPROVAL_REQUESTED', detail: 'Alçada solicitada ao responsável Capital de Giro' },
          ],
        },
        {
          obligationId: 'OBL-01JCVX1501CS03',
          planId: 'PLN-CONSIGNADO',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'CONSIGNADO', operatorId: 'BV-CREDITO' },
          direction: 'CASHOUT',
          settlementPattern: 'DIRECT_CASHOUT',
          amount: { value: 19800.0, currency: 'BRL' },
          debtor: { partyId: 'BV-CREDITO', accountId: 'ACC-ORIG-CONSIG-01' },
          creditor: { partyId: 'CLIENTE-CLT-1501', accountId: 'ACC-EXT-237-449' },
          references: { businessReference: 'CONSIG-1501-03', correlationId: 'CORR-4123' },
          dueDate: '2027-01-15',
          expireAt: '2027-01-15T17:00:00-03:00',
          createdAt: '2027-01-15T10:10:00-03:00',
          phase: 'Matching',
          flowStage: 'READBACK_PLANO',
          status: 'AWAITING_PLAN_READBACK',
          readback: { state: 'PENDING', type: 'PLAN_CONFIRMATION', requestedEvent: 'OBLIGATION_CONFIRMATION_REQUESTED', requestedAt: '2027-01-15T10:12:00-03:00', message: 'Aguardando confirmação do plano Consignado CLT (15/01/2027).' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [],
          events: [
            { ts: '10:10:00', name: 'OBLIGATION_REGISTERED', detail: 'Desembolso Consignado CLT registrado para 15/01/2027' },
            { ts: '10:12:00', name: 'OBLIGATION_CONFIRMATION_REQUESTED', detail: 'Confirmação de plano solicitada ao produto' },
          ],
        },
        {
          obligationId: 'OBL-01JCVX1501SL04',
          planId: 'PLN-SOLAR',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'SOLAR', operatorId: 'BV-VAREJO' },
          direction: 'CASHIN',
          settlementPattern: 'IDENTIFIED_RECEIPTS',
          amount: { value: 34500.0, currency: 'BRL' },
          debtor: { partyId: 'INTEGRADOR-SOL-SUL', accountId: 'ACC-EXT-001-512' },
          creditor: { partyId: 'BV-VAREJO', accountId: 'ACC-RECEB-SOLAR-01' },
          references: { businessReference: 'SOLAR-REC-1501-04', correlationId: 'CORR-4124' },
          dueDate: '2027-01-15',
          expireAt: '2027-01-15T17:30:00-03:00',
          createdAt: '2027-01-15T09:40:00-03:00',
          phase: 'Matching',
          flowStage: 'RECEPCAO_VALIDACAO',
          status: 'REGISTERED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [],
          events: [
            { ts: '09:40:00', name: 'OBLIGATION_REGISTERED', detail: 'Recebimento Solar registrado para 15/01/2027' },
          ],
        },
        {
          obligationId: 'OBL-01JCW20P1V01PT38',
          planId: 'PLN-VEICULOS-PORT',
          planVersion: 1,
          segment: 'Varejo',
          owner: { productId: 'VEICULOS', operatorId: 'BV-VAREJO' },
          direction: 'CASHIN',
          settlementPattern: 'IDENTIFIED_RECEIPTS',
          amount: { value: 82400.0, currency: 'BRL' },
          debtor: { partyId: 'IF-PORTADORA-033', accountId: 'ACC-STR-033-801' },
          creditor: { partyId: 'BV-VAREJO', accountId: 'ACC-RECEB-VEIC-PORT' },
          references: { businessReference: 'PORT-VEIC-2027-38', correlationId: 'CORR-4138' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:00:00-03:00',
          createdAt: '2027-01-14T10:05:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'REC-STR-9238', attempt: 1, scheme: 'STR', sentAt: '10:06:12', status: 'PAYMENT_RECEIVED', detail: 'Quitação de portabilidade Rodas recebida via TED / STR' },
          ],
          events: [
            { ts: '10:05:00', name: 'OBLIGATION_REGISTERED', detail: 'Recebimento de quitação por portabilidade registrado' },
            { ts: '10:06:12', name: 'OBLIGATION_SETTLED', detail: 'Quitação de portabilidade Rodas liquidada via TED / STR' },
          ],
        },
        {
          obligationId: 'OBL-01JCW21G2C01BP39',
          planId: 'PLN-ATACADO-GIRO-BPX',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'CAPITAL-GIRO', operatorId: 'BV-ATACADO' },
          direction: 'CASHIN',
          settlementPattern: 'IDENTIFIED_RECEIPTS',
          amount: { value: 780000.0, currency: 'BRL' },
          debtor: { partyId: 'CORP-METAL-SUL-SA', accountId: 'ACC-BPX-341-780' },
          creditor: { partyId: 'BV-ATACADO', accountId: 'ACC-RECEB-GIRO-BPX' },
          references: { businessReference: 'CIB-BPX-2027-39', correlationId: 'CORR-4139' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:30:00-03:00',
          createdAt: '2027-01-14T10:42:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'REC-BPX-9239', attempt: 1, scheme: 'BOLEPIX', sentAt: '10:42:18', status: 'PAYMENT_RECEIVED', detail: 'Parcela Capital de Giro identificada e liquidada via Bolepix' },
          ],
          events: [
            { ts: '10:42:00', name: 'OBLIGATION_REGISTERED', detail: 'Recebimento Capital de Giro (Bolepix) registrado' },
            { ts: '10:42:18', name: 'OBLIGATION_SETTLED', detail: 'Recebimento liquidado automaticamente via Bolepix' },
          ],
        },
        {
          obligationId: 'OBL-01JCW22G3C02BP40',
          planId: 'PLN-ATACADO-GIRO-BPX',
          planVersion: 1,
          segment: 'Atacado',
          owner: { productId: 'CAPITAL-GIRO', operatorId: 'BV-ATACADO' },
          direction: 'CASHOUT',
          settlementPattern: 'DIRECT_CASHOUT',
          amount: { value: 1150000.0, currency: 'BRL' },
          debtor: { partyId: 'BV-ATACADO', accountId: 'ACC-TESOURARIA-CIB' },
          creditor: { partyId: 'DISTRIBUIDORA-VANGUARDA', accountId: 'ACC-BPX-237-940' },
          references: { businessReference: 'CIB-BPX-2027-40', correlationId: 'CORR-4140' },
          dueDate: '2027-01-14',
          expireAt: '2027-01-14T17:30:00-03:00',
          createdAt: '2027-01-14T11:18:00-03:00',
          phase: 'Settlement',
          flowStage: 'DESFECHO',
          status: 'SETTLED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [
            { orderId: 'ORD-BPX-9240', attempt: 1, scheme: 'BOLEPIX', sentAt: '11:18:14', status: 'PAYMENT_DELIVERED', detail: 'Desembolso Capital de Giro liquidado via Bolepix' },
          ],
          events: [
            { ts: '11:18:00', name: 'OBLIGATION_REGISTERED', detail: 'Desembolso Capital de Giro (Bolepix) registrado' },
            { ts: '11:18:14', name: 'OBLIGATION_SETTLED', detail: 'Desembolso liquidado via Bolepix' },
          ],
        },
        {
          obligationId: 'OBL-01JCW23R1C01D141',
          planId: 'PLN-RECEBIVEIS',
          planVersion: 2,
          segment: 'Atacado',
          owner: { productId: 'RECEBIVEIS', operatorId: 'BV-RECEBIVEIS' },
          direction: 'CASHIN',
          settlementPattern: 'IDENTIFIED_RECEIPTS',
          amount: { value: 865500.0, currency: 'BRL' },
          debtor: { partyId: 'SACADO-ATACADO-NACIONAL', accountId: 'ACC-BPX-033-865' },
          creditor: { partyId: 'BV-RECEBIVEIS', accountId: 'ACC-RECEB-DUPLIC' },
          references: { businessReference: 'DUP-RECEB-1501-41', correlationId: 'CORR-4141' },
          dueDate: '2027-01-15',
          expireAt: '2027-01-15T17:00:00-03:00',
          createdAt: '2027-01-14T15:10:00-03:00',
          phase: 'Matching',
          flowStage: 'RECEPCAO_VALIDACAO',
          status: 'REGISTERED',
          readback: { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' },
          delay: { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null },
          orders: [],
          events: [
            { ts: '15:10:00', name: 'OBLIGATION_REGISTERED', detail: 'Recebimento de duplicatas registrado para 15/01/2027' },
          ],
        },
      ];

      // Entradas em Conta Reserva (Bolsão) aguardando identificação (PAYMENT_RECEIVED sem PAYMENT_MATCHED)
      const reserveEntries = [
        {
          entryId: 'RES-2026-001',
          receivedAt: '2027-01-14T11:42:00-03:00',
          scheme: 'STR',
          amount: 1250000.0,
          originParty: 'CORP-BETA-LOG',
          originAccount: 'ACC-EXT-001-889',
          status: 'UNIDENTIFIED',
          matchedObligationId: null,
          segment: 'Atacado',
        },
        {
          entryId: 'RES-2026-002',
          receivedAt: '2027-01-14T12:08:00-03:00',
          scheme: 'PIX',
          amount: 4250.0,
          originParty: 'CUSTOMER-554',
          originAccount: 'ACC-EXT-260-118',
          status: 'UNIDENTIFIED',
          matchedObligationId: null,
          segment: 'Varejo',
        },
        {
          entryId: 'RES-2026-003',
          receivedAt: '2027-01-14T11:30:12-03:00',
          scheme: 'STR',
          amount: 18750.0,
          originParty: 'CUSTOMER-712',
          originAccount: 'ACC-EXT-341-662',
          status: 'UNIDENTIFIED',
          matchedObligationId: null,
          segment: 'Varejo',
        },
        {
          entryId: 'RES-2026-004',
          receivedAt: '2027-01-14T11:58:00-03:00',
          scheme: 'STR',
          amount: 1450000.0,
          originParty: 'FAZENDA-HORIZONTE',
          originAccount: 'ACC-EXT-001-118',
          status: 'UNIDENTIFIED',
          matchedObligationId: null,
          segment: 'Atacado',
        },
      ];

      const eventBus = [
        { id: 'EVT-110', ts: '16:51:04', name: 'SETTLEMENT_SCHEDULED', obligationId: 'OBL-01JCVS4T2W88CT05', owner: 'TESOURARIA', detail: 'Após horário de corte 16:45 — agendada para próxima janela útil' },
        { id: 'EVT-109', ts: '12:21:11', name: 'SETTLEMENT_REQUESTED', obligationId: 'OBL-01JCVR9M5Q45ST04', owner: 'CAPITAL-GIRO', detail: 'Aguardando confirmação TED / STR' },
        { id: 'EVT-108', ts: '12:06:00', name: 'SETTLE_OBLIGATION', obligationId: 'OBL-01JCW05T1R01RC30', owner: 'RECEBIVEIS', detail: 'Risco Sacado: fallback Bolepix → TED / STR' },
        { id: 'EVT-107', ts: '11:36:45', name: 'OBLIGATION_SETTLED', obligationId: 'OBL-01JCVY6K2D01DV22', owner: 'DERIVATIVOS', detail: 'Ajuste NDF liquidado via TED / STR' },
        { id: 'EVT-106', ts: '11:16:35', name: 'SETTLE_OBLIGATION', obligationId: 'OBL-01JCVR1X8P12FL03', owner: 'VEICULOS', detail: 'Troca automática de arranjo: Pix → TED / STR' },
        { id: 'EVT-105', ts: '11:12:00', name: 'SETTLE_OBLIGATION', obligationId: 'OBL-01JCVZ3N5B01BN25', owner: 'REPASSES-BNDES', detail: 'Repasse Finame / BNDES enviado via TED / STR' },
        { id: 'EVT-104', ts: '10:50:15', name: 'OBLIGATION_CONFIRMATION_REQUESTED', obligationId: 'OBL-01JCVX9G8C01CS19', owner: 'CONSORCIO', detail: 'Readback do plano enviado para Consórcio — aguardando resposta' },
        { id: 'EVT-103', ts: '10:31:00', name: 'APPROVAL_REQUESTED', obligationId: 'OBL-01JCVY8L6A01AG23', owner: 'PRODUTOS-AGRO', detail: 'Readback de alçada enviado para Produtos Agro (CCB Agro)' },
        { id: 'EVT-102', ts: '10:06:02', name: 'APPROVAL_REQUESTED', obligationId: 'OBL-01JCVQ2K9M44AT01', owner: 'CAPITAL-GIRO', detail: 'Readback de alçada enviado — aguardando resposta do produto' },
        { id: 'EVT-101', ts: '09:12:14', name: 'OBLIGATION_CONFIRMATION_REQUESTED', obligationId: 'OBL-01JCVP8YQ6J83S2F', owner: 'CONSIGNADO', detail: 'Readback do plano enviado — aguardando resposta do produto' },
        { id: 'EVT-100', ts: '08:55:20', name: 'OBLIGATION_NOT_SETTLED', obligationId: 'OBL-01JCVQ7B2N90RD02', owner: 'COMISSAO-REBATE', detail: 'Readback bloqueado pelo produto — disparo impedido' },
      ];

      const sandboxProfiles = [
        // Varejo — múltiplos produtos com N obrigações cada
        { id: 'sbx-veic-1', segment: 'Varejo', productId: 'VEICULOS', planId: 'PLN-VEICULOS', direction: 'CASHOUT', settlementPattern: 'DIRECT_CASHOUT', scheme: 'PIX', amount: 58900.0, dueDate: '2027-01-14', time: '14:20', businessReference: 'FIN-VEIC-88312', counterparty: 'CONCESS-VALE-AUTO', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Liquidada' },
        { id: 'sbx-veic-2', segment: 'Varejo', productId: 'VEICULOS', planId: 'PLN-VEICULOS', direction: 'CASHIN', settlementPattern: 'IDENTIFIED_RECEIPTS', scheme: 'PIX', amount: 1890.0, dueDate: '2027-01-14', time: '14:22', businessReference: 'PARC-VEIC-88390', counterparty: 'CLIENTE-PF-402', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-veic-3', segment: 'Varejo', productId: 'VEICULOS', planId: 'PLN-VEICULOS', direction: 'CASHOUT', settlementPattern: 'DIRECT_CASHOUT', scheme: 'PIX', amount: 74500.0, dueDate: '2027-01-14', time: '14:24', businessReference: 'FIN-VEIC-88405', counterparty: 'CONCESS-PRIME-MOTORS', simReadbackPlan: true, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-veic-4', segment: 'Varejo', productId: 'VEICULOS', planId: 'PLN-VEICULOS', direction: 'CASHOUT', settlementPattern: 'DIRECT_CASHOUT', scheme: 'PIX', amount: 42300.0, dueDate: '2027-01-14', time: '14:27', businessReference: 'FIN-VEIC-88419', counterparty: 'LOJA-AUTO-SUL', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: true, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-veic-5', segment: 'Varejo', productId: 'VEICULOS', planId: 'PLN-VEICULOS', direction: 'CASHIN', settlementPattern: 'IDENTIFIED_RECEIPTS', scheme: 'PIX', amount: 2450.0, dueDate: '2027-01-15', time: '09:15', businessReference: 'PARC-VEIC-88442', counterparty: 'CLIENTE-PF-719', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-veic-6', segment: 'Varejo', productId: 'VEICULOS', planId: 'PLN-VEICULOS', direction: 'CASHOUT', settlementPattern: 'SINGLE_TRANSFER', scheme: 'STR', amount: 118000.0, dueDate: '2027-01-15', time: '17:15', businessReference: 'FIN-VEIC-88488', counterparty: 'CONCESS-NACIONAL-VEIC', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: true, lastOutcome: 'Pronto' },
        { id: 'sbx-veic-7', segment: 'Varejo', productId: 'VEICULOS', planId: 'PLN-VEICULOS', direction: 'CASHOUT', settlementPattern: 'DIRECT_CASHOUT', scheme: 'PIX', amount: 63200.0, dueDate: '2027-01-15', time: '10:30', businessReference: 'FIN-VEIC-88510', counterparty: 'AUTO-CENTER-PAULISTA', simReadbackPlan: false, simReadbackApproval: true, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-veic-8', segment: 'Varejo', productId: 'VEICULOS', planId: 'PLN-VEICULOS-PORT', direction: 'CASHIN', settlementPattern: 'IDENTIFIED_RECEIPTS', scheme: 'STR', amount: 82400.0, dueDate: '2027-01-15', time: '11:05', businessReference: 'QUIT-VEIC-88534', counterparty: 'IF-PORTADORA-033', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-solar-1', segment: 'Varejo', productId: 'SOLAR', planId: 'PLN-SOLAR', direction: 'CASHOUT', settlementPattern: 'DIRECT_CASHOUT', scheme: 'PIX', amount: 41200.0, dueDate: '2027-01-14', time: '14:25', businessReference: 'SOLAR-INT-2027-610', counterparty: 'INTEGRADOR-LUZ-SOLAR', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: true, simAfterCutoff: false, lastOutcome: 'Falha / Fallback' },
        { id: 'sbx-solar-2', segment: 'Varejo', productId: 'SOLAR', planId: 'PLN-SOLAR', direction: 'CASHIN', settlementPattern: 'IDENTIFIED_RECEIPTS', scheme: 'PIX', amount: 1480.0, dueDate: '2027-01-14', time: '14:26', businessReference: 'SOLAR-PARC-2027-615', counterparty: 'CLIENTE-SOL-318', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-consig-1', segment: 'Varejo', productId: 'CONSIGNADO', planId: 'PLN-CONSIGNADO', direction: 'CASHIN', settlementPattern: 'IDENTIFIED_RECEIPTS', scheme: 'PIX', amount: 195000.0, dueDate: '2027-01-14', time: '14:30', businessReference: 'LOTE-CONSIG-2027-19', counterparty: 'CONVENIO-CLT-04', simReadbackPlan: true, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Aguardando Produto' },
        { id: 'sbx-consig-2', segment: 'Varejo', productId: 'CONSIGNADO', planId: 'PLN-CONSIGNADO', direction: 'CASHOUT', settlementPattern: 'DIRECT_CASHOUT', scheme: 'PIX', amount: 9600.0, dueDate: '2027-01-14', time: '14:31', businessReference: 'CONSIG-CLT-9941', counterparty: 'CLIENTE-CLT-884', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-egv-1', segment: 'Varejo', productId: 'EGV', planId: 'PLN-EGV', direction: 'CASHOUT', settlementPattern: 'SINGLE_TRANSFER', scheme: 'PIX', amount: 46000.0, dueDate: '2027-01-14', time: '14:33', businessReference: 'EGV-2027-418', counterparty: 'CLIENTE-EGV-502', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-cdb-1', segment: 'Varejo', productId: 'CDB-POS', planId: 'PLN-CDB-POS', direction: 'CASHIN', settlementPattern: 'SINGLE_TRANSFER', scheme: 'CORE_BANKING', amount: 35000.0, dueDate: '2027-01-14', time: '14:34', businessReference: 'CDB-POS-2027-1012', counterparty: 'INVEST-PF-1012', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        // Atacado — múltiplos produtos com N obrigações cada
        { id: 'sbx-giro-1', segment: 'Atacado', productId: 'CAPITAL-GIRO', planId: 'PLN-ATACADO-GIRO', direction: 'CASHOUT', settlementPattern: 'SINGLE_TRANSFER', scheme: 'STR', amount: 3400000.0, dueDate: '2027-01-14', time: '14:35', businessReference: 'CIB-GIRO-2027-502', counterparty: 'INDUSTRIA-NORTE-SA', simReadbackPlan: false, simReadbackApproval: true, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Aguardando Produto' },
        { id: 'sbx-giro-2', segment: 'Atacado', productId: 'CAPITAL-GIRO', planId: 'PLN-ATACADO-GIRO', direction: 'CASHIN', settlementPattern: 'IDENTIFIED_RECEIPTS', scheme: 'STR', amount: 890000.0, dueDate: '2027-01-14', time: '14:36', businessReference: 'CIB-PARC-2027-509', counterparty: 'CORP-BETA-LOG', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-giro-3', segment: 'Atacado', productId: 'CAPITAL-GIRO', planId: 'PLN-ATACADO-GIRO', direction: 'CASHOUT', settlementPattern: 'SINGLE_TRANSFER', scheme: 'STR', amount: 1750000.0, dueDate: '2027-01-15', time: '10:15', businessReference: 'CIB-GIRO-2027-514', counterparty: 'METALURGICA-ATLAS-SA', simReadbackPlan: true, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-giro-4', segment: 'Atacado', productId: 'CAPITAL-GIRO', planId: 'PLN-ATACADO-GIRO-BPX', direction: 'CASHIN', settlementPattern: 'IDENTIFIED_RECEIPTS', scheme: 'BOLEPIX', amount: 640000.0, dueDate: '2027-01-15', time: '11:40', businessReference: 'CIB-PARC-2027-522', counterparty: 'DISTRIBUIDORA-DELTA-LTDA', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-giro-5', segment: 'Atacado', productId: 'CAPITAL-GIRO', planId: 'PLN-ATACADO-GIRO', direction: 'CASHOUT', settlementPattern: 'SINGLE_TRANSFER', scheme: 'STR', amount: 2280000.0, dueDate: '2027-01-15', time: '17:25', businessReference: 'CIB-GIRO-2027-531', counterparty: 'GRUPO-HORIZONTE-IND', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: true, lastOutcome: 'Pronto' },
        { id: 'sbx-giro-6', segment: 'Atacado', productId: 'CAPITAL-GIRO', planId: 'PLN-ATACADO-GIRO', direction: 'CASHOUT', settlementPattern: 'SINGLE_TRANSFER', scheme: 'STR', amount: 980000.0, dueDate: '2027-01-15', time: '15:10', businessReference: 'CIB-GIRO-2027-540', counterparty: 'ALIMENTOS-SERRANA-SA', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: true, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-agro-1', segment: 'Atacado', productId: 'PRODUTOS-AGRO', planId: 'PLN-AGRO', direction: 'CASHOUT', settlementPattern: 'SINGLE_TRANSFER', scheme: 'STR', amount: 2100000.0, dueDate: '2027-01-14', time: '17:20', businessReference: 'CCB-AGRO-2027-340', counterparty: 'COOP-CAMPO-ALTO', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: true, lastOutcome: 'Agendada' },
        { id: 'sbx-agro-2', segment: 'Atacado', productId: 'PRODUTOS-AGRO', planId: 'PLN-AGRO', direction: 'CASHIN', settlementPattern: 'IDENTIFIED_RECEIPTS', scheme: 'STR', amount: 1120000.0, dueDate: '2027-01-14', time: '14:38', businessReference: 'CPRF-SOJA-2027-205', counterparty: 'FAZENDA-HORIZONTE', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-receb-1', segment: 'Atacado', productId: 'RECEBIVEIS', planId: 'PLN-RECEBIVEIS', direction: 'CASHIN', settlementPattern: 'IDENTIFIED_RECEIPTS', scheme: 'STR', amount: 540000.0, dueDate: '2027-01-14', time: '14:40', businessReference: 'ANTECIPA-DUP-2027-710', counterparty: 'SACADO-ATACADAO-BR', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Liquidada' },
        { id: 'sbx-receb-2', segment: 'Atacado', productId: 'RECEBIVEIS', planId: 'PLN-RECEBIVEIS', direction: 'CASHOUT', settlementPattern: 'DIRECT_CASHOUT', scheme: 'BOLEPIX', amount: 420000.0, dueDate: '2027-01-14', time: '14:42', businessReference: 'RISCO-SACADO-2027-490', counterparty: 'FORNECEDOR-TEC-LTDA', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: true, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-bndes-1', segment: 'Atacado', productId: 'REPASSES-BNDES', planId: 'PLN-BNDES', direction: 'CASHOUT', settlementPattern: 'SINGLE_TRANSFER', scheme: 'STR', amount: 2450000.0, dueDate: '2027-01-14', time: '14:45', businessReference: 'BNDES-FINAME-2027-088', counterparty: 'INDUSTRIA-MAQ-SUL', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: true, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Bloqueada' },
        { id: 'sbx-cambio-1', segment: 'Atacado', productId: 'CAMBIO', planId: 'PLN-CAMBIO-FX', direction: 'CASHIN', settlementPattern: 'IDENTIFIED_RECEIPTS', scheme: 'STR', amount: 1650000.0, dueDate: '2027-01-14', time: '14:48', businessReference: 'FX-EXPORT-2027-910', counterparty: 'PARCEIRO-FX-GLOBAL', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
      ];

      const sandboxLogs = [
        { id: 'SBX-LOG-03', time: '14:25:12', productId: 'VEICULOS', planId: 'PLN-VEICULOS', direction: 'CASHOUT', phase: 'Fails', status: 'RETRYING_FALLBACK', obligationId: 'OBL-01JCVR1X8P12FL03', detail: 'Falha no Pix — fallback automático para TED / STR acionado pelo plano PLN-VEICULOS' },
        { id: 'SBX-LOG-02', time: '14:18:04', productId: 'CAPITAL-GIRO', planId: 'PLN-ATACADO-GIRO', direction: 'CASHOUT', phase: 'Clearing', status: 'AWAITING_APPROVAL_READBACK', obligationId: 'OBL-01JCVQ2K9M44AT01', detail: 'Readback de alçada enviado ao produto Capital de Giro' },
        { id: 'SBX-LOG-01', time: '14:10:45', productId: 'VEICULOS', planId: 'PLN-VEICULOS', direction: 'CASHOUT', phase: 'Settlement', status: 'SETTLED', obligationId: 'OBL-01JCVT1P9L66OK07', detail: 'Desembolso validado no plano e liquidado em tempo real via Pix' },
      ];

      // Escalonamento institucional (bilhões) + geração determinística de alto volume (~420 obrigações)
      applyInstitutionalScaleAndExpand(plans, obligations, reserveEntries, eventBus, sandboxProfiles);

      return {
        activeRoute: 'dashboard',
        segmentFilter: 'Todos',
        directionFilter: 'ALL',
        searchQuery: '',
        // Fluxo por Etapa & Readback
        selectedOwner: 'ALL',
        selectedFlowStage: 'READBACK_PLANO',
        readbackFilter: 'ALL',
        // Esteira de Liquidação
        esteiraViewMode: 'table',
        esteiraPreset: 'all',
        esteiraOwnerFilters: ['VEICULOS'],
        esteiraSchemeFilter: 'ALL',
        visibleColumns: ['planId', 'references', 'scheme'],
        showColumnPicker: false,
        // Visão Executiva (Gráficos)
        dashboardChartMetric: 'count',
        // Planos
        selectedPlanJsonId: null,
        // Sandbox
        sandboxExpandedProduct: null,
        // Dados
        plans,
        obligations,
        reserveEntries,
        eventBus,
        sandboxProfiles,
        sandboxLogs,
      };
    }


    function applyInstitutionalScaleAndExpand(plans, obligations, reserveEntries, eventBus, sandboxProfiles) {
      // 1. Limites diários institucionais por plano (coerentes com volumes diários na casa dos bilhões)
      const PLAN_DAILY_LIMITS = {
        'PLN-TESOURARIA': 3500000000.0,
        'PLN-CAPTACAO-LOCAL': 2400000000.0,
        'PLN-TVM': 2200000000.0,
        'PLN-DERIVATIVOS': 1800000000.0,
        'PLN-ATACADO-GIRO': 1600000000.0,
        'PLN-ATACADO-GIRO-BPX': 950000000.0,
        'PLN-CAMBIO-FX': 1500000000.0,
        'PLN-TRADE-FINANCE': 1400000000.0,
        'PLN-AGRO': 1300000000.0,
        'PLN-NOTA-BV': 1250000000.0,
        'PLN-BNDES': 1100000000.0,
        'PLN-RECEBIVEIS': 980000000.0,
        'PLN-ROTATIVO-PJ': 750000000.0,
        'PLN-FIANCAS': 450000000.0,
        'PLN-VENDAS-COMISSAO': 180000000.0,
        'PLN-CONSIGNADO': 620000000.0,
        'PLN-CONSIGNADO-REP': 580000000.0,
        'PLN-VEICULOS': 680000000.0,
        'PLN-VEICULOS-PORT': 420000000.0,
        'PLN-COBRANCA': 650000000.0,
        'PLN-CDB-POS': 540000000.0,
        'PLN-SOLAR': 320000000.0,
        'PLN-EGV': 380000000.0,
        'PLN-EP-VAREJO': 260000000.0,
        'PLN-CHEQUE-ESP': 210000000.0,
        'PLN-CONSORCIO': 240000000.0,
      };
      plans.forEach(p => {
        const lid = PLAN_DAILY_LIMITS[p.identification.planId];
        if (lid) p.policies.limits.dailyAmount = lid;
      });

      // 2. Escalonar as 41 obrigações âncora e as 4 entradas âncora de Conta Reserva preservando 1:1 exato
      // Atacado: ~12x (ex.: R$ 4,85M -> R$ 58,2M; R$ 9,2M -> R$ 110,4M)
      // Varejo: ~100x para lotes de carteira/convênio/cobrança (ex.: R$ 18.750 -> R$ 1.875.000; R$ 4.250 -> R$ 425.000)
      const anchorScale = (seg, baseVal) => {
        if (seg === 'Atacado') return Math.round(baseVal * 12);
        return Math.round(baseVal * 100);
      };

      obligations.forEach(o => {
        o.amount.value = anchorScale(o.segment, o.amount.value);
      });
      reserveEntries.forEach(r => {
        r.amount = anchorScale(r.segment, r.amount);
      });
      sandboxProfiles.forEach(sp => {
        sp.amount = anchorScale(sp.segment, sp.amount);
      });

      // 3. Catálogo determinístico por plano para expandir para ~420 obrigações institucionais
      // Cada entrada define: quantidade extra, faixa de ticket (R$), contrapartes realistas e prefixo de contrato
      const PLAN_PROFILES = {
        'PLN-TESOURARIA':       { count: 22, minV: 42000000, maxV: 118000000, prefix: 'TES-LIQ-2027', parties: ['BANCO-CENTRAL-STR', 'B3-CAMARA-LIQ', 'FUNDO-SOBERANO-INST', 'MESA-TESOURARIA-BR', 'CLEARING-INTERBANC'] },
        'PLN-CAPTACAO-LOCAL':   { count: 18, minV: 28000000, maxV: 84000000,  prefix: 'CAP-CDI-2027', parties: ['ASSET-ALFA-GESTAO', 'PREV-INSTITUCIONAL', 'FUNDO-RF-PRIME', 'TESOURARIA-CORPORATE', 'GESTORA-SUL-CAP'] },
        'PLN-TVM':              { count: 16, minV: 24000000, maxV: 76000000,  prefix: 'TVM-DEB-2027', parties: ['CETIP-B3-REGISTRO', 'ENERGIA-SUDESTE-SA', 'INFRA-RODOVIAS-SA', 'SANEAMENTO-BR-SA', 'HOLDING-INDUSTRIAL'] },
        'PLN-DERIVATIVOS':      { count: 16, minV: 18000000, maxV: 58000000,  prefix: 'NDF-USD-2027', parties: ['EXPORTADORA-ATLANTICO', 'TRADING-AGRO-GLOBAL', 'SIDERURGICA-MINAS-SA', 'PETROQUIMICA-SUL-SA', 'CONGLOMERADO-CIB-BR'] },
        'PLN-ATACADO-GIRO':     { count: 20, minV: 14000000, maxV: 48000000,  prefix: 'CIB-GIRO-2027', parties: ['CORP-ALFA-IND', 'INDUSTRIA-PAULISTA-SA', 'GRUPO-HORIZONTE-IND', 'METALURGICA-ATLAS-SA', 'ALIMENTOS-SERRANA-SA'] },
        'PLN-ATACADO-GIRO-BPX': { count: 14, minV: 8500000,  maxV: 28000000,  prefix: 'CIB-BPX-2027', parties: ['CORP-METAL-SUL-SA', 'DISTRIBUIDORA-VANGUARDA', 'LOGISTICA-NACIONAL-SA', 'REDE-ATACADISTA-BR', 'SUPRIMENTOS-CIB-LTDA'] },
        'PLN-CAMBIO-FX':        { count: 16, minV: 16000000, maxV: 52000000,  prefix: 'FX-SPOT-2027', parties: ['PARCEIRO-FX-GLOBAL', 'IMPORTADORA-PACIFICO', 'EXPORT-COMMODITIES-SA', 'CORP-AUTO-GLOBAL', 'TRADING-EURO-BR'] },
        'PLN-TRADE-FINANCE':    { count: 14, minV: 15000000, maxV: 46000000,  prefix: 'ACC-ACE-2027', parties: ['AGROEXPORT-CERRADO', 'CELULOSE-BRASIL-SA', 'MINERACAO-VALE-NORTE', 'QUIMICA-GLOBAL-IND', 'NAVEGACAO-SANTOS-SA'] },
        'PLN-AGRO':             { count: 16, minV: 12000000, maxV: 42000000,  prefix: 'CCB-AGRO-2027', parties: ['COOP-CAMPO-ALTO', 'FAZENDA-HORIZONTE', 'USINA-CENTRO-OESTE', 'AGROPECUARIA-VERDE-SA', 'GRAOS-MATO-GROSSO'] },
        'PLN-NOTA-BV':          { count: 14, minV: 14000000, maxV: 44000000,  prefix: 'NOTA-BV-2027', parties: ['CONSTRUTORA-PLANALTO', 'VAREJISTA-NACIONAL-SA', 'TELECOM-SUDESTE-SA', 'SAUDE-INTEGRADA-SA', 'ENERGIA-LIMPA-HOLD'] },
        'PLN-BNDES':            { count: 14, minV: 11000000, maxV: 36000000,  prefix: 'BNDES-FIN-2027', parties: ['INDUSTRIA-MAQ-SUL', 'FROTAS-BRASIL-SA', 'INFRA-PORTUARIA-SA', 'USINA-SOLAR-NE', 'METAL-PESADA-SP'] },
        'PLN-RECEBIVEIS':       { count: 18, minV: 6500000,  maxV: 24000000,  prefix: 'DUP-ESC-2027', parties: ['SACADO-ATACADAO-BR', 'FORNECEDOR-TEC-LTDA', 'REDE-SUPER-NACIONAL', 'IND-EMBALAGENS-SA', 'DISTRIB-FARMA-BR'] },
        'PLN-ROTATIVO-PJ':      { count: 14, minV: 4800000,  maxV: 18000000,  prefix: 'ROT-PJ-2027',  parties: ['DISTRIBUIDORA-NORTE-PJ', 'TRANSP-CARGA-EXPRESS', 'COMERCIO-PECAS-SA', 'SERVICOS-ENG-LTDA', 'ATELIE-IND-TEXTIL'] },
        'PLN-FIANCAS':          { count: 10, minV: 3200000,  maxV: 12500000,  prefix: 'FIANCA-2027',  parties: ['ENGENHARIA-OBRAS-SA', 'CONCESSIONARIA-BR101', 'CONSORTIUM-INFRA-RJ', 'EMPREENDIMENTOS-SUL', 'ENERGIA-TRANS-SA'] },
        'PLN-VENDAS-COMISSAO':  { count: 10, minV: 1200000,  maxV: 5600000,   prefix: 'REBATE-2027',  parties: ['PARCEIRO-DELTA', 'REDE-CORRESPOND-SP', 'ASSESSORIA-FIN-SUL', 'BROKER-VEICULOS-MG', 'PARCEIRO-SOLAR-NE'] },
        // Varejo (lotes de carteira, convênios, concessionárias, cobrança em massa)
        'PLN-VEICULOS':         { count: 24, minV: 2800000,  maxV: 9400000,   prefix: 'LOTE-VEIC-2027', parties: ['CONCESS-VALE-AUTO', 'CONCESS-PRIME-MOTORS', 'LOJA-AUTO-SUL', 'AUTO-CENTER-PAULISTA', 'REDE-SEMINOVOS-BR'] },
        'PLN-VEICULOS-PORT':    { count: 14, minV: 2200000,  maxV: 7200000,   prefix: 'PORT-VEIC-2027', parties: ['IF-PORTADORA-033', 'IF-PORTADORA-341', 'IF-PORTADORA-237', 'CONCESS-NACIONAL-VEIC', 'REDE-AUTO-PREMIUM'] },
        'PLN-CONSIGNADO':       { count: 22, minV: 2400000,  maxV: 8800000,   prefix: 'LOTE-CNSG-2027', parties: ['CONVENIO-CLT-SP', 'CONVENIO-INSS-LOTE', 'CONVENIO-GOV-MG', 'CORRESPOND-CRED-BR', 'FOLHA-ESTADUAL-RJ'] },
        'PLN-CONSIGNADO-REP':   { count: 14, minV: 3500000,  maxV: 11500000,  prefix: 'REP-CONSIG-2027', parties: ['DATAPREV-REPASSE', 'CONVENIO-SIAPE-BR', 'PREFEITURA-CAP-SP', 'CONVENIO-CLT-04', 'CONVENIO-ESTADUAL-PR'] },
        'PLN-COBRANCA':         { count: 20, minV: 2600000,  maxV: 9200000,   prefix: 'LOTE-COBR-2027', parties: ['ARRECADACAO-PIX-01', 'ARRECADACAO-STR-02', 'LIQ-BOLETOS-CIP', 'CARTEIRA-VAR-COBR', 'CENTRAL-BAIXAS-BV'] },
        'PLN-CDB-POS':          { count: 16, minV: 3200000,  maxV: 10800000,  prefix: 'LOTE-CDB-2027', parties: ['DIST-INVEST-VAR', 'PLATAFORMA-RF-01', 'CARTEIRA-PRIV-PF', 'RESGATE-CDB-DIARIO', 'APLIC-CDB-LOTE'] },
        'PLN-SOLAR':            { count: 12, minV: 1600000,  maxV: 5800000,   prefix: 'LOTE-SOL-2027', parties: ['INTEGRADOR-LUZ-SOLAR', 'INTEGRADOR-SOL-SUL', 'DISTRIB-FOTOVOLT-NE', 'ENERGIA-SOLAR-MG', 'PARCEIRO-SOLAR-SP'] },
        'PLN-EGV':              { count: 12, minV: 1900000,  maxV: 6400000,   prefix: 'LOTE-EGV-2027', parties: ['CARTEIRA-EGV-SP', 'CARTEIRA-EGV-SUL', 'REDE-GARANTIA-AUTO', 'CRED-GARANTIA-RJ', 'ORIGINACAO-EGV-BR'] },
        'PLN-EP-VAREJO':        { count: 10, minV: 1400000,  maxV: 4900000,   prefix: 'LOTE-EP-2027',  parties: ['ORIGINACAO-APP-BV', 'CARTEIRA-EP-DIGITAL', 'LOTE-DESEMB-PF', 'REDE-VAREJO-DIGITAL', 'PARC-CRED-PESSOAL'] },
        'PLN-CHEQUE-ESP':       { count: 8,  minV: 1100000,  maxV: 3800000,   prefix: 'LOTE-CHQ-2027', parties: ['CONTA-DIGITAL-BV', 'CARTEIRA-ROT-PF', 'LIQ-CHQ-ESPECIAL', 'ENCARGOS-CONTA-PF'] },
        'PLN-CONSORCIO':        { count: 10, minV: 1500000,  maxV: 5200000,   prefix: 'LOTE-CONS-2027', parties: ['GRUPO-CONS-AUTO-42', 'GRUPO-CONS-IMOV-18', 'ADM-CONSORCIO-BV', 'CONTEMPLADOS-JAN27', 'ASSEMBLEIA-CONS-09'] },
      };

      // Gerador pseudo-aleatório determinístico (LCG) para estabilidade absoluta entre telas e reloads
      let seed = 20270114;
      function nextRand() {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
      }

      function roundMoney(v) {
        return Math.round(v / 10000) * 10000;
      }

      const planMap = Object.fromEntries(plans.map(p => [p.identification.planId, p]));
      const generatedEvents = [];
      let seq = 100;

      // Controle de exceções globais realistas (sem inflar demais a fila de readback/atrasos)
      let extraPendingRb = 0;
      const MAX_EXTRA_RB = 18;
      let extraFails = 0;
      const MAX_EXTRA_FAILS = 14;
      let extraBlocked = 0;
      const MAX_EXTRA_BLOCKED = 4;
      let extraCancelled = 0;
      const MAX_EXTRA_CANCELLED = 8;
      let extraPortedVeic = 0;
      const MAX_EXTRA_PORTED_VEIC = 3;

      plans.forEach((plan, pIdx) => {
        const planId = plan.identification.planId;
        const prof = PLAN_PROFILES[planId];
        if (!prof) return;
        const productId = plan.identification.owner.productId;
        const operatorId = plan.identification.owner.operatorId;
        const seg = plan.segment;
        const dirs = plan.eligibility.directions;
        const schemes = plan.routing.allowedScheme;
        const cutoffTime = plan.policies.cutoff.time || '17:00';

        // Saldo já usado hoje pelas obrigações âncora deste plano
        let usedToday = obligations
          .filter(o => o.planId === planId && o.dueDate <= '2027-01-14' && o.status !== 'CANCELLED')
          .reduce((a, o) => a + o.amount.value, 0);
        const dailyCap = plan.policies.limits.dailyAmount * 0.92;

        for (let i = 0; i < prof.count; i++) {
          seq += 1;
          const r1 = nextRand();
          const r2 = nextRand();
          const r3 = nextRand();

          // Direção estritamente aderente ao plano (equilíbrio ~55% CASHOUT / 45% CASHIN quando bidirecional)
          const direction = dirs.length === 1
            ? dirs[0]
            : ((i + pIdx) % 9 < 5 ? 'CASHOUT' : 'CASHIN');

          // Data: ~82% hoje (2027-01-14), ~18% amanhã (2027-01-15)
          const isTomorrow = (i % 6 === 5);
          const dueDate = isTomorrow ? '2027-01-15' : '2027-01-14';

          // Valor respeitando limite diário do plano para obrigações de hoje
          let val = roundMoney(prof.minV + r1 * (prof.maxV - prof.minV));
          if (!isTomorrow) {
            const remaining = dailyCap - usedToday;
            if (remaining < prof.minV * 0.35) {
              // Se chegou perto do limite do dia, agenda para amanhã (D+1) mantendo coerência com o plano
              val = roundMoney(prof.minV + r1 * (prof.maxV - prof.minV));
            } else {
              val = Math.min(val, roundMoney(remaining * 0.65));
              if (val < 100000) val = 100000;
            }
          }
          const finalDueDate = (!isTomorrow && (usedToday + val > dailyCap)) ? '2027-01-15' : dueDate;
          if (finalDueDate === '2027-01-14') usedToday += val;

          const primaryScheme = schemes[i % schemes.length];
          const fallbackScheme = schemes.find(sc => sc !== primaryScheme) || primaryScheme;
          const counterparty = prof.parties[(i + pIdx) % prof.parties.length];
          const hour = 8 + (seq % 8);
          const min = (seq * 7) % 60;
          const sec = (seq * 13) % 60;
          const tsShort = `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
          const oblCode = `OBL-27${String(pIdx + 1).padStart(2, '0')}${String(seq).padStart(4, '0')}${direction === 'CASHIN' ? 'IN' : 'OU'}`;
          const bizRef = `${prof.prefix}-${String(1000 + seq)}`;
          const pattern = direction === 'CASHIN'
            ? 'IDENTIFIED_RECEIPTS'
            : (plan.eligibility.settlementPatterns.includes('DIRECT_CASHOUT') ? 'DIRECT_CASHOUT' : 'SINGLE_TRANSFER');

          // Determina status, fase, readback, atraso, ordens e eventos de forma realista
          let phase = 'Settlement';
          let flowStage = 'DESFECHO';
          let status = 'SETTLED';
          let readback = { state: 'NONE', type: null, requestedEvent: null, requestedAt: null, message: '' };
          let delay = { isDelayed: false, severity: 'none', reason: '', minutesLate: 0, affectedScheme: null };
          let orders = [];
          let events = [];
          let portabilityFlag = false;

          if (finalDueDate === '2027-01-15') {
            // Obrigações agendadas para amanhã (D+1)
            if (productId === 'VEICULOS' && direction === 'CASHOUT' && extraPortedVeic < MAX_EXTRA_PORTED_VEIC) {
              extraPortedVeic += 1;
              portabilityFlag = true;
              phase = 'Clearing';
              flowStage = 'JANELA_AGENDAMENTO';
              status = 'SCHEDULED_WINDOW';
              delay = { isDelayed: true, severity: 'warning', reason: 'Contrato portado (Financiamento Rodas) — retido na janela de 15/01/2027 para cancelamento', minutesLate: 18 + extraPortedVeic * 6, affectedScheme: primaryScheme };
              events = [
                { ts: tsShort, name: 'OBLIGATION_REGISTERED', detail: `Lote ${labelProduct(productId)} registrado para 15/01/2027` },
                { ts: tsShort, name: 'SETTLEMENT_SCHEDULED', detail: 'Retida na janela de 15/01/2027 por aviso de portabilidade' },
              ];
            } else if (direction === 'CASHOUT' && extraPendingRb < MAX_EXTRA_RB && (productId === 'CAPITAL-GIRO' || r2 < 0.14)) {
              extraPendingRb += 1;
              const isAppr = seg === 'Atacado';
              phase = isAppr ? 'Clearing' : 'Matching';
              flowStage = isAppr ? 'CONFERENCIA_ALCADA' : 'READBACK_PLANO';
              status = isAppr ? 'AWAITING_APPROVAL_READBACK' : 'AWAITING_PLAN_READBACK';
              readback = {
                state: 'PENDING',
                type: isAppr ? 'APPROVAL' : 'PLAN_CONFIRMATION',
                requestedEvent: isAppr ? 'APPROVAL_REQUESTED' : 'OBLIGATION_CONFIRMATION_REQUESTED',
                requestedAt: `2027-01-14T${tsShort}-03:00`,
                message: isAppr
                  ? `Aguardando aprovação de alçada pelo responsável ${labelProduct(productId)} para janela de 15/01/2027.`
                  : `Aguardando confirmação do plano ${planId} pelo responsável ${labelProduct(productId)}.`,
              };
              events = [
                { ts: tsShort, name: 'OBLIGATION_REGISTERED', detail: `Obrigação registrada para 15/01/2027 (${planId})` },
                { ts: tsShort, name: readback.requestedEvent, detail: `Readback enviado para ${labelProduct(productId)}` },
              ];
            } else if (direction === 'CASHIN') {
              phase = 'Matching';
              flowStage = 'RECEPCAO_VALIDACAO';
              status = 'REGISTERED';
              events = [{ ts: tsShort, name: 'OBLIGATION_REGISTERED', detail: `Recebimento agendado para 15/01/2027 (${planId})` }];
            } else {
              phase = 'Clearing';
              flowStage = 'JANELA_AGENDAMENTO';
              status = 'SCHEDULED_WINDOW';
              events = [
                { ts: tsShort, name: 'OBLIGATION_REGISTERED', detail: `Desembolso agendado para 15/01/2027 (${planId})` },
                { ts: tsShort, name: 'SETTLEMENT_SCHEDULED', detail: 'Agendada na janela de liquidação de 15/01/2027' },
              ];
            }
          } else {
            // Obrigações de hoje (2027-01-14)
            const settledThreshold = direction === 'CASHIN' ? 0.77 : 0.67;
            if (r2 < settledThreshold) {
              // Liquidada
              phase = 'Settlement';
              flowStage = 'DESFECHO';
              status = 'SETTLED';
              orders = [{
                orderId: `${direction === 'CASHIN' ? 'REC' : 'ORD'}-${primaryScheme.slice(0, 3)}-${7000 + seq}`,
                attempt: 1,
                scheme: primaryScheme,
                sentAt: tsShort,
                status: direction === 'CASHIN' ? 'PAYMENT_RECEIVED' : 'PAYMENT_DELIVERED',
                detail: `${labelDirection(direction)} liquidado via ${labelScheme(primaryScheme)}`,
              }];
              events = [
                { ts: tsShort, name: 'OBLIGATION_REGISTERED', detail: `${labelDirection(direction)} registrado no plano ${planId}` },
                { ts: tsShort, name: 'OBLIGATION_SETTLED', detail: `Liquidação confirmada via ${labelScheme(primaryScheme)}` },
              ];
            } else if (r2 < 0.72 && extraCancelled < MAX_EXTRA_CANCELLED && direction === 'CASHOUT') {
              extraCancelled += 1;
              phase = 'Fails';
              flowStage = 'DESFECHO';
              status = 'CANCELLED';
              events = [
                { ts: tsShort, name: 'OBLIGATION_REGISTERED', detail: `Desembolso registrado no plano ${planId}` },
                { ts: tsShort, name: 'OBLIGATION_CANCELLED', detail: 'Cancelada antes do envio ao arranjo por solicitação do produto' },
              ];
            } else if (r2 < 0.79 && extraPendingRb < MAX_EXTRA_RB && (direction === 'CASHOUT' || r3 < 0.35)) {
              extraPendingRb += 1;
              const isAppr = seg === 'Atacado' || val >= 8000000;
              phase = isAppr ? 'Clearing' : 'Matching';
              flowStage = isAppr ? 'CONFERENCIA_ALCADA' : 'READBACK_PLANO';
              status = isAppr ? 'AWAITING_APPROVAL_READBACK' : 'AWAITING_PLAN_READBACK';
              readback = {
                state: 'PENDING',
                type: isAppr ? 'APPROVAL' : 'PLAN_CONFIRMATION',
                requestedEvent: isAppr ? 'APPROVAL_REQUESTED' : 'OBLIGATION_CONFIRMATION_REQUESTED',
                requestedAt: `2027-01-14T${tsShort}-03:00`,
                message: isAppr
                  ? `Aguardando aprovação de alçada de ${labelProduct(productId)} (operação acima da alçada automática).`
                  : `Aguardando confirmação do responsável ${labelProduct(productId)} sobre o plano ${planId}.`,
              };
              if (extraPendingRb % 3 === 0) {
                delay = { isDelayed: true, severity: 'warning', reason: `Readback aguardando resposta há ${22 + (seq % 35)} min`, minutesLate: 22 + (seq % 35), affectedScheme: null };
              }
              events = [
                { ts: tsShort, name: 'OBLIGATION_REGISTERED', detail: `Obrigação registrada no plano ${planId}` },
                { ts: tsShort, name: readback.requestedEvent, detail: `Readback solicitado ao responsável ${labelProduct(productId)}` },
              ];
            } else if (r2 < 0.85 && extraFails < MAX_EXTRA_FAILS && direction === 'CASHOUT' && schemes.length > 1) {
              extraFails += 1;
              phase = 'Fails';
              flowStage = 'FAILOVER_RETRY';
              status = 'RETRYING_FALLBACK';
              delay = {
                isDelayed: true,
                severity: 'warning',
                reason: `Falha no ${labelScheme(primaryScheme)} — Fallback acionado para ${labelScheme(fallbackScheme)} (Tentativa 2/${plan.policies.retry.maximumAttempts})`,
                minutesLate: 12 + (seq % 28),
                affectedScheme: primaryScheme,
              };
              orders = [
                { orderId: `ORD-${primaryScheme.slice(0, 3)}-${7000 + seq}A`, attempt: 1, scheme: primaryScheme, sentAt: tsShort, status: 'PAYMENT_FAILED', detail: `Indisponibilidade momentânea no arranjo ${labelScheme(primaryScheme)}` },
                { orderId: `ORD-${fallbackScheme.slice(0, 3)}-${7000 + seq}B`, attempt: 2, scheme: fallbackScheme, sentAt: tsShort, status: 'SETTLEMENT_REQUESTED', detail: `Troca automática para ${labelScheme(fallbackScheme)} conforme plano ${planId}` },
              ];
              events = [
                { ts: tsShort, name: 'OBLIGATION_REGISTERED', detail: `Desembolso registrado no plano ${planId}` },
                { ts: tsShort, name: 'PAYMENT_FAILED', detail: `Falha no arranjo ${labelScheme(primaryScheme)}` },
                { ts: tsShort, name: 'SETTLE_OBLIGATION', detail: `Fallback acionado para ${labelScheme(fallbackScheme)}` },
              ];
            } else if (r2 < 0.88 && extraBlocked < MAX_EXTRA_BLOCKED && direction === 'CASHOUT') {
              extraBlocked += 1;
              phase = 'Clearing';
              flowStage = 'CONFERENCIA_ALCADA';
              status = 'BLOCKED_NOT_SETTLED';
              readback = {
                state: 'NOT_SETTLED',
                type: 'APPROVAL',
                requestedEvent: 'APPROVAL_REQUESTED',
                requestedAt: `2027-01-14T${tsShort}-03:00`,
                message: `Disparo bloqueado pelo responsável ${labelProduct(productId)} após divergência cadastral no readback.`,
              };
              delay = { isDelayed: true, severity: 'danger', reason: 'Bloqueada no Readback — disparo impedido', minutesLate: 48 + (seq % 40), affectedScheme: null };
              events = [
                { ts: tsShort, name: 'OBLIGATION_REGISTERED', detail: `Desembolso registrado no plano ${planId}` },
                { ts: tsShort, name: 'OBLIGATION_NOT_SETTLED', detail: 'Readback bloqueado pelo produto responsável' },
              ];
            } else if (direction === 'CASHIN') {
              phase = 'Matching';
              flowStage = 'RECEPCAO_VALIDACAO';
              status = 'REGISTERED';
              events = [
                { ts: tsShort, name: 'OBLIGATION_REGISTERED', detail: `Recebimento previsto registrado no plano ${planId}` },
              ];
            } else if (r3 < 0.45) {
              phase = 'Clearing';
              flowStage = 'JANELA_AGENDAMENTO';
              status = 'SCHEDULED_WINDOW';
              events = [
                { ts: tsShort, name: 'OBLIGATION_REGISTERED', detail: `Desembolso registrado no plano ${planId}` },
                { ts: tsShort, name: 'SETTLEMENT_SCHEDULED', detail: `Aguardando janela operacional antes do corte ${cutoffTime}` },
              ];
            } else {
              phase = 'Settlement';
              flowStage = 'EXECUCAO_PAYMENTS';
              status = 'SETTLEMENT_REQUESTED';
              orders = [{
                orderId: `ORD-${primaryScheme.slice(0, 3)}-${7000 + seq}`,
                attempt: 1,
                scheme: primaryScheme,
                sentAt: tsShort,
                status: 'SETTLEMENT_REQUESTED',
                detail: `Enviada ao arranjo ${labelScheme(primaryScheme)} — aguardando confirmação`,
              }];
              events = [
                { ts: tsShort, name: 'OBLIGATION_REGISTERED', detail: `Desembolso registrado no plano ${planId}` },
                { ts: tsShort, name: 'SETTLEMENT_REQUESTED', detail: `Em execução via ${labelScheme(primaryScheme)}` },
              ];
            }
          }

          const obl = {
            obligationId: oblCode,
            planId,
            planVersion: plan.identification.version || 1,
            segment: seg,
            owner: { productId, operatorId },
            direction,
            settlementPattern: pattern,
            amount: { value: val, currency: 'BRL' },
            debtor: direction === 'CASHOUT'
              ? { partyId: operatorId, accountId: `ACC-ORIG-${productId.slice(0, 6)}` }
              : { partyId: counterparty, accountId: `ACC-EXT-${341 + (seq % 50)}-${seq}` },
            creditor: direction === 'CASHOUT'
              ? { partyId: counterparty, accountId: `ACC-EXT-${237 + (seq % 50)}-${seq}` }
              : { partyId: operatorId, accountId: `ACC-REC-${productId.slice(0, 6)}` },
            references: { businessReference: bizRef, correlationId: `CORR-${7000 + seq}` },
            dueDate: finalDueDate,
            expireAt: `${finalDueDate}T${cutoffTime}:00-03:00`,
            createdAt: `2027-01-14T${tsShort}-03:00`,
            phase,
            flowStage,
            status,
            readback,
            delay,
            orders,
            events,
          };
          if (portabilityFlag) obl.portabilityFlag = true;
          obligations.push(obl);

          // Seleciona eventos representativos para enriquecer o Histórico de Eventos (~60 eventos)
          if (generatedEvents.length < 48 && (i === 0 || i === 5 || status === 'RETRYING_FALLBACK' || status === 'BLOCKED_NOT_SETTLED' || readback.state === 'PENDING')) {
            const lastEv = events[events.length - 1];
            generatedEvents.push({
              id: `EVT-${200 + generatedEvents.length}`,
              ts: lastEv.ts,
              name: lastEv.name,
              obligationId: oblCode,
              owner: productId,
              detail: lastEv.detail,
            });
          }
        }
      });

      // 4. Criar 8 entradas adicionais na Conta Reserva (total 12) com correspondência exata 1:1 a recebimentos em aberto
      const alreadyMatchedIds = new Set(['OBL-01JCVT9C3D11IN09', 'OBL-01JCVT5H4J22IN08', 'OBL-01JCVU8K1P44IN11', 'OBL-01JCVZ1M1A02AG24']);
      const openCashInPool = obligations
        .filter(o => o.direction === 'CASHIN' && o.status === 'REGISTERED' && o.dueDate === '2027-01-14' && !alreadyMatchedIds.has(o.obligationId))
        .sort((a, b) => b.amount.value - a.amount.value);

      const usedProductsForRes = new Set();
      let resSeq = 5;
      for (const cand of openCashInPool) {
        if (reserveEntries.length >= 12) break;
        if (usedProductsForRes.has(cand.owner.productId) && openCashInPool.length > 10) continue;
        usedProductsForRes.add(cand.owner.productId);
        const plan = planMap[cand.planId];
        const scheme = plan ? plan.routing.allowedScheme[0] : (cand.segment === 'Atacado' ? 'STR' : 'PIX');
        reserveEntries.push({
          entryId: `RES-2027-${String(resSeq).padStart(3, '0')}`,
          receivedAt: cand.createdAt,
          scheme,
          amount: cand.amount.value,
          originParty: cand.debtor.partyId,
          originAccount: cand.debtor.accountId,
          status: 'UNIDENTIFIED',
          matchedObligationId: null,
          segment: cand.segment,
        });
        resSeq += 1;
      }

      // 5. Incorporar eventos ao barramento ordenados do mais recente ao mais antigo
      generatedEvents.forEach(ev => eventBus.push(ev));
      eventBus.sort((a, b) => String(b.ts).localeCompare(String(a.ts)));

      // 6. Expandir perfis do Sandbox para refletir alto volume institucional nos principais produtos
      const extraSandbox = [
        { id: 'sbx-tes-1', segment: 'Atacado', productId: 'TESOURARIA', planId: 'PLN-TESOURARIA', direction: 'CASHOUT', settlementPattern: 'SINGLE_TRANSFER', scheme: 'STR', amount: 85000000.0, dueDate: '2027-01-14', time: '14:15', businessReference: 'TES-LIQ-2027-901', counterparty: 'B3-CAMARA-LIQ', simReadbackPlan: false, simReadbackApproval: true, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-tes-2', segment: 'Atacado', productId: 'TESOURARIA', planId: 'PLN-TESOURARIA', direction: 'CASHIN', settlementPattern: 'SINGLE_TRANSFER', scheme: 'STR', amount: 112000000.0, dueDate: '2027-01-14', time: '14:18', businessReference: 'TES-LIQ-2027-902', counterparty: 'BANCO-CENTRAL-STR', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-tes-3', segment: 'Atacado', productId: 'TESOURARIA', planId: 'PLN-TESOURARIA', direction: 'CASHOUT', settlementPattern: 'SINGLE_TRANSFER', scheme: 'STR', amount: 64000000.0, dueDate: '2027-01-15', time: '16:55', businessReference: 'TES-LIQ-2027-903', counterparty: 'CLEARING-INTERBANC', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: true, lastOutcome: 'Pronto' },
        { id: 'sbx-cap-1', segment: 'Atacado', productId: 'CAPTACAO-LOCAL', planId: 'PLN-CAPTACAO-LOCAL', direction: 'CASHIN', settlementPattern: 'SINGLE_TRANSFER', scheme: 'STR', amount: 74500000.0, dueDate: '2027-01-14', time: '14:22', businessReference: 'CAP-CDI-2027-810', counterparty: 'ASSET-ALFA-GESTAO', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-cap-2', segment: 'Atacado', productId: 'CAPTACAO-LOCAL', planId: 'PLN-CAPTACAO-LOCAL', direction: 'CASHOUT', settlementPattern: 'SINGLE_TRANSFER', scheme: 'STR', amount: 52000000.0, dueDate: '2027-01-15', time: '10:30', businessReference: 'CAP-CDI-2027-811', counterparty: 'PREV-INSTITUCIONAL', simReadbackPlan: true, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-tvm-1', segment: 'Atacado', productId: 'TVM', planId: 'PLN-TVM', direction: 'CASHOUT', settlementPattern: 'SINGLE_TRANSFER', scheme: 'STR', amount: 68400000.0, dueDate: '2027-01-14', time: '14:28', businessReference: 'TVM-DEB-2027-410', counterparty: 'CETIP-B3-REGISTRO', simReadbackPlan: false, simReadbackApproval: true, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-deriv-1', segment: 'Atacado', productId: 'DERIVATIVOS', planId: 'PLN-DERIVATIVOS', direction: 'CASHOUT', settlementPattern: 'SINGLE_TRANSFER', scheme: 'STR', amount: 41200000.0, dueDate: '2027-01-14', time: '14:32', businessReference: 'NDF-USD-2027-715', counterparty: 'EXPORTADORA-ATLANTICO', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-deriv-2', segment: 'Atacado', productId: 'DERIVATIVOS', planId: 'PLN-DERIVATIVOS', direction: 'CASHIN', settlementPattern: 'SINGLE_TRANSFER', scheme: 'STR', amount: 36800000.0, dueDate: '2027-01-15', time: '11:10', businessReference: 'NDF-USD-2027-716', counterparty: 'TRADING-AGRO-GLOBAL', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-cobr-1', segment: 'Varejo', productId: 'COBRANCA', planId: 'PLN-COBRANCA', direction: 'CASHIN', settlementPattern: 'IDENTIFIED_RECEIPTS', scheme: 'PIX', amount: 7450000.0, dueDate: '2027-01-14', time: '14:40', businessReference: 'LOTE-COBR-2027-901', counterparty: 'ARRECADACAO-PIX-01', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-cobr-2', segment: 'Varejo', productId: 'COBRANCA', planId: 'PLN-COBRANCA', direction: 'CASHIN', settlementPattern: 'IDENTIFIED_RECEIPTS', scheme: 'STR', amount: 6120000.0, dueDate: '2027-01-14', time: '14:44', businessReference: 'LOTE-COBR-2027-902', counterparty: 'LIQ-BOLETOS-CIP', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-consig-3', segment: 'Varejo', productId: 'CONSIGNADO', planId: 'PLN-CONSIGNADO-REP', direction: 'CASHIN', settlementPattern: 'IDENTIFIED_RECEIPTS', scheme: 'STR', amount: 9850000.0, dueDate: '2027-01-14', time: '14:50', businessReference: 'REP-CONSIG-2027-301', counterparty: 'DATAPREV-REPASSE', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-consig-4', segment: 'Varejo', productId: 'CONSIGNADO', planId: 'PLN-CONSIGNADO', direction: 'CASHOUT', settlementPattern: 'DIRECT_CASHOUT', scheme: 'PIX', amount: 6420000.0, dueDate: '2027-01-15', time: '10:20', businessReference: 'LOTE-CNSG-2027-302', counterparty: 'CONVENIO-CLT-SP', simReadbackPlan: true, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-giro-7', segment: 'Atacado', productId: 'CAPITAL-GIRO', planId: 'PLN-ATACADO-GIRO-BPX', direction: 'CASHOUT', settlementPattern: 'DIRECT_CASHOUT', scheme: 'BOLEPIX', amount: 22500000.0, dueDate: '2027-01-14', time: '14:55', businessReference: 'CIB-BPX-2027-601', counterparty: 'REDE-ATACADISTA-BR', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: true, simAfterCutoff: false, lastOutcome: 'Pronto' },
        { id: 'sbx-giro-8', segment: 'Atacado', productId: 'CAPITAL-GIRO', planId: 'PLN-ATACADO-GIRO', direction: 'CASHIN', settlementPattern: 'IDENTIFIED_RECEIPTS', scheme: 'STR', amount: 31800000.0, dueDate: '2027-01-15', time: '11:30', businessReference: 'CIB-GIRO-2027-602', counterparty: 'CORP-ALFA-IND', simReadbackPlan: false, simReadbackApproval: false, simReadbackBlocked: false, simSchemeFail: false, simAfterCutoff: false, lastOutcome: 'Pronto' },
      ];
      extraSandbox.forEach(sp => sandboxProfiles.push(sp));
    }

    let _hliqBroadcastChannel = null;
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        _hliqBroadcastChannel = new BroadcastChannel('hliq_realtime_sync_v1');
      }
    } catch {}

    function loadHliqState() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? Object.assign(createInitialState(), JSON.parse(saved)) : createInitialState();
      } catch {
        return createInitialState();
      }
    }

    function saveHliqState(state, syncNote, syncSource) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        const meta = syncNote ? {
          ts: Date.now(),
          source: syncSource || 'HLIQ IA',
          note: syncNote,
        } : null;
        if (meta) {
          localStorage.setItem(HLIQ_SYNC_META_KEY, JSON.stringify(meta));
        }
        if (_hliqBroadcastChannel) {
          _hliqBroadcastChannel.postMessage({ type: 'HLIQ_STATE_UPDATED', key: STORAGE_KEY, meta });
        }
      } catch {}
    }

    function subscribeHliqRealtime(onUpdate) {
      let lastMetaTs = 0;
      let lastRaw = null;
      try { lastRaw = localStorage.getItem(STORAGE_KEY); } catch {}
      function emit(meta, force = false) {
        let curRaw = null;
        try { curRaw = localStorage.getItem(STORAGE_KEY); } catch {}
        let validMeta = null;
        if (meta && meta.note && meta.ts && meta.ts > lastMetaTs) {
          lastMetaTs = meta.ts;
          validMeta = meta;
        }
        if (!force && curRaw === lastRaw && !validMeta) return;
        lastRaw = curRaw;
        onUpdate(loadHliqState(), validMeta);
      }
      window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEY && e.newValue) {
          emit(null, true);
        } else if (e.key === HLIQ_SYNC_META_KEY && e.newValue) {
          try { emit(JSON.parse(e.newValue), false); } catch {}
        }
      });
      if (_hliqBroadcastChannel) {
        _hliqBroadcastChannel.addEventListener('message', (ev) => {
          if (ev.data && ev.data.type === 'HLIQ_STATE_UPDATED' && ev.data.key === STORAGE_KEY) {
            emit(ev.data.meta || null, true);
          }
        });
      }
      window.addEventListener('focus', () => emit(null, false));
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') emit(null, false);
      });
    }

    function resetHliqState() {
      const fresh = createInitialState();
      saveHliqState(fresh, 'Cenário inicial restaurado', 'HLIQ Platform');
      return fresh;
    }

  const HLIQ_TODAY_ISO = '2027-01-14';
  const HLIQ_TOMORROW_ISO = '2027-01-15';

  function computeDirectionSummary(obls) {
    const active = (obls || []).filter(o => o.status !== 'CANCELLED');
    const todayObls = active.filter(o => !o.dueDate || o.dueDate <= HLIQ_TODAY_ISO);
    const tomorrowObls = active.filter(o => o.dueDate && o.dueDate > HLIQ_TODAY_ISO);

    const cashOutHoje = todayObls.filter(o => o.direction === 'CASHOUT');
    const cashInHoje = todayObls.filter(o => o.direction === 'CASHIN');
    const cashOutAmanha = tomorrowObls.filter(o => o.direction === 'CASHOUT');
    const cashInAmanha = tomorrowObls.filter(o => o.direction === 'CASHIN');

    const outSettled = cashOutHoje.filter(o => o.status === 'SETTLED');
    const inSettled = cashInHoje.filter(o => o.status === 'SETTLED');
    const allSettled = active.filter(o => o.status === 'SETTLED');

    const sumVal = (arr) => arr.reduce((a, o) => a + o.amount.value, 0);
    const outPrevisto = sumVal(cashOutHoje);
    const outLiquidado = sumVal(outSettled);
    const outPrevistoAmanha = sumVal(cashOutAmanha);
    const inPrevisto = sumVal(cashInHoje);
    const inLiquidado = sumVal(inSettled);
    const inPrevistoAmanha = sumVal(cashInAmanha);

    return {
      outPrevisto,
      outLiquidado,
      outEmAberto: Math.max(0, outPrevisto - outLiquidado),
      outAgendadasCount: cashOutHoje.length,
      outLiquidadasCount: outSettled.length,
      outEmAbertoCount: cashOutHoje.length - outSettled.length,
      outPrevistoAmanha,
      outAmanhaCount: cashOutAmanha.length,
      inPrevisto,
      inLiquidado,
      inEmAberto: Math.max(0, inPrevisto - inLiquidado),
      inAgendadasCount: cashInHoje.length,
      inLiquidadasCount: inSettled.length,
      inEmAbertoCount: cashInHoje.length - inSettled.length,
      inPrevistoAmanha,
      inAmanhaCount: cashInAmanha.length,
      totalAtivasCount: active.length,
      totalHojeCount: todayObls.length,
      totalAmanhaCount: tomorrowObls.length,
      totalOutAtivasCount: cashOutHoje.length + cashOutAmanha.length,
      totalInAtivasCount: cashInHoje.length + cashInAmanha.length,
      totalPrevistoGeral: sumVal(active),
      totalLiquidadoGeral: sumVal(allSettled),
      totalLiquidadasCount: allSettled.length,
    };
  }

  function formatBRL(v) {
      return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(v) || 0);
    }

    function formatDateBR(isoStr) {
      if (!isoStr) return '—';
      const datePart = String(isoStr).slice(0, 10);
      const m = datePart.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      return m ? `${m[3]}/${m[2]}/${m[1]}` : String(isoStr);
    }

    function formatDateTimeBR(isoStr) {
      if (!isoStr) return '—';
      const s = String(isoStr);
      const dateBR = formatDateBR(s);
      const timePart = s.length >= 16 && s[10] === 'T' ? s.slice(11, 16) : '';
      return timePart ? `${dateBR} ${timePart}` : dateBR;
    }

    function nowTimeStr() {
      const d = new Date();
      return d.toTimeString().slice(0, 8);
    }

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }
