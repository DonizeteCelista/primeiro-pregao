/* =====================================================================
   DADOS-EMPRESAS.JS  —  todas as empresas (100% inventadas)
   Cada linha: CÓDIGO|Nome|preço inicial|agito 1-5|saúde 1-5|dividendo % ao ano|o que faz
   Pra criar uma empresa nova, copie uma linha, mude os dados e coloque
   sempre NO FIM da lista do setor FINAL ("novas"), pra não bagunçar
   os preços de quem já está jogando.
   ===================================================================== */
const SETORES = {
  comida:['Comida e bebida','#e2703a'], banco:['Bancos e dinheiro','#3d7dd8'], energia:['Energia','#e0a100'],
  loja:['Lojas','#d2477f'], saude:['Saúde','#2fa79b'], tec:['Tecnologia','#7a5fd0'], mina:['Minério e metal','#8a6a52'],
  transp:['Transporte','#4a90a8'], obra:['Construção','#b5762f'], campo:['Campo','#5f9a3c'], diversao:['Diversão e viagem','#c4528f'],
  agua:['Água e limpeza','#2f8fc4'], industria:['Fábricas','#6b7a90'], fii:['Fundos imobiliários','#a0693f'], etf:['Cestas de ações','#5b6fd6'], novas:['Novatas','#d1542f']
};
const EMPRESAS_TXT = {
comida:`PQTA3|Pão Quentinho|8.40|2|4|5.2|Rede de padarias de bairro, com 900 lojas e pão saindo toda hora.
GRPA3|Guaraná do Pajé|14.70|2|5|4.8|Refrigerantes e sucos de frutas brasileiras.
KBUR4|Kabum Burger|5.90|4|2|0|Lanchonetes com hambúrguer gigante. Cresce rápido, mas deve bastante.
CFZN3|Cafezin|22.10|3|4|3.1|Café torrado e cápsulas. Sofre quando a safra é ruim.
MASS3|Massa da Nonna|11.30|2|4|5.9|Macarrão, biscoito e farinha em quase todo mercadinho.
SRVT4|Sorvetão|3.85|4|3|1.2|Sorveterias. Vende muito no calor e pouco no frio.
CHUR3|Churrascada|27.60|3|3|4.4|Frigorífico que vende carne pro Brasil e pra fora.
DOCI3|Doçura Doces|6.70|3|3|2.6|Chocolates e balas. O melhor mês é o da Páscoa.
QJOM4|Queijo Mineirim|9.95|2|4|4.9|Laticínios: queijo, requeijão e doce de leite.`,
banco:`BPRQ4|Banco Porquinho|18.90|2|5|7.1|O maior banco do país. Lucra bem até quando a economia vai mal.
COFR3|Cofre Forte|32.40|2|5|6.4|Banco antigo e conservador, famoso por pagar dividendos.
PGOU3|Pagou Tá Pago|7.20|4|3|0|Maquininhas de cartão pra pequenos comércios.
MOED4|Moeda Viva|12.60|3|4|3.8|Banco digital sem agência, com muito cliente jovem.
SGRO3|Seguro Morreu de Velho|24.80|2|5|6.8|Seguro de carro, casa e celular.
EMPT4|Empresta Fácil|4.10|5|2|0|Empréstimo pelo celular. Ganha muito e leva muito calote.
CAPT3|Capital da Vila|15.30|3|4|5.0|Cooperativa que virou banco regional.
CTAM3|Cartão Amigo|10.15|3|3|2.9|Cartões de loja e crediário.`,
energia:`LUZZ3|Luz do Sertão|29.70|1|5|8.6|Linhas que levam energia. Receita certa por contrato.
VENT3|Ventania|13.80|3|4|2.2|Parques de energia do vento no Nordeste.
SOLA3|Solzão|6.35|4|3|0|Placas solares pra casas e fazendas.
PETL4|Petroleiro|36.20|3|4|9.4|Petróleo e gasolina. Dança conforme o preço do barril.
BIOC3|Biocana|8.75|3|3|3.6|Etanol e açúcar feitos de cana.
USGR3|Usina Grande|21.50|2|5|7.3|Hidrelétricas. Sofre em ano de seca.
GASB3|Gás do Bairro|16.40|2|4|6.6|Botijão e gás encanado.
POST3|Posto Estrada|9.30|3|3|4.1|Postos de combustível nas rodovias.`,
loja:`BRUX3|Lojas Bruxinha|2.95|5|2|0|Vende de tudo pela internet. Tem muito cliente e pouco lucro.
CHNL3|Chinelada|11.90|2|4|5.4|Chinelos vendidos em 90 países.
RPAS3|Roupa Nova|7.60|4|3|1.8|Moda barata em shoppings.
BMIM4|Pet Center Amigo|5.25|4|3|0|Pet shops e banho e tosa.
MDAO3|Mercadão|19.20|2|4|3.9|Supermercados e atacarejo.
FARM3|Farmácia da Esquina|26.30|2|5|2.4|Farmácias em toda esquina, literalmente.
BRNQ3|Brinquedolândia|4.60|4|2|0|Brinquedos. Vive de Dia das Crianças e Natal.
CSAR4|Casa Arrumada|8.05|3|3|2.2|Móveis e decoração.
TENS3|Tênis Voador|17.45|3|4|2.8|Calçados esportivos.`,
saude:`HBEM3|Hospital Bem-Estar|23.70|3|4|2.1|Hospitais e planos de saúde.
VACI3|Vacinou|12.20|4|4|1.0|Laboratório que cria vacinas. Depende de aprovações.
DENT3|Sorrisão|9.60|2|5|6.2|Planos de dentista baratinhos, com poucos custos.
EXAM3|Exame em Dia|14.10|2|4|4.0|Laboratórios de exame de sangue e imagem.
GENE4|Genérico Bom|6.85|3|4|2.7|Remédios genéricos.
OCLS3|Olho Vivo Óculos|7.95|3|3|1.9|Óticas e lentes.
VOVO3|Vovô Feliz|10.70|3|4|1.5|Casas de repouso e cuidadores.`,
tec:`APPZ3|Appzão|16.80|5|3|0|Cria aplicativos que viram febre, às vezes por pouco tempo.
NUVM3|Nuvem Nove|28.50|4|4|0|Guarda dados de empresas na internet.
ROBO3|Robô Camarada|13.40|5|3|0|Robôs que ajudam em fábricas e hospitais.
CHIP3|Chipada|20.60|4|4|0.8|Peças pra celulares e computadores.
JOGS3|Joguinhos S.A.|5.55|5|3|0|Estúdio de jogos de celular.
SENH3|Senha Forte|18.10|3|4|0.9|Segurança digital pra bancos e lojas.
FBTL4|Fibra Total|9.15|3|3|3.3|Internet de fibra em cidades do interior.
DRON3|Dronada|3.40|5|2|0|Entrega por drone. Promete muito, lucra pouco.
SOFT4|Sistema Redondo|24.20|3|5|1.7|Programas de gestão pra empresas.`,
mina:`FERR3|Ferro Velho Chico|34.90|3|4|8.8|Minério de ferro vendido pro mundo todo.
OFIN4|Ouro Fino|19.80|3|4|3.0|Mina de ouro. Costuma subir quando há medo no mercado.
ACOO3|Aço Bruto|12.90|4|3|4.7|Aço pra carros e prédios.
COBR3|Cobre Bom|8.20|4|3|2.0|Cobre usado em fios e carros elétricos.
LITI3|Lítio do Vale|6.10|5|3|0|Lítio pra baterias. Promessa grande, preço nervoso.
PEDR3|Pedreira Real|10.35|3|3|4.2|Brita, areia e mármore.
ALUM4|Latinha|7.40|3|4|3.9|Alumínio reciclado.`,
transp:`BUSA3|Busão Expresso|5.70|3|3|2.5|Ônibus de viagem.
AVIA4|Asa Dura|4.35|5|1|0|Companhia aérea endividada. Sobe e desce sem apertar o cinto.
TREM3|Trem Bão|17.90|2|5|4.5|Trens que levam grãos e minério até o porto.
FRET3|Frete Certo|8.90|3|3|2.8|Caminhões e entregas.
BIKE3|Pedalada|3.10|5|2|0|Bicicletas e patinetes de aluguel.
CARR3|Aluga Aí|25.60|3|4|2.3|Aluguel de carros.
PSUL4|Porto do Sul|21.10|2|4|5.1|Terminais de contêiner no litoral.
PEDG3|Pedágio Tranquilo|13.20|2|4|6.0|Administra rodovias com pedágio.`,
obra:`TIJO3|Tijolo Firme|11.60|4|3|3.5|Constrói prédios pra classe média.
LARR3|Lar Doce Lar|7.10|4|4|3.0|Casas populares.
CIMT3|Cimentão|16.10|3|4|4.6|Cimento e argamassa.
TNTA3|Tinta Fresca|9.40|3|4|3.7|Tintas pra parede.
ELEV3|Sobe e Desce Elevadores|22.90|2|5|4.3|Elevadores e manutenção. Contratos longos.
PONT4|Pontes & Cia|4.80|5|2|0|Grandes obras. Depende de contratos do governo.
LOTE3|Lote Bom|6.40|4|3|2.1|Loteamentos em cidades médias.`,
campo:`SJDR3|Soja Dourada|18.30|3|4|5.5|Fazendas de soja e milho.
LARJ3|Laranjal|7.80|3|3|3.4|Suco de laranja pra exportação.
TRAT4|Tratorzão|15.70|3|4|3.8|Tratores e colheitadeiras.
ADUB3|Adubo Forte|10.05|4|3|3.2|Fertilizantes. Importa muito, então o dólar pesa.
CACA3|Cacau do Sul da Bahia|12.40|4|4|2.0|Cacau fino pra chocolate.
PEIX3|Peixe Fresco|5.05|4|3|1.4|Criação de tilápia.
OVOS3|Ovo de Ouro|8.60|2|4|5.8|Ovos e frango.
MADR4|Madeira de Lei|20.30|2|4|5.2|Papel e celulose de floresta plantada.`,
diversao:`PRAI3|Praia o Ano Todo|9.70|4|3|1.1|Resorts no litoral.
PIPO3|Pipoca Cine|3.65|5|2|0|Cinemas. Depende de filme bom.
CRUZ4|Navegar é Preciso|6.95|5|2|0|Cruzeiros marítimos.
PARK3|Parque da Alegria|14.90|3|4|2.6|Parques de diversão.
FEST3|Festança|5.40|4|3|1.0|Shows e festivais.
ACAD3|Academia Suou|11.10|3|4|1.6|Academias de baixo custo.
TURI3|Mochilão|7.25|4|3|0.7|Agência de viagens pela internet.
CERV3|Boteco Bom|13.60|2|5|5.6|Cerveja e petisco. O pessoal não deixa de tomar.`,
agua:`AGUA3|Água Limpa|26.80|1|5|6.9|Água e esgoto pra 20 milhões de pessoas.
RIOS4|Rio Claro Saneamento|15.90|2|4|7.2|Saneamento no interior.
LIXO3|Lixo Zero|10.90|3|4|2.9|Coleta e reciclagem.
PISC3|Piscinão|4.25|4|3|1.3|Piscinas e tratamento de água.
SABO3|Sabão & Espuma|12.75|2|4|5.0|Produtos de limpeza.`,
industria:`PARA3|Parafuso Solto|8.35|3|3|3.6|Peças pra máquinas.
MOTR3|Motorzão|38.40|2|5|2.7|Motores elétricos vendidos pro mundo inteiro. Queridinha da bolsa.
AVOA3|Avoador|29.10|4|4|1.2|Fabrica aviões pequenos.
PLBO4|Plástico Bolha|5.80|3|3|3.1|Embalagens.
GELA3|Geladeira Boa|9.05|4|3|2.4|Eletrodomésticos.
VIOL3|Viola Caipira|4.70|3|3|1.9|Instrumentos musicais.
BATE3|Batucada|6.55|4|3|1.5|Baterias, pratos e percussão.
PAPL3|Caderno Novo|7.70|2|4|4.6|Material escolar.`,
fii:`XOPI11|Fundo Shopping Alegria|10.20|1|4|9.6|Dono de pedaços de shoppings. Paga aluguel todo mês.
GALP11|Fundo Galpão|9.80|1|5|10.1|Galpões alugados pra lojas da internet.
ESCR11|Fundo Escritório|7.90|2|3|10.8|Prédios de escritório nas capitais.
HOTL11|Fundo Hotelaria|6.60|2|3|9.2|Hotéis de praia e de negócios.
FAZN11|Fundo Fazenda|11.40|1|4|11.0|Terras alugadas pra agricultores.
MCAD11|Fundo Mercadinho|8.70|1|4|9.9|Imóveis alugados pra supermercados.
UNIV11|Fundo Faculdade|5.30|2|2|11.6|Prédios de universidades. Um inquilino só: cuidado.
PAPE11|Fundo Papel|9.95|1|4|12.0|Não tem prédio: empresta dinheiro pro setor imobiliário.
LAGE11|Fundo Laje Cheia|12.60|2|4|9.0|Lajes comerciais de alto padrão.
AGNC11|Fundo Agências|7.20|2|3|11.2|Agências de banco alugadas.`,
etf:`GERL11|Cesta Geral|10.00|1|4|0|Uma parte de todas as grandes empresas de uma vez. Acompanha o Índice Geral.
DIVI11|Cesta Dividendos|12.50|1|5|6.5|Só empresas que pagam bons dividendos.
TECC11|Cesta Tecnologia|8.80|3|3|0|Cesta de empresas de tecnologia.
PEQN11|Cesta Pequenas|6.90|3|3|0|Empresas menores, com mais chance de crescer e de sofrer.
OURX11|Cesta Ouro|14.30|2|3|0|Acompanha o ouro. Costuma andar ao contrário da bolsa.
VERD11|Cesta Verde|9.40|2|4|1.5|Empresas que cuidam do meio ambiente.`,
novas:``
};
/* "beta" = o quanto cada setor segue o mercado */
const BETA={comida:.7,banco:1.05,energia:.7,loja:1.3,saude:.8,tec:1.4,mina:1.1,transp:1.1,obra:1.2,campo:.8,diversao:1.2,agua:.5,industria:1,fii:.25,etf:1,novas:1.2};
const ATIVOS=[{id:0,cod:'IGER',nome:'Índice Geral',setor:'etf',preco:100,risco:0,saude:3,div:0,beta:1,desc:'O termômetro da bolsa: mostra se a maioria das empresas está subindo ou caindo.',indice:true}];
function montarAtivos(){
  ATIVOS.length=1;
  for(const s in EMPRESAS_TXT) for(const l of EMPRESAS_TXT[s].split('\n')){ if(!l.trim())continue;
    const [cod,nome,preco,risco,saude,div,desc]=l.split('|');
    ATIVOS.push({id:ATIVOS.length,cod,nome,setor:s,preco:+preco,risco:+risco,saude:+saude,div:+div,desc,beta:cod=='OURX11'||cod=='OFIN4'?-.25:cod=='TECC11'?1.35:BETA[s]});
  }
}
montarAtivos();
