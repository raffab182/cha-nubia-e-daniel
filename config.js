/**
 * ============================================================================
 *  CONFIGURAÇÃO DO CONVITE — CHÁ DE CASA NOVA (NUBIA & DANIEL)
 * ============================================================================
 *  Edite apenas este arquivo para personalizar datas, endereço, WhatsApp,
 *  chave Pix, lista de presentes e fotos do álbum.
 * ============================================================================
 */

window.CONVITE_CONFIG = {
  // 1. INFORMAÇÕES DOS ANFITRIÕES E TEXTOS PRINCIPAIS
  anfitrioes: {
    nomes: "Nubia & Daniel",
    nomesCurto: "N & D",
    tituloEvento: "Chá de Casa Nova",
    fraseCapa:
      "Sua presença tornará nosso momento ainda mais especial!",
    boasVindasTitulo: "Venha celebrar conosco a nossa casa nova!",
    boasVindasTexto:
      "Estamos muito felizes em dar esse passo tão importante em nossas vidas e queremos compartilhar essa alegria com vocês! Venha celebrar conosco a nossa casa nova — sua presença tornará nosso momento ainda mais especial!",
    assinatura: "Com todo carinho, Nubia & Daniel",
    imagemCapa: "assets/images/hero.jpg",
  },

  // 2. DATA E HORÁRIO DO EVENTO
  // Formato ISO: "AAAA-MM-DDTHH:MM:SS-03:00" (horário de Brasília)
  evento: {
    dataISO: "2027-02-06T14:00:00-03:00",
    duracaoHoras: 8,
    dataTexto: "Sábado, 06 de Fevereiro de 2027",
    horario: "14:00 às 22:00",
    dataLimiteConfirmacao: "30 de Janeiro",
    dicaTraje: "Venha leve e à vontade — o mais importante é celebrar juntinho!",
    oQueVaiTer: "Muita alegria, comidinhas gostosas, boa conversa e celebração no Salão de Festa 1.",
  },

  // 3. LOCAL DO EVENTO
  // Dica de privacidade: como o GitHub Pages gratuito é público, se preferir
  // não expor o número exato, ative `ocultarEnderecoExato: true`.
  local: {
    nome: "Salão de Festa 1",
    enderecoLinha1: "Av. Condessa Elisabeth de Robiano, 6000 — Salão de festa 1",
    bairroCidade: "Penha • São Paulo - SP (CEP 03704-000)",
    pontoReferencia: "Ao chegar na portaria, informe que veio para o Chá de Casa Nova de Nubia & Daniel no Salão de festa 1.",
    ocultarEnderecoExato: false,
    // Links diretos para abrir a rota no Google Maps e no Waze
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Av.+Condessa+Elisabeth+de+Robiano,+6000+-+Penha,+Sao+Paulo+-+SP",
    wazeUrl:
      "https://waze.com/ul?q=Av.%20Condessa%20Elisabeth%20de%20Robiano%2C%206000%20Sao%20Paulo%20SP&navigate=yes",
  },

  // 4. WHATSAPP PARA CONFIRMAÇÃO DE PRESENÇA E PRESENTES
  // Use apenas números com DDI (55) + DDD + número. Ex: "5511987654321"
  whatsapp: {
    numero: "5511984952005",
    ehExemplo: false,
  },

  // 5. ÁREA PIX
  // A chave pode ser: telefone (+5511999999999), e-mail, CPF (só dígitos) ou chave aleatória.
  pix: {
    chave: "danielpontofacil@gmail.com",
    tipoChave: "E-mail",
    titular: "Nubia e Daniel", // Sem acentos preferencialmente (padrão dos bancos)
    cidade: "SAO PAULO",       // Cidade sem acentos, até 15 caracteres
    descricao: "Cha de Casa Nova",
    valoresSugeridos: [50, 100, 150, 200],
    ehExemplo: false,
  },

  // 6. ÁLBUM DE FOTOS DO CASAL (fallback caso abra index.html direto sem servidor;
  // a lista principal fica em data/fotos.json e pode ser editada em admin.html)
  fotos: [
    {
      id: "casal-1",
      src: "assets/images/casal-1.jpg",
      etiqueta: "Juntinhos",
      legenda: "De mãos dadas construindo nossos sonhos e nossa história",
      foco: "center 35%",
    },
    {
      id: "casal-2",
      src: "assets/images/casal-2.jpg",
      etiqueta: "Muitas risadas",
      legenda: "Que na casa nova nunca falte esse sorriso e essa leveza",
      foco: "center 28%",
    },
    {
      id: "casal-3",
      src: "assets/images/casal-3.jpg",
      etiqueta: "Gramado",
      legenda: "Colecionando memórias e lugares especiais pelo caminho",
      foco: "center 22%",
    },
    {
      id: "casal-4",
      src: "assets/images/casal-4.jpg",
      etiqueta: "Um brinde",
      legenda: "Celebrando cada conquista — e agora o nosso novo lar!",
      foco: "center 26%",
    },
    {
      id: "casal-5",
      src: "assets/images/casal-5.jpg",
      etiqueta: "Aventura a dois",
      legenda: "Parceria de verdade em todas as estradas da vida",
      foco: "center 25%",
    },
    {
      id: "casal-6",
      src: "assets/images/casal-6.jpg",
      etiqueta: "Novo horizonte",
      legenda: "Olhando juntos para o capítulo mais lindo das nossas vidas",
      foco: "center 45%",
    },
  ],

  // 7. LISTA DE PRESENTES (fallback caso abra index.html direto sem servidor;
  // a lista principal fica em data/presentes.json e pode ser editada em admin.html)
  presentes: [
    {
      "id": "aparelho-jantar-rustico-tramontina",
      "nome": "Aparelho de Jantar Rústico Marrom Tramontina",
      "categoria": "Mesa Posta",
      "icone": "utensils",
      "descricao": "Jogo de pratos rasos, fundos e de sobremesa em tom marrom rústico (kits de R$ 77,90 a R$ 137,90).",
      "valorSugerido": 137.9,
      "linkLoja": "https://s.shopee.com.br/7KhMLBsFxU?share_channel_code=1",
      "imagem": "",
      "reservado": false
    },
    {
      "id": "assadeiras-marinex-6-pecas",
      "nome": "Conjunto de Assadeiras Marinex com Tampa (6 peças)",
      "categoria": "Cozinha",
      "icone": "jar",
      "descricao": "Conjunto de assadeiras em vidro Marinex com tampa plástica (6 peças).",
      "valorSugerido": 123.41,
      "linkLoja": "https://br.shp.ee/eJQfG7JQ",
      "imagem": "assets/images/presentes/assadeiras-marinex-6-pecas.jpg",
      "reservado": false
    },
    {
      "id": "panela-pressao-45l-antiaderente",
      "nome": "Panela de Pressão 4,5L Antiaderente Teflon",
      "categoria": "Cozinha",
      "icone": "pot",
      "descricao": "Panela de pressão 4,5 litros com fechamento externo, antiaderente e cozimento rápido.",
      "valorSugerido": 134.7,
      "linkLoja": "https://br.shp.ee/gbs1Qd97",
      "imagem": "assets/images/presentes/panela-pressao-45l-antiaderente.jpg",
      "reservado": false
    },
    {
      "id": "chaleira-eletrica-inox-vidro-18l",
      "nome": "Chaleira Elétrica Inox e Vidro 1,8L",
      "categoria": "Eletrodomésticos",
      "icone": "kettle",
      "descricao": "Chaleira elétrica 1,8 litros em aço inox e vidro para ferver água rapidinho.",
      "valorSugerido": 36.9,
      "linkLoja": "https://br.shp.ee/tnwUFbzF",
      "imagem": "assets/images/presentes/chaleira-eletrica-inox-vidro-18l.jpg",
      "reservado": false
    },
    {
      "id": "batedeira-planetaria-britania-500w",
      "nome": "Batedeira Planetária Britânia 500W (12 Velocidades)",
      "categoria": "Eletrodomésticos",
      "icone": "sparkle",
      "descricao": "Batedeira planetária Britânia BBPE01 com 500W de potência e 12 velocidades.",
      "valorSugerido": 275.41,
      "linkLoja": "https://br.shp.ee/vfE9w7kB",
      "imagem": "assets/images/presentes/batedeira-planetaria-britania-500w.jpg",
      "reservado": false
    },
    {
      "id": "mixer-3-em-1-electrolux-600w",
      "nome": "Mixer 3 em 1 Electrolux Cinza 600W (Inox)",
      "categoria": "Eletrodomésticos",
      "icone": "sparkle",
      "descricao": "Mixer 3 em 1 Electrolux EIB20 com haste em aço inox e tecnologia TruFlow.",
      "valorSugerido": 218.41,
      "linkLoja": "https://br.shp.ee/XM3Cr1xS",
      "imagem": "assets/images/presentes/mixer-3-em-1-electrolux-600w.jpg",
      "reservado": false
    },
    {
      "id": "multiprocessador-britania-3-em-1",
      "nome": "Multiprocessador Britânia 3 em 1 Preto",
      "categoria": "Eletrodomésticos",
      "icone": "sparkle",
      "descricao": "Multiprocessador Britânia BMP900C 3 em 1 na cor preta.",
      "valorSugerido": 191.24,
      "linkLoja": "https://br.shp.ee/yKwum8FY",
      "imagem": "assets/images/presentes/multiprocessador-britania-3-em-1.jpg",
      "reservado": false
    },
    {
      "id": "sanduicheira-grill-britania-750w",
      "nome": "Sanduicheira e Grill Britânia Antiaderente 750W",
      "categoria": "Eletrodomésticos",
      "icone": "coffee",
      "descricao": "Sanduicheira e grill Britânia BGR25A com chapas antiaderentes de 750W.",
      "valorSugerido": 69.9,
      "linkLoja": "https://br.shp.ee/irm3gu55",
      "imagem": "assets/images/presentes/sanduicheira-grill-britania-750w.jpg",
      "reservado": false
    },
    {
      "id": "aspirador-portatil-gaabor-2-em-1",
      "nome": "Aspirador de Pó Portátil 2 em 1 Gaabor",
      "categoria": "Eletrodomésticos",
      "icone": "sparkle",
      "descricao": "Aspirador de pó portátil 2 em 1 com fio, haste vertical e sucção forte de 16000Pa.",
      "valorSugerido": 151.05,
      "linkLoja": "https://br.shp.ee/ApDjaxQW",
      "imagem": "assets/images/presentes/aspirador-portatil-gaabor-2-em-1.jpg",
      "reservado": false
    },
    {
      "id": "kit-3-assadeiras-opaline-marinex",
      "nome": "Kit 3 Assadeiras Opaline Marinex (Nadir)",
      "categoria": "Cozinha",
      "icone": "jar",
      "descricao": "Conjunto com 3 assadeiras Opaline Marinex da Nadir.",
      "valorSugerido": 53.9,
      "linkLoja": "https://br.shp.ee/EgtFhWcr",
      "imagem": "assets/images/presentes/kit-3-assadeiras-opaline-marinex.jpg",
      "reservado": false
    },
    {
      "id": "kit-formas-assadeiras-antiaderentes",
      "nome": "Kit Formas e Assadeiras Antiaderentes",
      "categoria": "Cozinha",
      "icone": "pot",
      "descricao": "Kit de formas antiaderentes para torta, bolo, pão e carnes.",
      "valorSugerido": 59.9,
      "linkLoja": "https://br.shp.ee/fRswkJyg",
      "imagem": "assets/images/presentes/kit-formas-assadeiras-antiaderentes.jpg",
      "reservado": false
    },
    {
      "id": "jogo-facas-tramontina-plenus-cepo",
      "nome": "Jogo de Facas Inox Tramontina com Cepo de Madeira",
      "categoria": "Cozinha",
      "icone": "utensils",
      "descricao": "Jogo de facas Tramontina Plenus preto com cepo de madeira (kits de R$ 44,89 a R$ 65,89).",
      "valorSugerido": 65.89,
      "linkLoja": "https://br.shp.ee/bBBvmtvM",
      "imagem": "assets/images/presentes/jogo-facas-tramontina-plenus-cepo.jpg",
      "reservado": false
    },
    {
      "id": "kit-2-tabuas-churrasco-madeira",
      "nome": "Kit 2 Tábuas de Churrasco em Madeira",
      "categoria": "Cozinha",
      "icone": "board",
      "descricao": "Kit com 2 tábuas de madeira ideais para cortar e servir carnes e petiscos.",
      "valorSugerido": 59.9,
      "linkLoja": "https://br.shp.ee/QhEMjaW3",
      "imagem": "assets/images/presentes/kit-2-tabuas-churrasco-madeira.jpg",
      "reservado": false
    },
    {
      "id": "jogo-10-colheres-silicone-inox",
      "nome": "Jogo 10 Colheres e Utensílios de Silicone Cabo Inox",
      "categoria": "Cozinha",
      "icone": "utensils",
      "descricao": "Kit com 10 utensílios de cozinha em silicone com cabo de aço inox.",
      "valorSugerido": 44.99,
      "linkLoja": "https://br.shp.ee/ovCdp1uw",
      "imagem": "assets/images/presentes/jogo-10-colheres-silicone-inox.jpg",
      "reservado": false
    },
    {
      "id": "kit-5-pecas-inox-cozinha",
      "nome": "Kit 5 Peças Inox (Amassador, Descascador, Espremedor e Ralador)",
      "categoria": "Cozinha",
      "icone": "utensils",
      "descricao": "Conjunto em aço inox com amassador de batata e alho, descascador, espremedor de limão e ralador 4 faces.",
      "valorSugerido": 47.9,
      "linkLoja": "https://br.shp.ee/QibZ4TKC",
      "imagem": "assets/images/presentes/kit-5-pecas-inox-cozinha.jpg",
      "reservado": false
    },
    {
      "id": "kit-4-tigelas-bowl-aco-inox",
      "nome": "Kit 4 Tigelas Bowl em Aço Inox com Base Antiderrapante",
      "categoria": "Cozinha",
      "icone": "pot",
      "descricao": "Conjunto com 4 bowls multiuso em inox (500ml, 800ml, 1,7L e 3,6L).",
      "valorSugerido": 28.8,
      "linkLoja": "https://br.shp.ee/RctK2wgV",
      "imagem": "assets/images/presentes/kit-4-tigelas-bowl-aco-inox.jpg",
      "reservado": false
    },
    {
      "id": "escorredor-loucas-preto-duplo-inox",
      "nome": "Escorredor Organizador de Louças Preto Duplo Inox",
      "categoria": "Cozinha",
      "icone": "basket",
      "descricao": "Escorredor de louças em aço inoxidável preto com estante dupla para cozinha.",
      "valorSugerido": 76.8,
      "linkLoja": "https://br.shp.ee/M9zNLr7E",
      "imagem": "assets/images/presentes/escorredor-loucas-preto-duplo-inox.jpg",
      "reservado": false
    },
    {
      "id": "kit-lixeira-pia-4l-dispenser",
      "nome": "Kit Lixeira de Pia 4L + Dispenser Porta Detergente",
      "categoria": "Cozinha",
      "icone": "basket",
      "descricao": "Kit organizador de pia com lixeirinha 4 litros e dispenser para detergente e bucha (R$ 49,99 a R$ 52,90).",
      "valorSugerido": 52.9,
      "linkLoja": "https://br.shp.ee/L6CXBSUy",
      "imagem": "assets/images/presentes/kit-lixeira-pia-4l-dispenser.jpg",
      "reservado": false
    },
    {
      "id": "kit-5-panos-prato-xadrez-algodao",
      "nome": "Kit 5 Panos de Prato Xadrez 100% Algodão",
      "categoria": "Cozinha",
      "icone": "towel",
      "descricao": "Kit com 5 panos de prato 45×65cm 100% algodão macio (xadrez preto, branco ou cinza).",
      "valorSugerido": 36.25,
      "linkLoja": "https://br.shp.ee/bvMKtRMi",
      "imagem": "assets/images/presentes/kit-5-panos-prato-xadrez-algodao.jpg",
      "reservado": false
    },
    {
      "id": "kit-potes-vidro-hermetico-370ml",
      "nome": "Kit Potes de Vidro Hermético 370ml Retangular",
      "categoria": "Cozinha",
      "icone": "jar",
      "descricao": "Kit com 5 ou 10 potes retangulares em vidro hermético de 370ml.",
      "valorSugerido": 49.97,
      "linkLoja": "https://br.shp.ee/M61FeWEV",
      "imagem": "assets/images/presentes/kit-potes-vidro-hermetico-370ml.jpg",
      "reservado": false
    },
    {
      "id": "kit-potes-vidro-borossilicato-640ml",
      "nome": "Kit Potes Herméticos de Vidro Borossilicato 640ml",
      "categoria": "Cozinha",
      "icone": "jar",
      "descricao": "Potes herméticos Watersy de vidro borossilicato 640ml (opções de kits).",
      "valorSugerido": 49.99,
      "linkLoja": "https://br.shp.ee/68akasrm",
      "imagem": "assets/images/presentes/kit-potes-vidro-borossilicato-640ml.jpg",
      "reservado": false
    },
    {
      "id": "kit-porta-temperos-vidro-bambu",
      "nome": "Kit 12/24 Potes Porta Temperos Vidro com Tampa Bambu",
      "categoria": "Cozinha",
      "icone": "jar",
      "descricao": "Potes de vidro herméticos com tampa dosadora de bambu para temperos e condimentos.",
      "valorSugerido": 59.99,
      "linkLoja": "https://br.shp.ee/Hz8DhM27",
      "imagem": "assets/images/presentes/kit-porta-temperos-vidro-bambu.jpg",
      "reservado": false
    },
    {
      "id": "kit-20-potes-hermeticos-organizacao",
      "nome": "Kit 20 Potes Herméticos Organizadores (2,3L, 1,1L e 480ml)",
      "categoria": "Cozinha",
      "icone": "jar",
      "descricao": "Kit completo com 20 potes herméticos em tamanhos variados para organizar a despensa.",
      "valorSugerido": 208.26,
      "linkLoja": "https://br.shp.ee/s6xBUyjU",
      "imagem": "assets/images/presentes/kit-20-potes-hermeticos-organizacao.jpg",
      "reservado": false
    },
    {
      "id": "kit-10-organizadores-acrilico-geladeira",
      "nome": "Kit 10 Organizadores Acrílicos para Geladeira e Despensa",
      "categoria": "Cozinha",
      "icone": "basket",
      "descricao": "Organizadores multiuso em acrílico transparente para geladeira, cozinha e despensa.",
      "valorSugerido": 71.99,
      "linkLoja": "https://br.shp.ee/BWS2AN9n",
      "imagem": "assets/images/presentes/kit-10-organizadores-acrilico-geladeira.jpg",
      "reservado": false
    },
    {
      "id": "kit-6-recipientes-frutas-verduras",
      "nome": "Kit 6 Recipientes para Conservar Frutas e Verduras",
      "categoria": "Cozinha",
      "icone": "leaf",
      "descricao": "Recipientes para separar e conservar frutas e verduras, próprios para geladeira e micro-ondas (R$ 34,49 a R$ 69,00).",
      "valorSugerido": 69.0,
      "linkLoja": "https://br.shp.ee/EQRk2T3D",
      "imagem": "assets/images/presentes/kit-6-recipientes-frutas-verduras.jpg",
      "reservado": false
    },
    {
      "id": "kit-porta-frios-acrilico-empilhavel",
      "nome": "Kit Porta Frios Empilhável em Acrílico Hermético",
      "categoria": "Cozinha",
      "icone": "jar",
      "descricao": "Porta frios resistente em acrílico com compartimentos empilháveis e tampa hermética.",
      "valorSugerido": 26.28,
      "linkLoja": "https://br.shp.ee/gCwarQEY",
      "imagem": "assets/images/presentes/kit-porta-frios-acrilico-empilhavel.jpg",
      "reservado": false
    },
    {
      "id": "aparelho-jantar-16-pecas-preto-tacas",
      "nome": "Aparelho de Jantar 16 Peças Preto com Taças Diamond",
      "categoria": "Mesa Posta",
      "icone": "utensils",
      "descricao": "Conjunto completo Sayonara com pratos rasos, de sobremesa, bowls e taças Diamond.",
      "valorSugerido": 172.31,
      "linkLoja": "https://br.shp.ee/yFvE99sj",
      "imagem": "assets/images/presentes/aparelho-jantar-16-pecas-preto-tacas.jpg",
      "reservado": false
    },
    {
      "id": "kit-24-talheres-inox-belifou",
      "nome": "Kit 24 Talheres em Aço Inoxidável (Prata / Dourado)",
      "categoria": "Mesa Posta",
      "icone": "utensils",
      "descricao": "Jogo completo de 24 talheres em aço inoxidável Belifou (R$ 43,49 a R$ 43,80).",
      "valorSugerido": 43.8,
      "linkLoja": "https://br.shp.ee/vGnqygVd",
      "imagem": "assets/images/presentes/kit-24-talheres-inox-belifou.jpg",
      "reservado": false
    },
    {
      "id": "talheres-churrasco-jumbo-cabo-madeira",
      "nome": "Talheres para Churrasco Jumbo Cabo de Madeira",
      "categoria": "Mesa Posta",
      "icone": "utensils",
      "descricao": "Conjunto de talheres para churrasco Jumbo Wooden com cabo de madeira (estilo Outback).",
      "valorSugerido": 78.98,
      "linkLoja": "https://br.shp.ee/eWNGnoBL",
      "imagem": "assets/images/presentes/talheres-churrasco-jumbo-cabo-madeira.jpg",
      "reservado": false
    },
    {
      "id": "boleira-vidro-com-tampa-32cm",
      "nome": "Boleira de Vidro com Tampa (32cm)",
      "categoria": "Mesa Posta",
      "icone": "coffee",
      "descricao": "Prato com tampa em vidro 32cm para servir bolos e sobremesas com charme.",
      "valorSugerido": 69.99,
      "linkLoja": "https://br.shp.ee/kt9CMcVw",
      "imagem": "assets/images/presentes/boleira-vidro-com-tampa-32cm.jpg",
      "reservado": false
    },
    {
      "id": "conjunto-bowl-tacas-diamond-lyor",
      "nome": "Conjunto Bowl 1L + 4 Taças Diamond Lyor Cristal",
      "categoria": "Mesa Posta",
      "icone": "sparkle",
      "descricao": "Jogo de 5 peças em cristal com fio de ouro (1 bowl 1L + 4 taças 120ml) para sobremesas.",
      "valorSugerido": 79.9,
      "linkLoja": "https://br.shp.ee/7paDPZox",
      "imagem": "assets/images/presentes/conjunto-bowl-tacas-diamond-lyor.jpg",
      "reservado": false
    },
    {
      "id": "kit-6-copos-aurora-canelado",
      "nome": "Kit 6 Copos Aurora Canelado Transparente",
      "categoria": "Mesa Posta",
      "icone": "coffee",
      "descricao": "Jogo com 6 copos canelados Versalhes (280ml / 430ml) para sucos e drinks.",
      "valorSugerido": 32.77,
      "linkLoja": "https://br.shp.ee/ReYSPrho",
      "imagem": "assets/images/presentes/kit-6-copos-aurora-canelado.jpg",
      "reservado": false
    },
    {
      "id": "jarra-vidro-borossilicato-11l-tampa-inox",
      "nome": "Jarra de Vidro Borossilicato 1,1L com Tampa Inox",
      "categoria": "Mesa Posta",
      "icone": "kettle",
      "descricao": "Jarra transparente resistente em vidro borossilicato com tampa hermética inox.",
      "valorSugerido": 29.99,
      "linkLoja": "https://br.shp.ee/kbU6LF2W",
      "imagem": "assets/images/presentes/jarra-vidro-borossilicato-11l-tampa-inox.jpg",
      "reservado": false
    },
    {
      "id": "conjunto-2-jarras-vidro-suica-1l",
      "nome": "Conjunto 2 Jarras de Vidro Suíça 1L com Tampa",
      "categoria": "Mesa Posta",
      "icone": "kettle",
      "descricao": "Jarras resistentes de 1 litro em vidro com tampa para servir água e sucos.",
      "valorSugerido": 20.99,
      "linkLoja": "https://br.shp.ee/KzSbb5Bz",
      "imagem": "assets/images/presentes/conjunto-2-jarras-vidro-suica-1l.jpg",
      "reservado": false
    },
    {
      "id": "kit-jogo-americano-redondo-sousplat",
      "nome": "Kit 4/6 Peças Jogo Americano Redondo Sousplat",
      "categoria": "Mesa Posta",
      "icone": "utensils",
      "descricao": "Descanso de prato / sousplat redondo para compor a mesa posta.",
      "valorSugerido": 17.48,
      "linkLoja": "https://br.shp.ee/WC9SJTVc",
      "imagem": "assets/images/presentes/kit-jogo-americano-redondo-sousplat.jpg",
      "reservado": false
    },
    {
      "id": "tapete-sala-shaggy-peludo-2x150",
      "nome": "Tapete de Sala Shaggy Peludo (2,00 × 1,50m)",
      "categoria": "Sala & Quarto",
      "icone": "blanket",
      "descricao": "Tapete peludo Shaggy 2,00×1,50m com 4cm de altura para deixar a sala super aconchegante.",
      "valorSugerido": 56.89,
      "linkLoja": "https://br.shp.ee/4CWjnxTB",
      "imagem": "assets/images/presentes/tapete-sala-shaggy-peludo-2x150.jpg",
      "reservado": false
    },
    {
      "id": "kit-4-pecas-cobre-leito-lencol-casal",
      "nome": "Kit 4 Peças Cobre Leito + Jogo de Lençol Casal",
      "categoria": "Sala & Quarto",
      "icone": "bed",
      "descricao": "Kit completo de 4 peças com cobre leito e jogo de lençol casal padrão.",
      "valorSugerido": 59.41,
      "linkLoja": "https://br.shp.ee/6neoFXJN",
      "imagem": "assets/images/presentes/kit-4-pecas-cobre-leito-lencol-casal.jpg",
      "reservado": false
    },
    {
      "id": "jogo-lencol-4-pecas-400-fios-ponto-palito",
      "nome": "Jogo de Lençol 4 Peças Micro Percal 400 Fios Ponto Palito",
      "categoria": "Sala & Quarto",
      "icone": "bed",
      "descricao": "Jogo de lençol 4 peças com elástico e fronhas ponto palito (Casal / Queen / King).",
      "valorSugerido": 68.36,
      "linkLoja": "https://br.shp.ee/onBAU3Hp",
      "imagem": "assets/images/presentes/jogo-lencol-4-pecas-400-fios-ponto-palito.jpg",
      "reservado": false
    },
    {
      "id": "jogo-lencol-liso-elastico-micropercal",
      "nome": "Jogo de Lençol Liso com Elástico e Fronha Micropercal",
      "categoria": "Sala & Quarto",
      "icone": "bed",
      "descricao": "Jogo de lençol micropercal de alta qualidade que não desbota (2 ou 3 peças).",
      "valorSugerido": 29.99,
      "linkLoja": "https://br.shp.ee/oq2HCCrC",
      "imagem": "assets/images/presentes/jogo-lencol-liso-elastico-micropercal.jpg",
      "reservado": false
    },
    {
      "id": "lencol-400-fios-2-fronhas-toque-hotel",
      "nome": "Lençol 400 Fios + 2 Fronhas Toque de Hotel Percal",
      "categoria": "Sala & Quarto",
      "icone": "pillow",
      "descricao": "Lençol em percal 400 fios com toque de hotel acompanhado de 2 fronhas.",
      "valorSugerido": 30.99,
      "linkLoja": "https://br.shp.ee/8pukFemV",
      "imagem": "",
      "reservado": false
    },
    {
      "id": "jogo-4-toalhas-super-grossa-600g",
      "nome": "Jogo de 4 Toalhas Super Grossas 600g (100% Algodão)",
      "categoria": "Banho & Lavanderia",
      "icone": "towel",
      "descricao": "Jogo de 4 toalhas de banho e rosto super macias 100% algodão com gramatura 600g.",
      "valorSugerido": 158.56,
      "linkLoja": "https://br.shp.ee/dZZisCLo",
      "imagem": "assets/images/presentes/jogo-4-toalhas-super-grossa-600g.jpg",
      "reservado": false
    },
    {
      "id": "kit-4-toalhas-algodao-460g",
      "nome": "Kit 4 Toalhas 100% Algodão 460g (2 Banho + 2 Rosto)",
      "categoria": "Banho & Lavanderia",
      "icone": "towel",
      "descricao": "Jogo com 2 toalhas de banho grandes (72×130cm) e 2 de rosto 100% algodão.",
      "valorSugerido": 111.15,
      "linkLoja": "https://br.shp.ee/RQc2uqW8",
      "imagem": "assets/images/presentes/kit-4-toalhas-algodao-460g.jpg",
      "reservado": false
    },
    {
      "id": "kit-banheiro-completo-lixeira-bambu",
      "nome": "Kit Banheiro Completo com Lixeira e Detalhes em Bambu",
      "categoria": "Banho & Lavanderia",
      "icone": "basket",
      "descricao": "Conjunto completo para banheiro com lixeira com tampa e acabamento em bambu (R$ 64,95 a R$ 79,97).",
      "valorSugerido": 79.97,
      "linkLoja": "https://br.shp.ee/8N7qnrgY",
      "imagem": "assets/images/presentes/kit-banheiro-completo-lixeira-bambu.jpg",
      "reservado": false
    },
    {
      "id": "cesto-roupa-suja-bambu-72l",
      "nome": "Cesto de Roupa Suja em Bambu com Tampa (72L)",
      "categoria": "Banho & Lavanderia",
      "icone": "basket",
      "descricao": "Cesto organizador grande em bambu com tampa e capacidade de 72 litros.",
      "valorSugerido": 57.76,
      "linkLoja": "https://br.shp.ee/AiTZy2TJ",
      "imagem": "assets/images/presentes/cesto-roupa-suja-bambu-72l.jpg",
      "reservado": false
    },
    {
      "id": "kit-tapetes-banheiro-microfibra-antiderrapante",
      "nome": "Kit Tapetes de Banheiro 40×60 Antiderrapante Microfibra",
      "categoria": "Banho & Lavanderia",
      "icone": "towel",
      "descricao": "Tapetes de banheiro 40×60cm macios em microfibra com base antiderrapante.",
      "valorSugerido": 14.5,
      "linkLoja": "https://br.shp.ee/wwLUcWuc",
      "imagem": "assets/images/presentes/kit-tapetes-banheiro-microfibra-antiderrapante.jpg",
      "reservado": false
    },
    {
      "id": "cota-cafe",
      "nome": "Cota: Primeiro Café da Manhã na Casa Nova",
      "categoria": "Mimos & Cotas",
      "icone": "heart",
      "descricao": "Ajude a patrocinar pão de queijo quentinho, frutas e café especial!",
      "valorSugerido": 60,
      "linkLoja": "",
      "imagem": "",
      "reservado": false
    },
    {
      "id": "cota-plantinhas",
      "nome": "Cota: Plantinhas e Vasos de Barro",
      "categoria": "Mimos & Cotas",
      "icone": "leaf",
      "descricao": "Para encher nossa casa nova de verde, vida e frescor.",
      "valorSugerido": 85,
      "linkLoja": "",
      "imagem": "",
      "reservado": false
    },
    {
      "id": "cota-jantar",
      "nome": "Cota: Jantar de Inauguração do Casal",
      "categoria": "Mimos & Cotas",
      "icone": "sparkle",
      "descricao": "Para comemorarmos depois de desempacotar a última caixa da mudança!",
      "valorSugerido": 150,
      "linkLoja": "",
      "imagem": "",
      "reservado": false
    }
  ],
};
