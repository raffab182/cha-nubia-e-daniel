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
    horario: "A partir das 14h00",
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

  // 5B. RESERVA DE PRESENTES EM TEMPO REAL (PLANILHA DO GOOGLE)
  // Cole aqui a URL do Web App do Google Apps Script (termina com /exec).
  // Veja o código pronto em docs/google-apps-script.gs.
  // Obs.: "Mimos & Cotas" continuam sempre livres (Pix), apenas produtos físicos saem da lista.
  reservas: {
    scriptUrl: "https://script.google.com/macros/s/AKfycbzN69pX4bCinMZDEiTd5ELFNS393P7695hYmjzE_KUeCDGxRYLfmJl19qA4b1fN8gW6/exec",
    ocultarReservados: true,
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
      "id": "edredom-zelo-malha-premium-casal",
      "nome": "Edredom Zelo Malha Premium Casal (100% Algodão)",
      "categoria": "Sala & Quarto",
      "icone": "bed",
      "descricao": "Edredom Casal Zelo (2,10×2,40m) em malha premium 100% algodão fio penteado (R$ 211,10 no Pix).",
      "valorSugerido": 219.9,
      "linkLoja": "https://www.zelo.com.br/edredom-zelo-malha-premium-casal-100-algodao-fio-penteado-p1011587",
      "imagem": "assets/images/presentes/edredom-zelo-malha-premium-casal.jpg",
      "reservado": false
    },
    {
      "id": "jogo-toalhas-4-pecas-loft-camesa",
      "nome": "Jogo de Toalhas 4 Peças 100% Algodão Loft Camesa",
      "categoria": "Banho & Lavanderia",
      "icone": "towel",
      "descricao": "Jogo Camesa linha Loft 100% algodão 400g/m² com 2 toalhas de banho (70×130cm) e 2 de rosto.",
      "valorSugerido": 119.9,
      "linkLoja": "https://meli.la/1S8y687",
      "imagem": "assets/images/presentes/jogo-toalhas-4-pecas-loft-camesa.jpg",
      "reservado": false
    },
    {
      "id": "aparelho-jantar-20-pecas-tramontina-mare",
      "nome": "Aparelho de Jantar 20 Peças Tramontina Porcelana",
      "categoria": "Mesa Posta",
      "icone": "utensils",
      "descricao": "Jogo de jantar redondo Tramontina Mare em porcelana branco e marrom (20 peças).",
      "valorSugerido": 256.9,
      "linkLoja": "https://br.shp.ee/DrqQ8FhZ",
      "imagem": "assets/images/presentes/aparelho-jantar-20-pecas-tramontina-mare.jpg",
      "reservado": false
    },
    {
      "id": "assadeiras-marinex-tampa-vermelha-6-pecas",
      "nome": "Conjunto de Assadeiras de Vidro Marinex (6 peças)",
      "categoria": "Cozinha",
      "icone": "jar",
      "descricao": "Conjunto de assadeiras em vidro Marinex com tampas vermelhas (6 peças).",
      "valorSugerido": 156.1,
      "linkLoja": "https://br.shp.ee/n8Y4sS5e",
      "imagem": "assets/images/presentes/assadeiras-marinex-tampa-vermelha-6-pecas.jpg",
      "reservado": false
    },
    {
      "id": "chaleira-eletrica-onistek-vidro-inox-18l",
      "nome": "Chaleira Elétrica Vidro e Aço Inox Onistek 1,8L",
      "categoria": "Eletrodomésticos",
      "icone": "kettle",
      "descricao": "Chaleira jarra elétrica 1,8L disponível em vidro transparente ou inox (110V e 220V).",
      "valorSugerido": 59.9,
      "linkLoja": "https://br.shp.ee/34W9iibL",
      "imagem": "assets/images/presentes/chaleira-eletrica-onistek-vidro-inox-18l.jpg",
      "reservado": false
    },
    {
      "id": "sanduicheira-eletrica-cadence-click-750w",
      "nome": "Sanduicheira Elétrica Cadence Click 750W Preta",
      "categoria": "Eletrodomésticos",
      "icone": "coffee",
      "descricao": "Sanduicheira elétrica Cadence Click SAN400 750W na cor preta (110V e 220V).",
      "valorSugerido": 99.9,
      "linkLoja": "https://br.shp.ee/3M6NQHir",
      "imagem": "assets/images/presentes/sanduicheira-eletrica-cadence-click-750w.jpg",
      "reservado": false
    },
    {
      "id": "mixer-3-em-1-electrolux-preto-400w",
      "nome": "Mixer 3 em 1 Electrolux Preto 400W (EIB10)",
      "categoria": "Eletrodomésticos",
      "icone": "sparkle",
      "descricao": "Mixer 3 em 1 Electrolux preto 400W com tecnologia TruFlow (127V e 220V).",
      "valorSugerido": 189.9,
      "linkLoja": "https://br.shp.ee/erxMK8CX",
      "imagem": "assets/images/presentes/mixer-3-em-1-electrolux-preto-400w.jpg",
      "reservado": false
    },
    {
      "id": "kit-4-formas-assadeira-bolo-pizza-pao",
      "nome": "Kit 4 Formas e Assadeiras (Bolo, Pizza, Retangular e Pão)",
      "categoria": "Cozinha",
      "icone": "pot",
      "descricao": "Kit em aço carbono com forma de bolo com furo, forma de pizza, assadeira 37cm e forma de pão.",
      "valorSugerido": 69.99,
      "linkLoja": "https://br.shp.ee/WLq55EPJ",
      "imagem": "assets/images/presentes/kit-4-formas-assadeira-bolo-pizza-pao.jpg",
      "reservado": false
    },
    {
      "id": "kit-12-potes-temperos-vidro-bambu",
      "nome": "Kit 12 Potes Porta Temperos de Vidro com Tampa Bambu",
      "categoria": "Cozinha",
      "icone": "jar",
      "descricao": "Conjunto com 12 potes de vidro com tampa de bambu para temperos e condimentos.",
      "valorSugerido": 78.9,
      "linkLoja": "https://br.shp.ee/5m9Tk9iK",
      "imagem": "assets/images/presentes/kit-12-potes-temperos-vidro-bambu.jpg",
      "reservado": false
    },
    {
      "id": "kit-utensilios-inox-amassador-espremedor",
      "nome": "Kit Utensílios Inox (Amassador, Espremedor e Descascador)",
      "categoria": "Cozinha",
      "icone": "utensils",
      "descricao": "Kit de utensílios de cozinha em aço inox (opções de 3 ou 5 peças).",
      "valorSugerido": 23.9,
      "linkLoja": "https://br.shp.ee/wk715dWJ",
      "imagem": "assets/images/presentes/kit-utensilios-inox-amassador-espremedor.jpg",
      "reservado": false
    },
    {
      "id": "escorredor-loucas-2-andares-dreno-360",
      "nome": "Escorredor de Louças 2 Andares com Dreno 360° Preto",
      "categoria": "Cozinha",
      "icone": "basket",
      "descricao": "Organizador de pia de 2 andares na cor preta com dreno giratório 360°, porta-copos e talheres.",
      "valorSugerido": 78.69,
      "linkLoja": "https://br.shp.ee/vMFzH3Gv",
      "imagem": "assets/images/presentes/escorredor-loucas-2-andares-dreno-360.jpg",
      "reservado": false
    },
    {
      "id": "boleira-acrilico-com-tampa",
      "nome": "Boleira com Tampa em Acrílico",
      "categoria": "Mesa Posta",
      "icone": "coffee",
      "descricao": "Boleira elegante com tampa em acrílico transparente para bolos e sobremesas.",
      "valorSugerido": 56.9,
      "linkLoja": "https://br.shp.ee/QXhXUHKr",
      "imagem": "assets/images/presentes/boleira-acrilico-com-tampa.jpg",
      "reservado": false
    },
    {
      "id": "jogo-lencol-percal-listras-3-pecas",
      "nome": "Jogo de Lençol 3 Peças Percal Estampado (Listras)",
      "categoria": "Sala & Quarto",
      "icone": "bed",
      "descricao": "Jogo de lençol percal estampado disponível em Solteiro, Casal e Queen (R$ 45,99 a R$ 98,00).",
      "valorSugerido": 69.9,
      "linkLoja": "https://br.shp.ee/KatzqLHS",
      "imagem": "assets/images/presentes/jogo-lencol-percal-listras-3-pecas.jpg",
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
      "imagem": "assets/images/presentes/cota-cafe.jpg",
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
      "imagem": "assets/images/presentes/cota-plantinhas.jpg",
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
      "imagem": "assets/images/presentes/cota-jantar.jpg",
      "reservado": false
    },
    {
      "id": "cota-pizza",
      "nome": "Cota: Pizza da Primeira Noite (entre as caixas!)",
      "categoria": "Mimos & Cotas",
      "icone": "sparkle",
      "descricao": "Porque no dia da mudança o fogão ainda não está ligado — salve nosso primeiro jantar sentado no chão!",
      "valorSugerido": 70,
      "linkLoja": "",
      "imagem": "assets/images/presentes/cota-pizza.jpg",
      "reservado": false
    },
    {
      "id": "cota-cinema",
      "nome": "Cota: Noite de Cinema e Pipoca no Sofá Novo",
      "categoria": "Mimos & Cotas",
      "icone": "heart",
      "descricao": "Pipoca amanteigada, mantinha quentinha e um filme bom para estrear a sala nova!",
      "valorSugerido": 55,
      "linkLoja": "",
      "imagem": "assets/images/presentes/cota-cinema.jpg",
      "reservado": false
    },
    {
      "id": "cota-churrasco",
      "nome": "Cota: Churrasco de Boas-Vindas",
      "categoria": "Mimos & Cotas",
      "icone": "board",
      "descricao": "Ajude a patrocinar a picanha, o pão de alho e a cerveja gelada para receber vocês em breve!",
      "valorSugerido": 120,
      "linkLoja": "",
      "imagem": "assets/images/presentes/cota-churrasco.jpg",
      "reservado": false
    },
    {
      "id": "cota-mercado",
      "nome": "Cota: Kit Sobrevivência do Primeiro Mercado",
      "categoria": "Mimos & Cotas",
      "icone": "basket",
      "descricao": "Para abastecer a despensa com arroz, feijão, azeite, café e aquele docinho essencial.",
      "valorSugerido": 100,
      "linkLoja": "",
      "imagem": "assets/images/presentes/cota-mercado.jpg",
      "reservado": false
    },
    {
      "id": "cota-vinho",
      "nome": "Cota: Vinho e Queijos na Varanda",
      "categoria": "Mimos & Cotas",
      "icone": "sparkle",
      "descricao": "Para brindarmos juntos às novas conquistas e noites gostosas no nosso novo cantinho!",
      "valorSugerido": 95,
      "linkLoja": "",
      "imagem": "assets/images/presentes/cota-vinho.jpg",
      "reservado": false
    }
  ],
};
