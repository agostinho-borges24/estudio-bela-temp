/**
 * Conteúdo do site — edite APENAS este ficheiro para adaptar a um novo cliente.
 * Fotos: coloque a imagem em /public/images/ e indique o caminho (ex.: "/images/salao-1.jpg").
 * Deixe `src` vazio para mostrar o arco em degradê.
 */
export const siteConfig = {
  nome: "Estúdio Bela",
  slogan: "Cabelo, unhas e maquilhagem com tempo para si.",
  descricao:
    "Um salão calmo no coração de Benguela, onde cada visita é feita sem pressa — do penteado à última camada de verniz.",
  seo: {
    titulo: "Estúdio Bela — Salão de beleza em Benguela",
    descricao:
      "Tranças, corte e escova, manicure, pedicure e maquilhagem em Benguela. Veja os preços em kwanzas e marque pelo WhatsApp.",
  },
  // Número internacional, só dígitos (Angola: 244...)
  whatsapp: "244923000000",
  mensagemGeral: "Olá! Gostaria de marcar um horário no Estúdio Bela.",
  // Use {servico} e {nome} na mensagem de marcação.
  mensagemServico: "Olá! Quero marcar: {servico} ({nome}).",
  morada: {
    linha1: "Rua 10 de Fevereiro, n.º 45",
    linha2: "Bairro da Graça, Benguela",
    mapa: "https://www.google.com/maps/search/?api=1&query=Benguela%2C+Angola",
  },
  horario: [
    { dias: "Segunda a sexta", horas: "08:00 às 19:00" },
    { dias: "Sábado", horas: "08:00 às 17:00" },
    { dias: "Domingo", horas: "Fechado" },
  ],
  redes: {
    instagram: "https://instagram.com/estudiobela",
    facebook: "https://facebook.com/estudiobela",
  },
  textos: {
    nav: { servicos: "Serviços", galeria: "Galeria", equipa: "Equipa", contacto: "Contacto" },
    botaoMarcarHorario: "Marcar horário",
    botaoServicos: "Serviços e preços",
    botaoMarcar: "Marcar",
    botaoMapa: "Ver no mapa",
    whatsappFlutuante: "Falar connosco no WhatsApp",
    servicosTitulo: "Serviços e preços",
    servicosIntro: "Preços indicativos em kwanzas. Confirmamos o valor final na marcação.",
    galeriaTitulo: "O nosso espaço",
    galeriaIntro: "Um pouco do que fazemos, todos os dias.",
    equipaTitulo: "Quem cuida de si",
    testemunhosTitulo: "O que dizem as clientes",
    contactoTitulo: "Horário e localização",
    horarioTitulo: "Horário",
    moradaTitulo: "Onde estamos",
    redesTitulo: "Siga-nos",
    aPartirDe: "a partir de",
    creditos: "Site criado por",
  },
  servicos: [
    { nome: "Tranças e penteados", descricao: "Box braids, nagô, twists e penteados para eventos.", preco: 8000, aPartirDe: true },
    { nome: "Corte e escova", descricao: "Corte à medida do seu rosto, com lavagem e escova.", preco: 6000, aPartirDe: false },
    { nome: "Manicure e pedicure", descricao: "Cuidado completo das unhas, com verniz ou gel.", preco: 5000, aPartirDe: false },
    { nome: "Maquilhagem", descricao: "Do dia a dia a noivas, com produtos para todos os tons de pele.", preco: 10000, aPartirDe: true },
  ],
  galeria: [
    { src: "", alt: "Tranças finalizadas" },
    { src: "", alt: "Cadeiras do salão" },
    { src: "", alt: "Manicure em gel" },
    { src: "", alt: "Maquilhagem de noiva" },
    { src: "", alt: "Penteado para festa" },
    { src: "", alt: "Recanto de espera" },
  ],
  equipa: [
    { nome: "Marta", funcao: "Cabeleireira", bio: "Especialista em tranças e cabelo natural, há mais de dez anos." },
    { nome: "Luzia", funcao: "Manicure", bio: "Mãos firmes e olhar atento a cada pormenor." },
    { nome: "Sandra", funcao: "Maquilhadora", bio: "Realça o que já é seu, sem nunca esconder." },
  ],
  testemunhos: [
    { texto: "Saí de lá a sentir-me outra pessoa. As tranças da Marta duraram semanas impecáveis.", autora: "Joana M." },
    { texto: "O único salão onde ninguém me apressa. A Luzia é um amor.", autora: "Esperança K." },
    { texto: "A Sandra fez a minha maquilhagem de casamento e chorei de alegria — sem estragar nada!", autora: "Filomena C." },
  ],
  freelancer: { nome: "[nome do freelancer]", url: "" },
};

export type SiteConfig = typeof siteConfig;
