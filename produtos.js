/* =====================================================================
   CONFIGURAÇÃO DA LOJA  —  este é o ÚNICO arquivo que você precisa editar
   ===================================================================== */

const LOJA = {
  // Percentual de desconto exibido na faixa do topo
  desconto: 67,

  // Faixa no topo do site ("" para esconder)
  avisoTopo: "67% OFF em produtos selecionados · Frete grátis para todo o Brasil",

  // Frete cobrado no pedido (0 = frete grátis).
  // ATENÇÃO: se usar códigos Pix de valor fixo (campo "pix" de cada produto), deixe 0.
  frete: 0,

  /* ---------------- PAGAMENTO PIX ----------------
     O jeito mais simples: coloque o código copia-e-cola de cada produto
     no campo "pix" do próprio produto, lá embaixo. O valor do código
     precisa ser igual ao preço do produto.

     Alternativa: preencha "chave", "nomeRecebedor" e "cidade" abaixo e o
     site gera o código com o valor de cada pedido sozinho.             */
  pix: {
    chave: "",
    nomeRecebedor: "",
    cidade: "",
    copiaECola: ""
  },

  // Opcional: seu WhatsApp com DDI+DDD, só números (ex.: "5511999999999").
  // Aparece um botão para o cliente te enviar o comprovante + endereço.
  whatsapp: "",

  // Perguntas frequentes exibidas na página (pode editar, apagar ou adicionar)
  duvidas: [
    ["Como funciona o pagamento?",
     "O pagamento é feito por Pix. Depois de preencher seus dados, aparece o QR code e o código copia e cola. A confirmação é imediata."],
    ["Como vou acompanhar meu pedido?",
     "Após a confirmação do pagamento, você recebe no seu e-mail todas as informações do pedido."],
    ["Para onde vocês entregam?",
     "Enviamos para todo o Brasil com frete grátis. O prazo varia conforme sua região. Após a compra, você receberá um e-mail com os detalhes e informações sobre a entrega."],
    ["E se eu me arrepender?",
     "Você tem 7 dias após o recebimento para desistir da compra, conforme o Código de Defesa do Consumidor."]
  ]
};

/* ---------------- PRODUTOS (máximo 10) ----------------
   - destaque: true  → produto principal, aparece grande no topo da página
                       (use em apenas UM produto).
   - fotos: arquivos da pasta "produtos/". A primeira foto é a capa.
   - video: "produtos/video.mp4" ou link do YouTube. "" se não tiver.
   - pix:   código Pix copia-e-cola com o valor deste produto.
            Com código fixo, o cliente compra 1 unidade por pedido.
   Para remover um produto, apague o bloco { ... } inteiro dele.          */

const PRODUTOS = [
  {
    destaque: true,
    nome: "Travesseiro Cervical Borboleta Memory Foam Alívio Dor Cervic",
    descricao: "Travesseiro cervical em formato borboleta, feito de espuma memory foam que se molda ao pescoço e à cabeça.",
    precoOriginal: 129.73,
    precoPromocional: 22.35,
    fotos: ["produtos/travesseiro-1.webp", "produtos/travesseiro-2.webp", "produtos/travesseiro-3.webp", "produtos/travesseiro-4.webp", "produtos/travesseiro-5.webp", "produtos/travesseiro-6.webp"],
    video: "",
    pix: "00020126820014br.gov.bcb.pix01362d40d4cc-2700-485f-867a-165a5796744a0220Black Friday Ofertas520400005303986540522.355802BR5920ALAN JARDIM DE JESUZ6009Sao Paulo62240520daqr34823302870178926304C7AA"
  },
  {
    nome: "Ventilador Arno X-treme 9 Pás de Mesa Com Repelente 40cm Ve95",
    descricao: "Ventilador de mesa de 40 cm com 9 pás e função repelente. Ideal para quarto, sala ou escritório.",
    precoOriginal: 280.15,
    precoPromocional: 92.45,
    fotos: ["produtos/ventilador-1.webp", "produtos/ventilador-2.webp", "produtos/ventilador-3.webp", "produtos/ventilador-4.webp", "produtos/ventilador-5.webp", "produtos/ventilador-6.webp", "produtos/ventilador-7.webp"],
    video: "",
    pix: "00020126830014br.gov.bcb.pix01362d40d4cc-2700-485f-867a-165a5796744a0221Black Friday Ofertas 520400005303986540592.455802BR5920ALAN JARDIM DE JESUZ6009Sao Paulo62240520daqr34823302870150386304DBC9"
  },
  {
    nome: "Ventilador Arno X-treme 9 Pás de Coluna Com Repelente 40cm Ve95",
    descricao: "Ventilador de coluna (de chão, em pé) de 40 cm com 9 pás e função repelente. Ideal para quarto, sala ou escritório.",
    precoOriginal: 280.15,
    precoPromocional: 92.45,
    fotos: ["produtos/ventilador-coluna-1.webp", "produtos/ventilador-coluna-2.webp", "produtos/ventilador-coluna-3.webp", "produtos/ventilador-coluna-4.webp", "produtos/ventilador-coluna-5.webp", "produtos/ventilador-coluna-6.webp"],
    video: "",
    pix: "00020126830014br.gov.bcb.pix01362d40d4cc-2700-485f-867a-165a5796744a0221Black Friday Ofertas 520400005303986540592.455802BR5920ALAN JARDIM DE JESUZ6009Sao Paulo62240520daqr34823302870150386304DBC9"
  },
  {
    nome: "Caixa Cooler MOR Térmica Preta 75 Litros",
    descricao: "Caixa térmica preta com capacidade de 75 litros, para manter bebidas e alimentos gelados em viagens, praia, pesca e churrascos.",
    precoOriginal: 151.21,
    precoPromocional: 49.90,
    fotos: ["produtos/cooler-2.webp", "produtos/cooler-3.webp", "produtos/cooler-4.webp", "produtos/cooler-1.webp"],
    video: "",
    pix: "00020126580014br.gov.bcb.pix01362d40d4cc-2700-485f-867a-165a5796744a520400005303986540549.905802BR5920ALAN JARDIM DE JESUZ6009Sao Paulo62240520daqr348233028708044463045663"
  },
  {
    nome: "Protetor Solar Facial NEUTROGENA SUN FRESH® Derm Care Oil Control Fluido Sem Cor FPS 80 40mL",
    descricao: "Protetor solar facial FPS 80 em textura fluida, sem cor e com controle de oleosidade. Embalagem de 40 mL.",
    precoOriginal: 60.30,
    precoPromocional: 19.90,
    fotos: ["produtos/protetor-1.webp", "produtos/protetor-2.webp", "produtos/protetor-3.webp", "produtos/protetor-4.webp"],
    video: "",
    pix: "00020126830014br.gov.bcb.pix01362d40d4cc-2700-485f-867a-165a5796744a0221Black Friday Ofertas 520400005303986540519.905802BR5920ALAN JARDIM DE JESUZ6009Sao Paulo62240520daqr34823302871209116304A60E"
  }
];
