// Fontes dos dados (consultadas em 22/dez/2026):
// - Perfil no Google ("Nutricionista Luisa Vogt"): endereço (sala 18, Centro Histórico), telefone, horários (segunda a
//   sábado, 8h30 às 19h30), formas de pagamento, nota 5,0 (2 avaliações), os depoimentos e o logo.
// - Instagram @vogt_luisa: "CRN-RS 20387", "Nutrição Genética", "Pós Graduação em Nutrigenômica e Modulação da Microbiota
//   Intestinal", "Na educação alimentar, o feito é melhor do que o perfeito".
// - Fotos do hero, do "Sobre" e da galeria acima do mapa: enviadas pelo estúdio.
// - Página de agendamento (Dietitian): nome completo, texto de apresentação, consulta presencial ou por Google Meet,
//   materiais de apoio, suporte para dúvidas e aplicativo.
// - Loja digital do Grupo Boticário: link no rodapé.
// - Canva "CUPONS": e-mail e os cupons de desconto das marcas parceiras.

const googleProfile =
  "https://www.google.com/maps/place/Nutricionista+Luisa+Vogt/@-30.0301253,-51.2244729,17z/data=!4m6!3m5!1s0x951983f8e648a0ff:0x5c8a20c6adfcffbf!8m2!3d-30.0301253!4d-51.2244729!16s%2Fg%2F11ypy393vz";

export const site = {
  name: "Luisa Vogt",
  shortName: "Luisa",
  role: "Nutricionista",
  fullRole: "Nutricionista · Nutrição genética",
  city: "Porto Alegre",
  state: "RS",
  region: "Porto Alegre · Centro Histórico",
  neighborhood: "Centro Histórico",
  crn: "CRN-RS 20387",
  credentials: "Nutricionista · CRN-RS 20387 · Pós-graduação em Nutrigenômica e Modulação da Microbiota Intestinal",
  phoneDisplay: "(51) 99505-2649",
  phoneLink: "5551995052649",
  telLink: "tel:+5551995052649",
  // Agenda online da profissional: é para onde vão os botões "Agendar".
  bookingUrl: "https://agendamento.app.dietitian.com.br/luisavogt",
  email: "nutricionistaluisavogt@gmail.com",
  instagram: "https://www.instagram.com/vogt_luisa/",
  // Loja digital de revenda (link discreto no rodapé; some se ficar vazio).
  store: "https://minhaloja.grupoboticario.com.br/loja-luisavogt?utm_source=app_divulgar_marca&utm_medium=divulgar_loja_multimarca",
  youtube: "",
  tiktok: "",
  threads: "",
  facebook: "",
  doctoralia: "",
  googleReview: "",
  hours: [{ days: "Segunda a sábado", time: "8h30 às 19h30" }],
  hoursSchema: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:30",
      closes: "19:30",
    },
  ] as { days: string[]; opens: string; closes: string }[],
  googleProfile,
  googleRating: {
    score: "5,0",
    count: 2,
  },
  geo: {
    latitude: -30.0301253,
    longitude: -51.2244729,
  },
  streetAddress: "R. Dr. Flores, 330 · Sala 18",
  postalCode: "90020-121",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-30.0301253,-51.2244729&z=17&hl=pt-BR&output=embed",
  mapsUrl: googleProfile,
  seo: {
    title: "Nutricionista em Porto Alegre | Luisa Vogt · Nutrição Genética e Microbiota Intestinal",
    description:
      "Nutricionista em Porto Alegre/RS. Luisa Vogt (CRN-RS 20387): nutrição genética, microbiota intestinal e planos alimentares individualizados, sem dieta restrita. Consultório no Centro Histórico e consultas online.",
    url: "https://studiotche.github.io/nutricionista-luisa-vogt/",
    ogImage: "/assets/images/og-luisa-vogt.webp",
  },
  hero: {
    eyebrow: "Nutrição genética · Porto Alegre e online",
    title: "Nutricionista em Porto Alegre, Luisa\u00a0Vogt",
    titleHighlight: "Luisa\u00a0Vogt",
    floatingKicker: "Na educação alimentar, o feito",
    floatingTitle: "é melhor do que o perfeito.",
    description:
      "Meu trabalho vai além de prescrever uma dieta: cada plano considera a sua rotina, a sua saúde e os seus objetivos, para construir hábitos que duram. Consultas no Centro Histórico, em Porto Alegre, e online.",
  },
  about: {
    eyebrow: "Muito prazer, sou a Luisa!",
    title: "Muito além de prescrever uma dieta",
    titleHighlight: "prescrever uma dieta",
    paragraphs: [
      "Sou nutricionista em Porto Alegre e trabalho com nutrição genética. Minha pós-graduação é em Nutrigenômica e Modulação da Microbiota Intestinal, áreas que estudam como a alimentação conversa com os nossos genes e com o nosso intestino.",
      "Cada plano é individual: considera a sua rotina, a sua saúde, os seus objetivos e as suas necessidades. Entre uma consulta e outra, você conta com acompanhamento, materiais de apoio, suporte para dúvidas e um aplicativo para ver a sua evolução.",
      "Meu foco é ajudar você a construir hábitos duradouros e alcançar resultados reais, de forma saudável e sustentável.",
    ],
    monogram: "LV",
    monogramCaption: "nutrição genética",
  },
  trust: [
    "Nutrição genética e microbiota intestinal",
    "Consultas presenciais e por Google Meet",
    "Aplicativo e suporte entre as consultas",
  ],
  alts: {
    hero: "Nutricionista Luisa Vogt sorrindo, de braços cruzados e camiseta branca, diante de uma parede clara com o monograma LV em verde-sálvia",
    about: "Nutricionista Luisa Vogt sorrindo, sentada em um banco de madeira, de vestido xadrez verde e branco, com plantas e parede de tijolos ao fundo",
    consultorio: "Luisa Vogt sorrindo de olhos fechados, sentada em um balanço redondo com luz neon, diante de uma parede de tijolos com folhagens",
    atendimento: "Retrato de Luisa Vogt, de cabelo preso e brincos dourados, diante de uma parede cinza",
  },
  assets: {
    logo: "/assets/images/logo-nutricionista-luisa-vogt.svg",
    logoWhite: "/assets/images/logo-nutricionista-luisa-vogt-branco.svg",
    hero: "/assets/images/hero-luisa-vogt.webp",
    heroMobile: "/assets/images/hero-mobile-luisa-vogt.webp",
    about: "/assets/images/sobre-luisa-vogt.webp",
    processBg: "/assets/images/fundo-folhas-luisa-vogt.webp",
    favicon: "/assets/images/favicon-luisa-vogt.webp",
    // Galeria acima do mapa (1160×760, .webp). Se ficarem vazias, a galeria some.
    consultorio: "/assets/images/luisa-vogt-balanco.webp" as string,
    atendimento: "/assets/images/luisa-vogt-retrato.webp" as string,
  },
} as const;

export const specialties = [
  {
    number: "01",
    icon: "/assets/images/dna.svg",
    title: "Nutrição Genética",
    text: "A nutrigenômica estuda a relação entre os alimentos e os genes: mais uma informação para montar um plano que tem a ver com você.",
  },
  {
    number: "02",
    icon: "/assets/images/folha.svg",
    title: "Microbiota Intestinal",
    text: "Alimentação pensada para cuidar do intestino e do equilíbrio da microbiota, parte importante da saúde como um todo.",
  },
  {
    number: "03",
    icon: "/assets/images/pagina.svg",
    title: "Plano Individualizado",
    text: "Rotina, saúde, objetivos e necessidades definem o seu plano, que também respeita os seus gostos. Cabe até um docinho.",
  },
  {
    number: "04",
    icon: "/assets/images/maca.svg",
    title: "Educação Alimentar",
    text: "Hábitos possíveis no lugar da dieta restrita, construídos aos poucos para continuarem com você no longo prazo.",
  },
  {
    number: "05",
    icon: "/assets/images/pessoas.svg",
    title: "Acompanhamento",
    text: "Suporte para dúvidas, materiais de apoio e um aplicativo para acompanhar a sua evolução entre as consultas.",
  },
  {
    number: "06",
    icon: "/assets/images/video.svg",
    title: "Consulta Online",
    text: "Consulta por Google Meet, de onde você estiver, com o horário escolhido direto na agenda online.",
  },
] as const;

export const pillars = [
  {
    title: "Você escolhe o horário",
    text: "Na agenda online, é só marcar presencial ou Google Meet e selecionar o melhor dia.",
    icon: "/assets/images/pagina.svg",
  },
  {
    title: "A consulta parte de você",
    text: "Rotina, saúde, objetivos e preferências entram na conversa antes de qualquer plano alimentar.",
    icon: "/assets/images/pessoas.svg",
  },
  {
    title: "O acompanhamento continua",
    text: "Materiais de apoio, suporte para dúvidas e um aplicativo para acompanhar a sua evolução.",
    icon: "/assets/images/alvo.svg",
  },
] as const;

// Avaliações reais do perfil da Luisa no Google (nota 5,0 · 2 avaliações).
// Textos dos pacientes, só com ajustes de pontuação e sem os emojis; a primeira é um trecho.
export const testimonials: {
  name: string;
  city?: string;
  dateTime?: string;
  text: string;
  profile?: string;
}[] = [
  {
    name: "Nathalya Witzgall",
    text: "Maravilhosa. Atenciosa, não é uma nutricionista que te corta TUDO e deixa na vontade e com fome! NÃO! A Luísa, ela deixa até docinho, dentro da dieta. Tudo muito explicado acima de tudo, muito acessível em relação a gostos.",
    profile: site.googleProfile,
  },
  {
    name: "Alex Duarte",
    text: "Excelente profissional, extremamente atenciosa e adapta a dieta conforme necessidade do paciente, resultando em alcance dos objetivos.",
    profile: site.googleProfile,
  },
];

export const locations = [
  {
    city: "Porto Alegre",
    address: "R. Dr. Flores, 330 · Sala 18",
    district: "Centro Histórico · Porto Alegre/RS · CEP 90020-121",
    note: "Segunda a sábado, das 8h30 às 19h30 · Também online, por Google Meet",
    type: "Presencial · Hora marcada",
  },
] as const;

export const faqs = [
  [
    "Onde acontecem as consultas?",
    "No consultório da R. Dr. Flores, 330, sala 18, no Centro Histórico de Porto Alegre/RS, ou online, por Google Meet.",
  ],
  [
    "Como faço para agendar?",
    `Pela agenda online, escolhendo a modalidade, o dia e o horário. Se preferir, chame no WhatsApp ${site.phoneDisplay}.`,
  ],
  [
    "Vou precisar cortar tudo o que eu gosto?",
    "Não. O plano é adaptado à sua rotina e aos seus gostos, sem dieta restrita. O foco é construir hábitos que você consiga manter.",
  ],
  [
    "O que é nutrição genética?",
    "É o uso da nutrigenômica, área que estuda como os alimentos e os genes se relacionam, como apoio para individualizar a alimentação. Na consulta, a Luisa explica se isso faz sentido para o seu caso.",
  ],
  [
    "O que está incluído no acompanhamento?",
    "Além da consulta, você conta com materiais de apoio, suporte para dúvidas e um aplicativo para acompanhar a sua evolução.",
  ],
  [
    "Quais são os horários e as formas de pagamento?",
    "De segunda a sábado, das 8h30 às 19h30, com hora marcada. O consultório aceita cartão de crédito, de débito e pagamento por aproximação.",
  ],
] as const;

// Cupons das marcas parceiras (Canva "CUPONS" da Luisa), em ordem alfabética.
// Com a lista vazia, a seção e os links do menu somem.
// Ficaram de fora dois códigos sem marca identificável no arquivo: NUTRILUVOGT (três ícones redondos) e VOGT_LUISA
// (imagem quebrada).
export interface Coupon {
  brand: string;
  code: string;
  /** Loja oficial da marca. */
  url: string;
  /** Arquivo em public/assets/images/marcas (360×144, sem a extensão). */
  logo: string;
  /** Fundo do cartão do logo, só para logos brancos. */
  logoBg?: string;
}

// Só entram marcas com loja no ar e logo. Fora por enquanto: Nutflav (NUTRILUVOGT, https://www.nutflav.com.br/),
// com o site em manutenção em 22/12/2026, e o cupom VOGT_LUISA, sem marca identificada no Canva.
export const coupons: Coupon[] = [
  { brand: "+Mu", code: "NUTRILUISAVOGT", url: "https://www.lojamaismu.com.br/", logo: "mais-mu" },
  { brand: "Bhava", code: "NUTRILUVOGT", url: "https://vivabhava.com.br/", logo: "bhava" },
  { brand: "Brazô", code: "NUTRILUISA10", url: "https://brazoalimentos.com.br/loja/", logo: "brazo" },
  { brand: "Bready", code: "NUTRILUISAVOGT", url: "https://www.meubready.com.br/", logo: "bready" },
  { brand: "Caffeine Army", code: "NUTRILUVOGT", url: "https://www.caffeinearmy.com.br/", logo: "caffeine-army" },
  { brand: "Central Nutrition", code: "NUTRILUVOGT", url: "https://www.centralnutrition.com.br/", logo: "central-nutrition" },
  { brand: "Dux Human Health", code: "PACLUISAVOGT", url: "https://www.duxhumanhealth.com/", logo: "dux" },
  { brand: "GranoSquare", code: "NUTRILUVOGT", url: "https://www.granosquare.com.br/", logo: "granosquare" },
  { brand: "Housewhey", code: "NUTRILUVOGT", url: "https://www.housewhey.com.br/", logo: "housewhey", logoBg: "#000000" },
  { brand: "Irreal Snacks", code: "NUTRILUVOGT", url: "https://irrealsnacks.com.br/", logo: "irreal-snacks" },
  { brand: "Jui", code: "NUTRILUISAVOGT", url: "https://vivajui.com.br/", logo: "jui" },
  { brand: "Mahta", code: "NUTRILUVOGTMAHTA", url: "https://www.mahta.bio/", logo: "mahta" },
  { brand: "Maïs Pura", code: "LUROCHA", url: "https://www.maispura.ind.br/", logo: "mais-pura" },
  { brand: "Naked", code: "NUTRILUVOGT10", url: "https://nakednuts.com.br/", logo: "naked" },
  { brand: "NaturalPure", code: "LUISA20387", url: "https://npnatural.com.br/", logo: "natural-pure" },
  { brand: "New Nutrition", code: "NUTRILUISAVOGT", url: "https://www.newnutrition.com.br/", logo: "new-nutrition" },
  { brand: "Nutrify", code: "i015", url: "https://www.nutrify.com.br/", logo: "nutrify" },
  { brand: "Ocean Drop", code: "LUISAVOGT20", url: "https://www.oceandrop.com.br/", logo: "ocean-drop" },
  { brand: "Pinc", code: "NUTRILUVOGT", url: "https://pincbar.com.br/", logo: "pinc" },
  { brand: "Profile Health", code: "NUTRILUISAVOGT", url: "https://www.profilehealth.com.br/", logo: "profile-health", logoBg: "#036EB7" },
  { brand: "Puravida", code: "LV77652", url: "https://www.puravida.com.br/mais-vendidos", logo: "puravida" },
  { brand: "Selvs", code: "NUTRILUVOGT", url: "https://selvs.com.br/", logo: "selvs" },
  { brand: "Tocca!", code: "LUVOGT", url: "https://www.tocca.com.br/", logo: "tocca" },
  { brand: "Vitafor", code: "LR20387VITAFOR", url: "https://www.vitafor.com.br/", logo: "vitafor" },
];

export const whatsappUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Olá, Luisa! Gostaria de mais informações sobre a consulta.")}`;
