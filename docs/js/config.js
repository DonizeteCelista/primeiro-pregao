/* =====================================================================
   CONFIG.JS  —  O ARQUIVO PRA MEXER SEM MEDO
   Aqui ficam o nome do jogo, os valores em dinheiro e o ranking online.
   ===================================================================== */
const CONFIG = {
  NOME: 'Primeiro Pregão',          // nome do jogo (aparece no menu e nos certificados)
  VERSAO: '1.3.0',

  /* ---------- DINHEIRO DO JOGO ---------- */
  BOAS_VINDAS: 50,                 // presente ao criar o perfil
  LOGIN_DIARIO: 50,                // presente de cada dia (dia real)
  LOGIN_7_DIAS: 100,               // valor do 7º dia seguido
  RECOMECO: 25,                    // ajuda pra quem quebrou, depois de estudar

  /* ---------- TAXAS PADRÃO ----------
     Base: corretora digital com corretagem zero + tarifas da bolsa
     brasileira pra pessoa física (conferidas em dez/2026). */
  TAXAS: {
    corretagem: 0,                 // R$ por ordem
    bolsaNormal: 0.0300,           // % por ordem em operação comum
    bolsaDia: 0.0230,              // % por ordem em operação no mesmo dia
    irNormal: 15,                  // % sobre o lucro
    irDia: 20,                     // % sobre o lucro no mesmo dia
    irFundoImob: 20,               // % sobre o lucro com fundos imobiliários
    isencaoMes: 20000              // vendas de ações até esse valor no mês = isento
  },

  /* ---------- RANKING ONLINE (Firebase, grátis) ----------
     Deixe vazio e o ranking mostra só os robôs da casa.
     O passo a passo está no arquivo LEIA-ME.md. */
  FIREBASE_URL: '',                // ex: 'https://meu-jogo-default-rtdb.firebaseio.com'
  FIREBASE_CHAVE: '',              // "Chave de API da Web" do projeto

  FIREBASE_DOMINIO: '',            // ex: 'meu-jogo.firebaseapp.com' — liga o botão "Entrar com Google"

  /* ---------- NOVIDADES PELO GITHUB ----------
     Endereço do arquivo dados/novidades.json no seu GitHub. Mudou lá,
     muda pra todo mundo, sem precisar gerar outro APK.
     ex: 'https://raw.githubusercontent.com/DonizeteCelista/primeiro-pregao/main/docs/dados/novidades.json' */
  NOVIDADES_URL: ''
};
