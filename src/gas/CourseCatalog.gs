/**
 * CourseCatalog.gs — catálogo de cursos servido pelo backend (Fase 1).
 * Metadados + estrutura de módulos/aulas. O conteúdo completo das aulas do
 * curso Copilot vive em content/courses/copilot-documentos-ia.json (fonte de
 * verdade, embutida no frontend); aqui ficam resumo e exercício por aula.
 * Na Fase 2 o catálogo passa a ler da aba `Cursos` (ADR 0001).
 * Espelho no frontend: MOCK_COURSES em src/web/index.html — manter sincronizado.
 */

var COURSE_CATALOG = [
  {
    id: 'CUR-001', titulo: 'Conta Digital Porto Bank — Primeiros Passos',
    descricao: 'Abra e use sua conta digital Porto Bank: cadastro, primeiro acesso, extrato, limites e segurança no dia a dia.',
    trilha: 'Conta Digital', duracao_min: 60, ativo: true,
    modulos: [
      { id: 'M1', titulo: 'Abrindo sua conta', aulas: [
        { id: 'CUR-001-M1-A1', titulo: 'O que é a conta digital Porto Bank', duracao_min: 15, resumo: 'O que a conta oferece e para quem ela foi feita.', exercicio: 'Liste 3 situações do seu dia a dia em que a conta digital resolve.' },
        { id: 'CUR-001-M1-A2', titulo: 'Cadastro e primeiro acesso', duracao_min: 20, resumo: 'Passo a passo do cadastro, documentos e ativação do app.', exercicio: 'Anote cada etapa do cadastro e o documento pedido em cada uma.' }
      ] },
      { id: 'M2', titulo: 'Usando a conta no dia a dia', aulas: [
        { id: 'CUR-001-M2-A1', titulo: 'Extrato, limites e transferências', duracao_min: 15, resumo: 'Como acompanhar o extrato, ajustar limites e fazer transferências.', exercicio: 'Simule a leitura de um extrato e identifique 3 lançamentos.' },
        { id: 'CUR-001-M2-A2', titulo: 'Segurança: senhas e golpes comuns', duracao_min: 10, resumo: 'Senhas fortes, autenticação e os golpes mais comuns contra correntistas.', exercicio: 'Escreva como você reagiria a uma mensagem pedindo sua senha.' }
      ] }
    ]
  },
  {
    id: 'CUR-002', titulo: 'Cartão e Pix com Segurança',
    descricao: 'Use o cartão Porto Bank e o Pix com confiança: limites, chaves, QR Code e como se proteger de fraudes.',
    trilha: 'Pagamentos', duracao_min: 45, ativo: true,
    modulos: [
      { id: 'M1', titulo: 'Cartão sem susto', aulas: [
        { id: 'CUR-002-M1-A1', titulo: 'Limite, fatura e parcelamento', duracao_min: 15, resumo: 'Como o limite funciona, como ler a fatura e quando parcelar vale a pena.', exercicio: 'Calcule o custo de parcelar uma compra fictícia de R$ 900 em 3 vezes.' },
        { id: 'CUR-002-M1-A2', titulo: 'Cartão virtual e compras online', duracao_min: 10, resumo: 'Cartão virtual, compras seguras e o que fazer se perder o cartão.', exercicio: 'Liste 3 cuidados antes de pagar com cartão em um site novo.' }
      ] },
      { id: 'M2', titulo: 'Pix no dia a dia', aulas: [
        { id: 'CUR-002-M2-A1', titulo: 'Chaves Pix e QR Code', duracao_min: 10, resumo: 'Tipos de chave, QR Code e como pagar e receber com Pix.', exercicio: 'Descreva como você pagaria uma conta usando QR Code.' },
        { id: 'CUR-002-M2-A2', titulo: 'Golpes de Pix e como se proteger', duracao_min: 10, resumo: 'Os golpes mais comuns no Pix e a regra de ouro: confirmar antes de enviar.', exercicio: 'Escreva 3 sinais de alerta em uma mensagem pedindo Pix.' }
      ] }
    ]
  },
  {
    id: 'CUR-003', titulo: 'Investimentos para Começar',
    descricao: 'Primeiros passos para investir: reserva de emergência, renda fixa, perfil de investidor e metas de longo prazo.',
    trilha: 'Investimentos', duracao_min: 90, ativo: true,
    modulos: [
      { id: 'M1', titulo: 'Antes de investir', aulas: [
        { id: 'CUR-003-M1-A1', titulo: 'Reserva de emergência primeiro', duracao_min: 20, resumo: 'Por que a reserva vem antes de qualquer investimento e como montar a sua.', exercicio: 'Calcule sua reserva ideal com 6 meses das suas despesas.' },
        { id: 'CUR-003-M1-A2', titulo: 'Seu perfil de investidor', duracao_min: 15, resumo: 'Conservador, moderado ou arrojado: como descobrir o seu perfil.', exercicio: 'Responda: o que você faria se seu investimento caísse 10% em um mês?' }
      ] },
      { id: 'M2', titulo: 'Primeiros investimentos', aulas: [
        { id: 'CUR-003-M2-A1', titulo: 'Renda fixa: Tesouro, CDB e poupança', duracao_min: 25, resumo: 'As opções mais simples para começar e como comparar rentabilidade.', exercicio: 'Compare a rentabilidade de dois produtos fictícios em 1 ano.' },
        { id: 'CUR-003-M2-A2', titulo: 'Metas de longo prazo', duracao_min: 30, resumo: 'Como definir metas, aportes mensais e acompanhar a evolução.', exercicio: 'Defina uma meta de 1 ano e o aporte mensal necessário.' }
      ] }
    ]
  },
  {
    id: 'CUR-004', titulo: 'Consórcio: Planejar a Conquista',
    descricao: 'Entenda como funciona o consórcio Porto Bank: grupos, contemplação, lances e como planejar a conquista do seu bem.',
    trilha: 'Consórcio', duracao_min: 60, ativo: true,
    modulos: [
      { id: 'M1', titulo: 'Como o consórcio funciona', aulas: [
        { id: 'CUR-004-M1-A1', titulo: 'Grupos, cotas e contemplação', duracao_min: 20, resumo: 'O que é um grupo de consórcio, como funciona a contemplação por sorteio e lance.', exercicio: 'Explique com suas palavras a diferença entre sorteio e lance.' },
        { id: 'CUR-004-M1-A2', titulo: 'Taxas e custos do consórcio', duracao_min: 15, resumo: 'Taxa de administração, fundo de reserva e o custo total do plano.', exercicio: 'Compare o custo total de dois planos fictícios.' }
      ] },
      { id: 'M2', titulo: 'Planejando a conquista', aulas: [
        { id: 'CUR-004-M2-A1', titulo: 'Escolhendo o plano certo', duracao_min: 15, resumo: 'Prazo, parcela e valor da carta de crédito: como equilibrar os três.', exercicio: 'Escolha um plano fictício para um bem de R$ 60.000 e justifique.' },
        { id: 'CUR-004-M2-A2', titulo: 'Depois da contemplação', duracao_min: 10, resumo: 'O que acontece após a contemplação e como usar a carta de crédito.', exercicio: 'Liste os documentos que você juntaria após ser contemplado.' }
      ] }
    ]
  },
  {
    id: 'CUR-005', titulo: 'Financiamento sem Susto',
    descricao: 'Financie com clareza: juros, CET, parcelas, entrada e como saber se o financiamento cabe no seu bolso.',
    trilha: 'Crédito', duracao_min: 75, ativo: true,
    modulos: [
      { id: 'M1', titulo: 'Entendendo o financiamento', aulas: [
        { id: 'CUR-005-M1-A1', titulo: 'Juros, CET e custo total', duracao_min: 25, resumo: 'O que é o CET e por que ele importa mais do que a taxa anunciada.', exercicio: 'Compare dois financiamentos fictícios pelo CET, não pela parcela.' },
        { id: 'CUR-005-M1-A2', titulo: 'Entrada e prazo: o equilíbrio', duracao_min: 20, resumo: 'Como a entrada e o prazo mudam a parcela e o custo total.', exercicio: 'Simule o mesmo financiamento com 2 prazos diferentes e compare.' }
      ] },
      { id: 'M2', titulo: 'Cabe no seu bolso?', aulas: [
        { id: 'CUR-005-M2-A1', titulo: 'Comprometimento de renda', duracao_min: 15, resumo: 'Quanto da sua renda pode ir para parcelas sem apertar o orçamento.', exercicio: 'Calcule o percentual da sua renda que uma parcela fictícia comprometeria.' },
        { id: 'CUR-005-M2-A2', titulo: 'Antes de assinar: o checklist', duracao_min: 15, resumo: 'O checklist final antes de assinar qualquer contrato de financiamento.', exercicio: 'Monte seu checklist pessoal com 5 itens antes de assinar.' }
      ] }
    ]
  },
  {
    id: 'CUR-006', titulo: 'Documentos com IA — Microsoft Copilot',
    descricao: 'Aprenda a criar documentos, planilhas, apresentações, e-mails e atas com o Microsoft Copilot: prompts que funcionam, revisão humana e boas práticas de privacidade.',
    trilha: 'Produtividade', duracao_min: 300, ativo: true,
    modulos: [
      { id: 'M1', titulo: 'O que é o Copilot e onde ele vive', aulas: [
        { id: 'COP-1-1', titulo: 'Copilot em 15 minutos: o que é, o que não é', duracao_min: 15, resumo: 'O que o Copilot faz, o que ele não faz e a regra de ouro: a IA rascunha, você revisa.', exercicio: 'Escreva 3 tarefas da sua rotina que você faria com o Copilot e o que revisaria em cada uma.' },
        { id: 'COP-1-2', titulo: 'Onde o Copilot vive: Word, Excel, PowerPoint, Outlook e Copilot Chat', duracao_min: 20, resumo: 'Onde encontrar o Copilot em cada aplicativo e quando usar o Copilot Chat.', exercicio: 'Localize o botão do Copilot em cada aplicativo do Microsoft 365.' }
      ] },
      { id: 'M2', titulo: 'Prompts que funcionam', aulas: [
        { id: 'COP-2-1', titulo: 'A estrutura de um bom prompt: objetivo, contexto, formato', duracao_min: 20, resumo: 'As três partes de todo bom prompt e como transformar um pedido vago em específico.', exercicio: 'Reescreva um pedido vago com objetivo, contexto e formato.' },
        { id: 'COP-2-2', titulo: 'Contexto é tudo: como dar bons insumos ao Copilot', duracao_min: 20, resumo: 'Quais informações incluir no prompt, como usar referências e o que nunca colar.', exercicio: 'Peça um resumo ao Copilot com e sem contexto e compare os resultados.' },
        { id: 'COP-2-3', titulo: 'Iterar sem medo: refinar, corrigir e pedir alternativas', duracao_min: 15, resumo: 'Como refinar respostas, pedir alternativas e saber quando parar de iterar.', exercicio: 'Faça 3 iterações em um texto: encurtar, mudar o tom e pedir uma alternativa.' }
      ] },
      { id: 'M3', titulo: 'Documentos no Word com Copilot', aulas: [
        { id: 'COP-3-1', titulo: 'Criar um documento do zero com um prompt', duracao_min: 25, resumo: 'Gerar a primeira versão, pedir a estrutura antes do texto e transformar tópicos em texto.', exercicio: 'Crie um documento de uma página com um único prompt e revise o rascunho.' },
        { id: 'COP-3-2', titulo: 'Resumir e reescrever textos longos', duracao_min: 20, resumo: 'Resumos fiéis, reescrita para outro público e extração de dados em tabela.', exercicio: 'Peça um resumo e uma reescrita de um texto longo que você já tenha.' },
        { id: 'COP-3-3', titulo: 'Formatar, revisar e deixar pronto para enviar', duracao_min: 20, resumo: 'Estrutura, revisão de clareza e a checagem final antes de enviar.', exercicio: 'Peça uma revisão de clareza de um documento seu e aplique as sugestões.' }
      ] },
      { id: 'M4', titulo: 'Planilhas e apresentações', aulas: [
        { id: 'COP-4-1', titulo: 'Excel com Copilot: fórmulas, análises e gráficos', duracao_min: 25, resumo: 'Fórmulas em palavras, análise de tabelas e gráficos a partir dos dados.', exercicio: 'Monte uma planilha de gastos fictícios e peça fórmula, análise e gráfico.' },
        { id: 'COP-4-2', titulo: 'PowerPoint com Copilot: da ideia ao slide', duracao_min: 25, resumo: 'Gerar apresentações do zero ou a partir de um documento, com texto enxuto.', exercicio: 'Crie uma apresentação de 5 slides e enxugue cada um para 3 tópicos.' }
      ] },
      { id: 'M5', titulo: 'E-mails e atas', aulas: [
        { id: 'COP-5-1', titulo: 'Outlook com Copilot: rascunhos e resumos de conversas', duracao_min: 20, resumo: 'Rascunhos no tom certo, resumo de conversas longas e versões de e-mails difíceis.', exercicio: 'Peça um rascunho de resposta a um e-mail real e revise antes de enviar.' },
        { id: 'COP-5-2', titulo: 'Atas de reunião em minutos, sem digitar tudo', duracao_min: 20, resumo: 'De anotações soltas à ata estruturada, com tabela de responsáveis e prazos.', exercicio: 'Gere uma ata completa a partir das anotações da sua última reunião.' }
      ] },
      { id: 'M6', titulo: 'Projeto final e boas práticas', aulas: [
        { id: 'COP-6-1', titulo: 'Projeto final: um kit de documentos com IA', duracao_min: 40, resumo: 'Monte um kit com documento, planilha, apresentação e e-mail sobre um tema real.', exercicio: 'Monte seu kit de 4 peças, revise a consistência e apresente a alguém.' },
        { id: 'COP-6-2', titulo: 'Privacidade, revisão humana e boas práticas', duracao_min: 15, resumo: 'O que nunca vai para um prompt, revisão humana e o checklist de boas práticas.', exercicio: 'Escreva seu checklist pessoal de 8 itens para usar o Copilot com segurança.' }
      ] }
    ]
  }
];

/** Lista os cursos ativos (action `listCursos`). */
function listCursos() {
  var cursos = COURSE_CATALOG.filter(function (c) { return c.ativo; }).map(function (c) {
    return JSON.parse(JSON.stringify(c));
  });
  return ok_({ cursos: cursos });
}

/** Devolve um curso por id (action `getCurso`). */
function getCurso(id) {
  if (typeof id !== 'string' || !id.trim()) return err_('VALIDATION_ERROR', 'id do curso é obrigatório.');
  var found = null;
  COURSE_CATALOG.forEach(function (c) { if (c.id === id) found = c; });
  if (!found) return err_('NOT_FOUND', 'Curso não encontrado: ' + id);
  return ok_({ curso: JSON.parse(JSON.stringify(found)) });
}
