/* ==========================================================
   CONFIG.JS — único arquivo que você edita para trocar de cliente.
   Imagens: use URL (https://...) ou arquivo local, ex.: "imagens/hero.jpg".
   WhatsApp: somente números, com país + DDD (ex.: 5511999999999).
   ========================================================== */
window.CONFIG = {
  nome: "Odonto Prime",
  slogan: "Clínica odontológica",
  descricao: "Odonto Prime: implantes, ortodontia, clareamento, lentes de contato dental e prevenção, com atendimento acolhedor e tecnologia de ponta.",
  logo: "", // ex.: "imagens/logo.svg". Vazio = usa ícone + nome
  cores: { marinho: "#142C40", claro: "#8EBACB", branco: "#FFFFFF", bege: "#F5F2EC" },

  whatsapp: "5511999999999",
  telefone: "(11) 3000-0000",
  email: "contato@odontoprime.com.br",
  endereco: "Av. Paulista, 1000, Bela Vista, São Paulo - SP",
  mapaBusca: "Av. Paulista, 1000, São Paulo, SP", // usado no mapa e na rota
  horarios: [["Segunda a sexta", "08h às 19h"], ["Sábado", "08h às 13h"], ["Domingo", "Fechado"]],
  horariosAgenda: ["08:00", "09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"],

  hero: {
    titulo: "Seu sorriso merece o melhor cuidado.",
    subtitulo: "Na Odonto Prime, unimos tecnologia, planejamento individual e um atendimento sem pressa para cuidar da saúde e da estética do seu sorriso.",
    imagem: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80",
    alt: "Paciente sorrindo após tratamento odontológico",
    imagem2: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80",
    selo: { titulo: "4,9 de 5", texto: "avaliação dos pacientes (exemplo)" }
  },
  numeros: [
    { valor: 15, sufixo: "+", rotulo: "anos de experiência" },
    { valor: 8000, sufixo: "+", rotulo: "sorrisos atendidos" },
    { valor: 98, sufixo: "%", rotulo: "pacientes satisfeitos" }
  ],

  especialidades: [
    { icone: "gem", nome: "Implantes dentários", descricao: "Reposição de dentes com planejamento digital, segurança e resultado natural.", imagem: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80" },
    { icone: "smile", nome: "Ortodontia", descricao: "Aparelhos fixos e alinhadores transparentes para alinhar o sorriso com conforto.", imagem: "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&w=800&q=80" },
    { icone: "sparkles", nome: "Clareamento dental", descricao: "Dentes mais claros com técnica supervisionada e cuidado com a sensibilidade.", imagem: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=800&q=80" },
    { icone: "layers", nome: "Lentes de contato dental", descricao: "Lâminas finas e personalizadas para harmonizar forma, cor e proporção.", imagem: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80" },
    { icone: "droplets", nome: "Limpeza e prevenção", descricao: "Profilaxia, orientação de higiene e acompanhamento periódico da sua saúde bucal.", imagem: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80" },
    { icone: "activity", nome: "Tratamento de canal", descricao: "Endodontia moderna para aliviar a dor e preservar o seu dente natural.", imagem: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=800&q=80" }
  ],

  sobre: {
    titulo: "Cuidar do seu sorriso é nossa prioridade",
    texto: "Somos uma clínica de atendimento humanizado, onde cada tratamento começa por uma conversa e um diagnóstico completo. Explicamos cada etapa com clareza, respeitamos o seu tempo e trabalhamos com materiais e equipamentos de alta qualidade.",
    imagem: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
    diferenciais: [
      { icone: "scan-face", titulo: "Planejamento digital", texto: "Escaneamento e simulação do resultado antes de começar." },
      { icone: "shield-check", titulo: "Biossegurança", texto: "Esterilização rigorosa e protocolos de higiene em cada atendimento." },
      { icone: "heart-handshake", titulo: "Atendimento acolhedor", texto: "Equipe preparada para pacientes com receio de dentista." },
      { icone: "clock", titulo: "Horários flexíveis", texto: "Opções de manhã, tarde e sábado para caber na sua rotina." }
    ]
  },

  equipe: [
    { nome: "Dra. Helena Duarte", especialidade: "Implantodontia", cro: "CRO-SP 00000", foto: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80" },
    { nome: "Dr. Rafael Moreira", especialidade: "Ortodontia", cro: "CRO-SP 00000", foto: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=80" },
    { nome: "Dra. Camila Azevedo", especialidade: "Estética e lentes", cro: "CRO-SP 00000", foto: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=80" }
  ],

  galeria: [
    { legenda: "Recepção", imagem: "https://images.unsplash.com/photo-1629909615957-be38d48fbbe6?auto=format&fit=crop&w=1000&q=80" },
    { legenda: "Consultório", imagem: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=700&q=80" },
    { legenda: "Equipamentos", imagem: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=700&q=80" },
    { legenda: "Sala de atendimento", imagem: "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?auto=format&fit=crop&w=1000&q=80" },
    { legenda: "Ambiente da clínica", imagem: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=80" },
    { legenda: "Espaço de espera", imagem: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1000&q=80" }
  ],

  avisoDepoimentos: "Depoimentos fictícios, apenas para demonstração. Substitua por avaliações reais.",
  depoimentos: [
    { nome: "Mariana S.", estrelas: 5, texto: "Sempre tive medo de dentista e fui tratada com muita calma. Explicaram tudo antes de começar." },
    { nome: "Carlos E.", estrelas: 5, texto: "Fiz o clareamento e o resultado ficou natural, sem sensibilidade. Atendimento pontual e atencioso." },
    { nome: "Patrícia L.", estrelas: 5, texto: "Coloquei lentes e adorei ver a simulação antes. Me senti segura em todas as etapas." },
    { nome: "Rogério M.", estrelas: 4, texto: "Clínica organizada, equipe simpática e fácil de agendar pelo WhatsApp." }
  ],

  redes: [
    { nome: "Instagram", icone: "instagram", url: "https://instagram.com/" },
    { nome: "Facebook", icone: "facebook", url: "https://facebook.com/" }
  ]
};
