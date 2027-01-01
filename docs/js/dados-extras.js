/* =====================================================================
   DADOS-EXTRAS.JS  —  notícias, dicionário, medalhas, insígnias,
   níveis, missões, perfis de investidor e adversários simulados.
   ===================================================================== */

/* ---------- 1. NOTÍCIAS ( {e} = nome da empresa ) ---------- */
const NOTICIAS={
 boa:['{e} vende mais que o esperado e anima investidores','{e} fecha contrato grande com novo cliente','{e} anuncia corte de gastos sem demitir','{e} vai abrir unidades em mais cinco estados','{e} ganha prêmio de melhor lugar pra trabalhar','{e} paga dívida antiga antes do prazo','{e} lança produto que esgota no primeiro dia','{e} recebe autorização que esperava há dois anos','{e} vai comprar de volta as próprias ações','{e} fecha parceria com empresa estrangeira','Clientes de {e} aumentam 20% em um ano','{e} vence disputa na justiça e economiza milhões','{e} contrata executivo respeitado no mercado','{e} reduz atrasos e melhora avaliação dos clientes','{e} vende divisão que dava prejuízo','{e} renegocia dívida com juros menores','{e} começa a exportar para três países','{e} supera concorrente e vira líder do setor','Fundo estrangeiro compra fatia de {e}','{e} aumenta a previsão de lucro para o ano'],
 ruim:['{e} tem queda nas vendas e avisa que o ano será difícil','{e} perde contrato importante','Greve para uma das unidades de {e}','{e} é multada e promete recorrer','Diretor de {e} pede demissão de surpresa','{e} adia lançamento muito esperado','{e} faz recall depois de defeito em produto','Custos sobem e apertam o lucro de {e}','{e} aumenta a dívida pra pagar contas do dia a dia','Concorrente baixa preços e pressiona {e}','Chuva forte atrapalha as operações de {e}','{e} fecha lojas que davam prejuízo','Falha no sistema deixa {e} fora do ar por horas','{e} reduz a previsão de lucro para o ano','Grande investidor vende sua parte em {e}','Fornecedor atrasa entregas e para a produção de {e}','{e} perde disputa na justiça','Reclamações de clientes de {e} dobram em seis meses','{e} desiste de projeto em que já tinha gastado milhões','Agência reduz a nota de crédito de {e}'],
 boatoBom:['Boato: {e} estaria perto de ser comprada por gigante','Boato: {e} teria descoberto produto revolucionário','Boato: famoso investidor estaria comprando {e}','Boato em grupo de mensagens diz que {e} vai "explodir"','Boato: {e} estaria negociando com empresa de fora','Perfil anônimo garante que {e} terá lucro recorde','Boato: {e} pagaria dividendo extra','Influenciador diz que {e} é "a ação do ano"'],
 boatoRuim:['Boato: {e} estaria escondendo prejuízo','Boato: dono de {e} estaria vendendo tudo','Boato: {e} poderia perder a licença','Áudio sem fonte diz que {e} vai quebrar','Boato: {e} atrasaria salários','Perfil anônimo fala em demissão em massa em {e}','Boato: principal cliente deixaria {e}','Print sem data aponta problema grave em {e}'],
 lucroBom:['Balanço: {e} lucra acima do esperado','Balanço: {e} tem o melhor trimestre em três anos','Balanço: lucro de {e} cresce e dívida diminui','Balanço: {e} vende mais e gasta menos','Balanço: margem de {e} surpreende','Balanço: {e} volta ao lucro depois de um ano'],
 lucroRuim:['Balanço: {e} lucra menos que o esperado','Balanço: {e} tem trimestre fraco e dívida maior','Balanço: {e} surpreende com prejuízo','Balanço: {e} vende bem, mas os custos comem o lucro','Balanço: lucro de {e} cai pela metade','Balanço: {e} cresce menos que as concorrentes'],
 setorBom:['Setor em alta: {s} recebe boas notícias do governo','Procura por {s} cresce no país','Preços ajudam empresas de {s}','Crédito mais barato favorece {s}','Setor de {s} bate recorde de vendas','Redução de imposto anima empresas de {s}'],
 setorRuim:['Setor em baixa: {s} sofre com custos maiores','Nova regra preocupa empresas de {s}','Consumidores gastam menos com {s}','Falta de matéria-prima atinge {s}','Importados mais baratos pressionam {s}','Setor de {s} tem o pior mês do ano'],
 geralBom:['Inflação vem menor que o esperado e a bolsa comemora','Juros caem e investidores voltam pra bolsa','Emprego cresce e anima o mercado','Investidores de fora trazem dinheiro pro país','Economia cresce mais que o previsto','Acordo comercial anima empresas exportadoras','Contas do governo melhoram e trazem alívio','Bolsas do mundo sobem e puxam o mercado'],
 geralRuim:['Inflação sobe e preocupa o mercado','Juros aumentam e tiram gente da bolsa','Crise lá fora derruba bolsas do mundo todo','Dólar dispara e deixa investidores nervosos','Economia encolhe no trimestre','Consumo cai pelo terceiro mês seguido','Investidores tiram dinheiro do país','Incerteza sobre contas públicas pesa na bolsa'],
 /* daqui pra baixo: notícias do dia a dia, que mudam pouco ou nada no preço */
 leve:['{e} muda o logotipo depois de dez anos','{e} patrocina corrida de rua','{e} reforma a sede','Presidente de {e} dá entrevista sobre o futuro do setor','{e} participa de feira internacional','{e} abre programa de estágio','{e} lança campanha com atores conhecidos','{e} completa mais um ano de fundação','{e} troca fornecedor de embalagens','{e} adota energia limpa em uma das unidades','{e} doa produtos para escolas','{e} testa novo horário de atendimento','{e} atualiza o aplicativo','{e} promove gerente a diretor','{e} muda de endereço na capital','{e} aparece em lista de marcas mais lembradas','{e} confirma data da reunião com acionistas','{e} publica relatório de sustentabilidade','{e} nega ter planos de mudar de nome','Analistas mantêm a opinião sobre {e}','{e} renova frota de carros da equipe','{e} encerra promoção antes do previsto','{e} abre uma unidade pequena no interior','{e} faz ajuste leve nos preços','{e} recebe visita de estudantes','{e} participa de ação de reciclagem','Site de {e} ganha versão nova','{e} contrata empresa de limpeza','{e} vira assunto nas redes por causa de propaganda','{e} promete responder clientes em 24 horas'],
 leveFundo:['{e} troca o administrador do condomínio','{e} pinta a fachada de um dos imóveis','{e} renova contrato com inquilino antigo','{e} recebe proposta por uma sala vazia','{e} publica relatório do mês','{e} faz manutenção nos elevadores','{e} ajusta aluguéis pela inflação','Cotistas de {e} aprovam contas do ano'],
 leveGeral:['Bolsa terá horário especial na próxima semana','Feriado em outro país reduz o movimento do dia','Pesquisa mostra que mais jovens investem','Economistas mantêm previsão para o ano','Dólar fica quase parado','Banco Central divulga ata sem surpresas','Mercado espera dados de emprego','Dia começa com poucos negócios','Curso gratuito de finanças bate recorde de inscritos','Petróleo varia pouco no exterior']
};


/* ---------- 2. PERFIL DE INVESTIDOR ---------- */
const PERFIS={
 auto:{nome:'Em descoberta',icone:'busca',frase:'O jogo ainda está conhecendo seu estilo.',desc:'Jogue do seu jeito. Depois de 10 operações, o jogo diz qual é o seu estilo.',stop:2.5,alvo:5,freio:55},
 cauteloso:{nome:'Cauteloso',icone:'escudo',frase:'Proteger primeiro, ganhar depois.',desc:'Prefere tranquilidade a ganho rápido. O jogo sugere proteções curtas e avisa cedo quando você concentra demais.',stop:1.5,alvo:3,freio:40},
 equilibrado:{nome:'Equilibrado',icone:'balanca',frase:'Risco na medida.',desc:'Aceita um pouco de sobe e desce quando o motivo é bom. Divide bem entre segurança e oportunidade.',stop:2.5,alvo:5,freio:55},
 curioso:{nome:'Explorador',icone:'busca',frase:'Pesquisa, testa e compara.',desc:'Gosta de conhecer empresas e estratégias novas. Aceita mais agito, com stop no lugar.',stop:3.5,alvo:7,freio:65},
 arrojado:{nome:'Arrojado',icone:'raio',frase:'Busca ganhos maiores e assume o risco.',desc:'Topa risco alto em busca de ganho alto. Sabe que vai errar bastante e por isso usa proteção.',stop:5,alvo:10,freio:75}
};
/* ---------- 3. NÍVEIS ---------- */
const TITULOS=[[1,'Iniciante'],[3,'Observador'],[5,'Aprendiz'],[8,'Praticante'],[11,'Operador'],[15,'Estrategista'],[20,'Experiente'],[25,'Veterano'],[30,'Analista'],[36,'Especialista'],[43,'Mestre do mercado'],[50,'Referência do pregão']];
const tituloNivel=n=>TITULOS.filter(t=>t[0]<=n).pop()[1];
const xpDoNivel=n=>50+n*35;                    // XP pra sair do nível n
const LIBERA={media:2,ifr:4,bandas:4}; // nível em que cada recurso abre

/* ---------- 4. MEDALHAS ----------
   v = função que devolve [quanto fez, quanto precisa] */
const est=k=>E.est[k]||0;
const aulasFeitas=()=>Object.keys(E.aulas).length;
const M=(id,nome,desc,icone,metal,k,alvo)=>({id,nome,desc,icone,metal,v:typeof k=='function'?()=>[Math.min(alvo,k()),alvo]:()=>[Math.min(alvo,est(k)),alvo]});
const MEDALHAS=[
 M('op1','Primeira operação','Encerre sua primeira operação','mercado','bronze','ops',1),M('op10','Pegando o jeito','Feche 10 operações','mercado','bronze','ops',10),M('op50','Rotina de pregão','Feche 50 operações','mercado','prata','ops',50),M('op200','Mão calejada','Feche 200 operações','mercado','ouro','ops',200),M('op1000','Mil histórias','Feche 1.000 operações','mercado','diamante','ops',1000),
 M('g1','Saiu no azul','Feche uma operação com lucro','sobe','bronze','ganhos',1),M('g25','Bom olhar','25 operações com lucro','sobe','prata','ganhos',25),M('g100','Olhar apurado','100 operações com lucro','sobe','ouro','ganhos',100),M('g400','Olhar de especialista','400 operações com lucro','sobe','diamante','ganhos',400),
 M('sq3','Três no alvo','3 lucros seguidos','fogo','bronze','melhorSeq',3),M('sq6','Pé quente','6 lucros seguidos','fogo','prata','melhorSeq',6),M('sq10','Pegando fogo','10 lucros seguidos','fogo','ouro','melhorSeq',10),
 M('st1','Cinto afivelado','Use stop numa operação','escudo','bronze','comStop',1),M('st20','Motorista prudente','20 operações com stop','escudo','prata','comStop',20),M('st100','Blindado','100 operações com stop','escudo','ouro','comStop',100),M('sts','Perda controlada','Seu stop funcionou 10 vezes','escudo','prata','stops',10),
 M('al5','Na mosca','5 saídas pelo alvo','alvo','bronze','alvos',5),M('al30','Boa pontaria','30 saídas pelo alvo','alvo','prata','alvos',30),M('al100','Arqueiro','100 saídas pelo alvo','alvo','ouro','alvos',100),
 M('dt10','Ritmo rápido','10 operações de Day trade','raio','bronze','dt',10),M('dt75','Ritmo intenso','75 operações de Day trade','raio','prata','dt',75),M('sw10','Sem ansiedade','10 operações Swing trade','calendario','bronze','sw',10),M('sw50','Paciência rende','50 operações Swing trade','calendario','prata','sw',50),M('lg','Segurou firme','Fique 40 dias com a mesma ação','calendario','ouro','maiorPrazo',40),
 M('v1','Lucro na queda','Ganhe com uma ação caindo','desce','prata','vendidoGanho',1),M('lim5','Pescador','5 compras no seu preço','relogio','bronze','limites',5),M('lim40','Pescador paciente','40 compras no seu preço','relogio','prata','limites',40),
 M('div1','Primeiro provento','Receba o primeiro dividendo','coracao','bronze','divs',1),M('div30','Renda constante','Receba 30 dividendos','coracao','prata','divs',30),M('div200','Renda forte','Receba 200 dividendos','coracao','ouro','divs',200),
 M('dv5','Carteira variada','Tenha ações de 5 setores ao mesmo tempo','caixa','prata','maxSetores',5),M('dv9','Carteira completa','Tenha ações de 9 setores ao mesmo tempo','caixa','ouro','maxSetores',9),M('emp20','Conheço todo mundo','Opere 20 empresas diferentes','busca','prata',()=>Object.keys(E.est.emp||{}).length,20),M('emp60','Lista telefônica','Opere 60 empresas diferentes','busca','ouro',()=>Object.keys(E.est.emp||{}).length,60),
 M('p500','Primeiros quinhentos','Chegue a R$ 500','cofre','bronze','maxPat',500),M('p2k','Reserva sólida','Chegue a R$ 2.000','cofre','prata','maxPat',2000),M('p10k','Dez mil','Chegue a R$ 10.000','cofre','ouro','maxPat',10000),M('p100k','Topo da montanha','Chegue a R$ 100.000','cofre','diamante','maxPat',100000),
 M('r10','Dois dígitos','Renda 10% no total','ranking','prata','maxRent',10),M('r50','Meio caminho','Renda 50% no total','ranking','ouro','maxRent',50),M('r100','Dobrou a meta','Renda 100% no total','ranking','diamante','maxRent',100),
 M('au1','Primeiro dia de aula','Conclua uma aula','escola','bronze',aulasFeitas,1),M('au20','Aluno aplicado','Conclua 20 aulas','escola','prata',aulasFeitas,20),M('au40','Leu tudo','Conclua as 40 aulas','escola','ouro',aulasFeitas,40),M('ce1','Diplomado','Ganhe um certificado','certificado','bronze',()=>Object.keys(E.certs).length,1),M('ce10','Formatura','Ganhe os 10 certificados','certificado','diamante',()=>Object.keys(E.certs).length,10),M('p100','Gabaritou','Acerte tudo numa prova','certo','ouro','provas100',1),
 M('l3','Três dias seguidos','Entre 3 dias seguidos','presente','bronze','melhorLogin',3),M('l7','Semana cheia','Entre 7 dias seguidos','presente','prata','melhorLogin',7),M('l30','Presença diária','Entre 30 dias seguidos','presente','ouro','melhorLogin',30),
 M('no20','Bem informado','Leia 20 notícias','noticia','bronze','noticias',20),M('no150','Jornal na mão','Leia 150 notícias','noticia','prata','noticias',150),M('di10','Registro em dia','Escreva em 10 operações','lapis','prata','notas',10),
 M('tr20','Aquecendo','Acerte 20 no Treino','treino','bronze','treinoAcertos',20),M('tr150','Olho treinado','Acerte 150 no Treino','treino','prata','treinoAcertos',150),M('tr8','Mandou bem','Faça 8 seguidas no Treino','treino','ouro','treinoSeq',8),
 M('mi10','Missão dada','Cumpra 10 missões','missao','bronze','missoes',10),M('mi60','Missão cumprida','Cumpra 60 missões','missao','ouro','missoes',60),M('dia20','Um mês de pregão','Viva 21 dias de pregão','relogio','bronze','dias',21),M('dia250','Um ano de bolsa','Viva 252 dias de pregão','relogio','ouro','dias',252),
 M('res1','Primeira reserva','Guarde dinheiro na Reserva','cofre','bronze','guardou',1),M('res500','Reserva de respeito','Tenha R$ 500 na Reserva','cofre','ouro','maxReserva',500),M('disc75','Cabeça no lugar','Chegue a 75 de disciplina','escudo','prata','maxDisc',75),M('disc95','Disciplina de ferro','Chegue a 95 de disciplina','escudo','diamante','maxDisc',95),M('sem1','Semana responsável','Passe uma semana operando dentro dos limites','calendario','bronze','semanas',1),M('sem12','Três meses na linha','12 semanas responsáveis','calendario','ouro','semanas',12),M('peq25','Passo de cada vez','25 operações usando até 15% do dinheiro','alvo','prata','pequenas',25),
 M('volta','Deu a volta por cima','Volte a operar depois de uma pausa pra estudo','coracao','ouro','voltas',1),M('leao','Em dia com o imposto','Pague imposto pela primeira vez','leao','bronze','impostos',1),M('freio','Pensou melhor','Ouça o aviso e diminua uma compra','escudo','bronze','freios',1)
];

/* ---------- 5. INSÍGNIAS (aparecem do lado do nome) ---------- */
const INSIGNIAS=[
 {id:'novato',nome:'Novato',icone:'play',cor:'#7f8fa8',como:'Crie seu perfil',ok:()=>true},
 {id:'n5',nome:'Aprendiz',icone:'busca',cor:'#4d9be8',como:'Chegue ao nível 5',ok:()=>nivel().n>=5},{id:'n10',nome:'Operador',icone:'sobe',cor:'#2fa06a',como:'Chegue ao nível 10',ok:()=>nivel().n>=10},{id:'n20',nome:'Experiente',icone:'raio',cor:'#d9682f',como:'Chegue ao nível 20',ok:()=>nivel().n>=20},{id:'n30',nome:'Analista',icone:'mercado',cor:'#8a5fd6',como:'Chegue ao nível 30',ok:()=>nivel().n>=30},{id:'n50',nome:'Referência',icone:'estrelaCheia',cor:'#d99a1c',como:'Chegue ao nível 50',ok:()=>nivel().n>=50},
 {id:'prot',nome:'Protegido',icone:'escudo',cor:'#d14b5a',como:'Conclua o módulo de proteção',ok:()=>!!E.certs.m4},{id:'graf',nome:'Lê gráfico',icone:'linhas',cor:'#2f8fc4',como:'Conclua o módulo de ferramentas do gráfico',ok:()=>!!E.certs.m8},{id:'zen',nome:'Cabeça fria',icone:'coracao',cor:'#c9548b',como:'Conclua o módulo de cabeça de investidor',ok:()=>!!E.certs.m9},{id:'form',nome:'Formado',icone:'escola',cor:'#1f6f5c',como:'Conclua todos os módulos',ok:()=>Object.keys(E.certs).length>=CURSO.length},
 {id:'fogo',nome:'Pé quente',icone:'fogo',cor:'#e0552b',como:'6 lucros seguidos',ok:()=>est('melhorSeq')>=6},{id:'cofre',nome:'Reserva sólida',icone:'cofre',cor:'#b5762f',como:'Chegue a R$ 5.000',ok:()=>est('maxPat')>=5000},{id:'fiel',nome:'Fiel',icone:'presente',cor:'#c0397a',como:'Entre 14 dias seguidos',ok:()=>est('melhorLogin')>=14},{id:'pac',nome:'Paciente',icone:'calendario',cor:'#4c8a3a',como:'Fique 20 dias com a mesma ação',ok:()=>est('maiorPrazo')>=20},{id:'fenix',nome:'Retomada',icone:'fogo',cor:'#a8323e',como:'Volte ao lucro depois de uma pausa pra estudo',ok:()=>est('voltas')>=1&&rentab()>0},{id:'disc',nome:'Disciplinado',icone:'escudo',cor:'#00775a',como:'Chegue a 85 de disciplina',ok:()=>est('maxDisc')>=85},{id:'colec',nome:'Colecionador',icone:'medalha',cor:'#6a6fd0',como:'Ganhe 30 medalhas',ok:()=>Object.keys(E.medalhas).length>=30}
];

/* ---------- 6. MISSÕES DO DIA (sorteia 3 por dia real) ---------- */
const MISSOES=[
 {id:'op2',txt:'Feche 2 operações',k:'ops',n:2,r:5,xp:25},{id:'stop2',txt:'Feche 2 operações com stop',k:'comStop',n:2,r:6,xp:30},{id:'aula1',txt:'Conclua uma aula',k:'aulasTot',n:1,r:6,xp:30},{id:'not3',txt:'Leia 3 notícias',k:'noticias',n:3,r:3,xp:15},{id:'tr5',txt:'Acerte 5 no Treino',k:'treinoAcertos',n:5,r:4,xp:20},{id:'lim1',txt:'Faça uma compra no seu preço',k:'limites',n:1,r:5,xp:25},{id:'nota1',txt:'Escreva o motivo de uma operação no Diário',k:'notas',n:1,r:4,xp:20},{id:'gan1',txt:'Feche uma operação com lucro',k:'ganhos',n:1,r:5,xp:25},{id:'emp1',txt:'Leia sobre 3 empresas',k:'sobre',n:3,r:3,xp:15},{id:'alvo1',txt:'Saia de uma operação pelo alvo',k:'alvos',n:1,r:7,xp:35},{id:'peq1',txt:'Faça uma operação usando até 15% do dinheiro',k:'pequenas',n:1,r:5,xp:30},{id:'guar1',txt:'Guarde dinheiro na Reserva',k:'guardou',n:1,r:3,xp:20},{id:'dia3',txt:'Passe 3 dias de pregão',k:'dias',n:3,r:4,xp:20}
];

/* ---------- 7. DICIONÁRIO ---------- */
const DICIONARIO=`Ação|Uma parte de uma empresa.
Reserva|No jogo, dinheiro separado que rende um pouco todo dia e não corre o risco das ações.
Agressão|Quando alguém aceita o preço do outro lado na hora, sem esperar.
Alavancagem|Operar com mais dinheiro do que você tem. Aumenta o ganho e a perda. No jogo não existe.
Alvo (gain)|Preço combinado pra sair com lucro.
Ativo|Qualquer coisa que dá pra comprar na bolsa: ação, fundo, cesta.
B3|O nome da bolsa de valores do Brasil.
Balanço|Relatório que a empresa mostra a cada três meses com receita, lucro e dívida.
Bandas|Linhas em volta do preço que abrem quando ele agita e fecham quando acalma.
Corpo da vela|A parte grossa da vela, entre a abertura e o fechamento.
Boato|Informação sem fonte. Mexe no preço e quase sempre volta.
Bolha|Quando o preço sobe muito além do valor, só na empolgação. Uma hora estoura.
Vela (candle)|Desenho que mostra abertura, fechamento, máxima e mínima de um período.
Carteira|O conjunto de tudo que você tem na bolsa.
Cesta de ações (ETF)|Um código só que junta várias empresas.
Circuit breaker|Pausa automática da bolsa quando ela cai demais num dia.
Corretagem|O que a corretora cobra por ordem.
Corretora|Empresa que leva suas ordens até a bolsa.
Cota|Uma parte de um fundo.
CVM|O xerife do mercado: fiscaliza empresas, fundos e corretoras.
DARF|O boleto usado pra pagar imposto ao governo federal.
Day trade|Compra e venda da mesma ação no mesmo dia.
Dividendo|Parte do lucro que a empresa reparte com os sócios.
Dividendo do ano (yield)|Quanto a empresa pagou em um ano comparado ao preço da ação.
Diversificar|Espalhar o dinheiro por empresas e setores diferentes.
Emolumentos|Tarifas pequenas cobradas pela bolsa em cada ordem.
Fracionário|Mercado onde dá pra comprar de 1 em 1 ação.
Fundo imobiliário|Fundo dono de imóveis que reparte os aluguéis.
Gap|Pulo no preço entre o fechamento de um dia e a abertura do outro.
IFR|Indicador de 0 a 100 que mede se o preço subiu ou caiu rápido demais.
Índice|Um número que resume a bolsa inteira. No jogo é o Índice Geral.
IPO|A estreia de uma empresa na bolsa.
Juro sobre juro|Ganhar em cima do que já ganhou.
Imposto de Renda|Cobrado sobre o lucro das vendas. Também chamado de Leão.
Liquidez|Facilidade de comprar e vender rápido sem mexer muito no preço.
Máxima e mínima|O maior e o menor preço do período.
Média móvel|Linha que suaviza o preço e mostra a direção.
Mercado de lado|Quando o preço vai e volta sem sair do lugar.
Ordem a mercado|Comprar ou vender agora, pelo preço do momento.
Ordem limitada|Comprar ou vender só no preço que você escolheu.
Overtrade|Operar demais, geralmente por ansiedade.
P/L|Preço dividido pelo lucro por ação. Ajuda a ver se está caro.
Patrimônio|Tudo que você tem: dinheiro parado mais o valor das ações.
Pavio|Traço fino da vela: até onde o preço foi antes de voltar.
Prejuízo|Quando a venda sai por menos do que você pagou.
Preço médio|A média do que você pagou somando todas as compras.
Pregão|O horário em que a bolsa está aberta.
Receita|Tudo que a empresa recebe com as vendas.
Reserva de emergência|Dinheiro guardado e fácil de sacar, pra imprevistos.
Resistência|O teto do preço.
Risco e retorno|Comparação entre quanto pode perder e quanto pode ganhar.
Setor|Grupo de empresas do mesmo ramo.
Stop|Preço combinado pra sair e limitar a perda.
Stop móvel|Stop que vai subindo junto com o preço.
Suporte|O chão do preço.
Swing trade|Operação que dura dias ou semanas.
Tendência|A direção geral do preço.
Ticker (código)|O apelido da ação na bolsa, como PQTA3.
Valorização|Quando o preço sobe depois que você comprou.
Venda a descoberto|Vender sem ter a ação e comprar depois, ganhando se o preço cair. No jogo é o botão Vender. Risco alto.
Volatilidade (agito)|O tamanho do sobe e desce.
Volume|Quanto foi negociado no período.`.split('\n').map(l=>l.split('|'));

/* ---------- 8. DICAS SOLTAS ---------- */
const DICAS=['Olhe o gráfico diário antes de chegar perto.','Defina o stop antes de pensar no lucro.','Empresa boa a preço ruim é compra ruim.','Quatro bancos não é diversificar.','Se está nervoso, a posição está grande demais.','Quem opera menos paga menos custo.','Notícia boa em ação que já subiu muito pode virar queda.','Anote por que você comprou. Seu eu de amanhã agradece.','Dinheiro parado também é uma posição.','Perdeu três seguidas? Uma pausa vale mais que a quarta.','O preço baixo não quer dizer barato.','Boato sobe rápido e costuma devolver tudo.','Arrisque por operação só uma parte pequena do que tem.','Topo mais alto e fundo mais alto: escada subindo.'];

/* ---------- 9. ADVERSÁRIOS SIMULADOS: apelidos no jeito da internet ---------- */
const NICK={
 bicho:['capivara','tubarao','onca','lobo','urubu','gaviao','jacare','tatu','macaco','pinguim','coruja','touro','urso','siri','bagre','gato','pitbull','calango','galo','formiga'],
 lugar:['catarina','gaucho','amazonense','baiano','mineiro','paulista','carioca','pernambucano','cearense','paraense','goiano','manezinho','potiguar','capixaba','paranaense','maranhense','portuga','argentino','chileno','uruguaio','mexicano','italiano'],
 uf:['sc','rs','pr','sp','rj','mg','ba','am','pa','ce','pe','go','df','es'],
 meme:['pastel_de_vento','sextou','xique_bacana','pao_na_chapa','tankou','gratidao','seu_boleto','cade_o_lucro','so_o_pix','confia','vai_dar_bom','deu_ruim','fe_nas_malucas','boleto_eterno','farofa','miojo','cafe_sem_acucar','sem_sinal','modo_aviao','hoje_nao','nem_ligo','o_brabo','suco_de_uva','pudim','gambiarra'],
 adj:['brabo','sinistro','zika','maluco','sossegado','sonolento','nervoso','raiz','lendario','perdido','zen','turbo','tranquilo','teimoso','cabuloso','discreto'],
 nome:['leo','bia','gui','duda','rafa','ju','vini','nanda','caio','lary','thi','mari','pedrin','gabs','luan','manu','dudu','isa','kaique','tati','jow','fer','wesley','camis'],
 coisa:['trader','invest','gamer','da_bolsa','do_grau','na_moral','br','oficial','_77','07','stocks','x','zz','jr','pro','666']
};
function fazNick(r){const p=k=>NICK[k][Math.floor(r()*NICK[k].length)],n=()=>['',String(Math.floor(r()*99)),String(1980+Math.floor(r()*32)),String(Math.floor(r()*999)).padStart(3,'0')][Math.floor(r()*4)],C=s=>s[0].toUpperCase()+s.slice(1),S=()=>['_','.',''][Math.floor(r()*3)],x=Math.floor(r()*13);
  const s=[()=>p('bicho')+S()+p('uf')+n(),()=>C(p('bicho'))+C(p('adj'))+n(),()=>p('meme')+n(),()=>p('nome')+S()+p('coisa'),()=>p('lugar')+S()+p('adj')+n(),()=>'xX_'+C(p('bicho'))+'_Xx',()=>p('nome')+n()+S()+p('uf'),()=>C(p('lugar'))+n(),()=>p('bicho')+'_'+p('lugar'),()=>p('nome')+'zin'+n(),()=>p('meme'),()=>C(p('nome'))+C(p('adj')),()=>p('adj')+S()+p('uf')+n()][x]();return s.slice(0,18).replace(/[_.]+$/,'');}
