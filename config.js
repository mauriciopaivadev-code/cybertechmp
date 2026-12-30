/* =========================================================
   CONFIGURAÇÕES DO SITE  -  ALTERE SÓ ESTE ARQUIVO
   Regras: mantenha as aspas e as vírgulas. Salve e aperte Ctrl+F5.
   ========================================================= */

/* 1. SEU WHATSAPP: 55 + DDD + número, só dígitos */
const WHATSAPP = "5588999521477";

/* 2. SEUS SISTEMAS
   Para criar um novo: copie um bloco inteiro, de { até }, cole depois
   de uma vírgula e crie a pasta com o mesmo nome dentro de "fotos".
   Fotos da galeria: 1, 2, 3... em .jpg, .jpeg ou .png, sem pular número. */
const PRODUTOS = [

  { /* ----- ACADEMIA ----- */
    pasta:  "academia",                 // pasta das fotos
    nome:   "Controle de Academia de Artes Marciais",
    resumo: "Organize alunos, turmas e mensalidades.",
    unico:  "R$ 650",                   // preço do plano valor único
    mensal: "R$ 69,90",                 // mensalidade
    adesao: "R$ 150",                   // adesão do plano mensal
    itens:  ["Cadastro de alunos", "Controle de mensalidades", "Turmas e modalidades", "Graduações e faixas"]
  },

  { /* ----- LANCHONETE ----- */
    pasta:  "lanchonete",
    nome:   "Pedidos para Lanchonetes e Restaurantes",
    resumo: "Registre e acompanhe os pedidos sem se perder no movimento.",
    unico:  "R$ 650",
    mensal: "R$ 69,90",
    adesao: "R$ 150",
    itens:  ["Cardápio digital", "Registro de pedidos", "Acompanhamento do preparo", "Resumo de vendas"]
  },

  { /* ----- FREELANCER (preço único, sem planos) ----- */
    pasta:  "freelancer",
    nome:   "Aplicativos Sob Encomenda (Freelancer)",
    resumo: "Aplicações básicas para celular ou Windows.",
    preco:  "R$ 70",
    itens:  ["Aplicativo para celular", "Programa para Windows", "Controle de estoque", "Controle de dados"]
  }

];

/* 3. REGRAS DOS PLANOS (valem para todos os sistemas) */
const PARCELAS   = "12x";                 // parcelamento do valor único
const MANUTENCAO = "de R$ 50 a R$ 100";   // cobrada no valor único

const BENEFICIOS = {
  unico: {
    inclui:    ["Sistema instalado e funcionando", "1 ano de domínio de brinde", "1º mês de hospedagem de brinde"],
    naoInclui: ["Hospedagem mensal por sua conta a partir do 2º mês", "Manutenção ou atualização: " + MANUTENCAO, "Sem suporte gratuito"]
  },
  mensal: {
    inclui:    ["1 ano de domínio de brinde", "Hospedagem incluída na mensalidade", "Suporte gratuito", "Manutenção e atualizações incluídas"],
    naoInclui: []
  }
};
