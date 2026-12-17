
export const languages = ['en', 'pt']


export const ui = {
  en: {
    stack: 'Stack',
    projects: 'Projects',
    timeline: 'Timeline',
    contact: 'Contact',
    skip: 'Skip to content',
    live: 'live',
    code: 'code',
    learned: 'learned',
    expand: 'click to expand',
    close: 'close',
    formTitle: 'Or send me a message!',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send',
    sending: 'Sending…',
    sent: 'Got it. I will reply soon.',
    // Nomeia a saída, não a causa: quem lê isso não reinicia servidor.
    failed: 'The form did not go through. Write to me directly:',
    footer: 'Built by hand, updated as I learn.',
    langLabel: 'Language',
    // Imprime o tema para o qual vai mudar, feito flag de linha de comando.
    themeToDark: 'Switch to the dark theme',
    themeToLight: 'Switch to the light theme',
    title: 'Reis — Web Development',
  },
  pt: {
    stack: 'Stack',
    projects: 'Projetos',
    timeline: 'Trajetória',
    contact: 'Contato',
    skip: 'Pular para o conteúdo',
    live: 'ver online',
    code: 'código',
    learned: 'aprendi',
    expand: 'clique para ampliar',
    close: 'fechar',
    formTitle: 'Ou me manda uma mensagem!',
    name: 'Nome',
    email: 'E-mail',
    message: 'Mensagem',
    send: 'Enviar',
    sending: 'Enviando…',
    sent: 'Recebido. Respondo em breve.',
    failed: 'O formulário não foi. Me escreve direto:',
    footer: 'Feito na mão, atualizado enquanto aprendo.',
    langLabel: 'Idioma',
    // mesma coisa, só que em português
    themeToDark: 'Mudar para o tema escuro',
    themeToLight: 'Mudar para o tema claro',
    title: 'Reis — Desenvolvimento Web',
  },
}

// cada id precisa bater com uma chave em `ui` e com o id de uma <section>
// no App.jsx. É isso que faz os links âncora funcionarem.
export const nav = ['stack', 'projects', 'timeline', 'contact']

export const site = {
  // mesma coisa nos dois idiomas
  brand: 'REIS', // aparece na barra de navegação
  name: 'Reis',
  email: 'guilhermealmreis@gmail.com',

  en: {
    // o que tiver dentro do <em> recebe o destaque colorido.
    headline: 'Learning to build things <em>that stay useful.</em>',
    intro:
      'Web Developer. Always expanding my horizons and trying new things. ' +
      'I use modern frameworks on the front, Node or Python on the back, and document the journey as I learn.',
    location: 'Brazil',
  },
  pt: {
    headline: 'Aprendendo a construir coisas <em>que continuam úteis.</em>',
    intro:
      'Desenvolvedor Web. Sempre expandindo horizontes e testando coisas novas. ' +
      'Uso frameworks modernos no front, Node ou Python no back, e documento o caminho enquanto aprendo.',
    location: 'Brasil',
  },
}

// minhas stacks, onde tá separado em aprendendo, usando e ferramentas
export const stack = [
  {
    items: ['JavaScript', 'React', 'Vite', 'HTML', 'CSS', 'Git'],
    en: { group: 'Using now' },
    pt: { group: 'Uso hoje' },
  },
  {
    items: ['Node.js', 'Java', 'SQL', 'TypeScript', 'Python', 'Ruby'],
    en: { group: 'Learning' },
    pt: { group: 'Aprendendo' },
  },
  {
    items: ['Linux', 'VS Code', 'Figma','Premiere Pro', 'LLMs (Claude, Gemini, ChatGPT)'],
    en: { group: 'Tools' },
    pt: { group: 'Ferramentas' },
  },

]

// link, imagem e repo. ainda vou tirar print dos projetos. alguns projetos estão ainda sendo desenvolvidos como a TyphoonWiki ou a Deadlock Viewer, então não vai ter muita coisa mesmo.
export const projects = [
  {
    year: '2026',
    tags: ['React', 'Vite', 'localStorage', 'CSS', 'JavaScript'],
    link: 'https://unimath-app.vercel.app/',
    repo: 'https://github.com/Galmreis/UnimathApp',
    image: '/projects/unimath.png',
    en: {
      name: 'UnimathApp',
      summary:
        'Math trainer for the UFRGS/ENEM entrance exam. Questions by topic, score ' +
        'history and progress saved in the browser. Works ' +
        'offline and costs nothing to host.',
      learned:
        'Keeping state consistent across sessions with localStorage, and ' +
        'structuring the question bank so that adding a topic never means ' +
        'touching a component.',
    },
    pt: {
      name: 'UnimathApp',
      summary:
        'Treinador de matemática para o vestibular da UFRGS/ENEM. Questões por ordenadas por tópico, ' +
        'histórico de acertos e progresso salvos no navegador sem usar backend, então ' +
        'funciona offline e não custa nada pra hospedar.',
      learned:
        'Manter o estado consistente entre sessões com localStorage, e estruturar ' +
        'o banco de questões e outros componentes dentro do React de uma forma que seja reutilizável.'
    },
  },
  {
    year: '2026',
    tags: ['React', 'TypeScript', 'Lovable', 'Tailwind CSS', 'Supabase'],
    link: 'https://pitchfolio.lovable.app',
    repo: 'https://github.com/Galmreis/pitchfolio-project',
    image: '/projects/pitchfolio.png',
    en: {
      name: 'PitchFolio',
      summary:
        'Hackathon project (Startups & Lovable, UNIFAL-MG) that turns resumes, ' +
        'LinkedIn text, or GitHub repos into a STAR-method web portfolio, a ' +
        '5-slide executive pitch deck, and an AI interview simulator under one link.',
      learned:
        'Enforcing fact-safe AI grounding with a local deterministic fallback, ' +
        'keeping dossiers and decks in sync with PostgreSQL RLS, triggers, and ' +
        'RPCs in Supabase, and shipping typed SSR routes with Vitest coverage.',
    },
    pt: {
      name: 'PitchFolio',
      summary:
        'Projeto de hackathon (Startups & Lovable, UNIFAL-MG) que transforma ' +
        'currículos, texto do LinkedIn ou repositórios do GitHub em um dossiê ' +
        'web no método STAR, pitch deck de 5 slides e simulador de entrevista em um só link.',
      learned:
        'Garantir ancoragem factual na IA com fallback determinístico local, ' +
        'manter dossiês e slides sincronizados com PostgreSQL RLS, triggers e ' +
        'RPCs no Supabase, e entregar rotas SSR tipadas com testes em Vitest.',
    },
  },
  {
    year: '2026',
    tags: ['React', 'Node.js', 'WebSockets', 'Electron', 'C#', 'Shell'],
    link: '',
    repo: 'https://github.com/Galmreis/Octopath-Helper',
    image: [
      '/projects/octopath-1.webp',
      '/projects/octopath-2.webp',
      '/projects/octopath-3.webp',
    ],
    en: {
      name: 'Octopath Helper',
      summary:
        'Real-time telemetry companion and 100% completion tracker for Octopath ' +
        'Traveler on PC. Streams live zone checklists and mid-combat weakness ' +
        'reveals to a local desktop or mobile dashboard.',
      learned:
        'Streaming live state over WebSockets from read-only Win32 memory reads ' +
        'and UE4 GVAS save files, then packaging the Node server and React UI ' +
        'as a portable Electron app.',
    },
    pt: {
      name: 'Octopath Helper',
      summary:
        'Acompanhante em tempo real e tracker de 100% das conquistas do jogo Octopath Traveler no ' +
        'PC. Envia checklists da área atual e fraquezas de inimigos reveladas em combate além de evitar o softlock conhecido (dois inimigos que não voltam depois de um certo ponto do jogo) ' +
        'para um app local no desktop ou celular, sem moddar o jogo.',
      learned:
        'Transmitir estado ao vivo via WebSockets a partir de leitura de memória RAM ' +
        'Win32 e saves GVAS da Unreal Engine 4, empacotando o servidor Node e a ' +
        'interface React em um app portátil com Electron.',
    },
  },
]


// do mais recente ao mais antigo, incluindo cursos e outros empregos que tive. title = nome da função, period = tempo, text = descrição do que eu fazia naquele lugar, etc.
export const timeline = [
  {
    id: 'busqy',
    current: true,
    en: {
      period: '2026 — now',
      title: 'IT Support Analyst Junior',
      where: 'Busqy',
      text: 'Customer service through chat, general troubleshooting along with bug fixes and feature updates to the platform itself ' + 'using Python, Flask, Tailwind and PostgreSQL, with AI assistance.',
    },
    pt: {
      period: '2026 — agora',
      title: 'Analista de Suporte Técnico Junior',
      where: 'Busqy',
      text: 'Atendimento ao cliente via chat, troubleshooting geral junto com atualizações e bug fixes para a plataforma em si usando Python, Flask, Tailwind e PostgreSQL com auxílio de Inteligência Artificial.',
    },
  },
  {
    id: 'unisinos',
    current: true,
    en: {
      period: '2025 — now',
      title: 'Analysis and Systems Development',
      where: 'Unisinos',
      text:
        'Degree at Unisinos (Universidade do Vale do Rio dos Sinos). ' +
        'Study and practice across the tools and trends of the IT market.',
    },
    pt: {
      period: '2025 — agora',
      title: 'Análise e Desenvolvimento de Sistemas',
      where: 'Unisinos',
      text:
        'Curso superior na Unisinos (Universidade do Vale do Rio dos Sinos). ' +
        'Estudo e prática das ferramentas e tendências do mercado de TI.',
    },
  },
  {
    id: 'caldeira',
    en: {
      period: '2025',
      title: 'Geração Caldeira - Java Programming Track',
      where: 'Instituto Caldeira (Caldeira Institute)',
      text:
        'Course focused on learning the Java Web ecosystem ' +
        'with small projects and assignments using Java 21, Swagger documentation and API work, using modern version-control tools like Git.',
    },
    pt: {
      period: '2025',
      title: 'Geração Caldeira - Trilha Programação Java',
      where: 'Instituto Caldeira',
      text:
        'Curso focado em aprender o ecossistema Java na web ' +
        'com projetos e tarefas usando Java 21, documentação em Swagger e consumo de API, com ferramentas modernas de controle de versão como Git.',
    },
  },
  {
    id: 'paodospobres',
    en: {
      period: '2024 — 2025',
      title: 'Computer Maintenance Apprentice',
      where: 'PROCERGS — Rio Grande do Sul State IT & Communications Center',
      text:
        'General technical support, preventive maintenance on company workstations, ' +
        'Linux OS installation and disk partitioning, coordinating maintenance teams ' +
        'for incoming requests, and hardware cleaning and diagnostics.',
    },
    pt: {
      period: '2024 — 2025',
      title: 'Jovem Aprendiz em Manutenção de Computadores',
      where: 'PROCERGS - Centro de Tecnologia da Informação e Comunicação do Estado do Rio Grande do Sul',
      text: 'Suporte técnico geral, manutenção preventiva de computadores da empresa, instalação de sistemas operacionais Linux e ajuste de partições, coordenação de times de manutenção pra demandas e limpeza geral/ diagnóstico de hardware dedicado da empresa.',
    },
  },
  {
    id: 'ios',
    en: {
      period: '2023 — 2024',
      title: 'Full-Stack Web Development',
      where: 'Instituto da Oportunidade Social (Instituto Percorre)',
      text:
        'Web development fundamentals course covering front-end with HTML, CSS, ' +
        'and JavaScript integrated with a PHP and MySQL back-end. Coursework ' +
        'focused on building practical solutions for social challenges in ' +
        'underserved communities in Porto Alegre.',
    },
    pt: {
      period: '2023 — 2024',
      title: 'Desenvolvimento Web Full Stack',
      where: 'Instituto da Oportunidade Social (Instituto Percorre)',
      text: 'Curso de fundamentos de Desenvolvimento Web cobrindo Front-End com HTML, CSS e JavaScript, integrando junto ao backend com MySQL e PHP. Atividades e desenvolvimento de soluções pra problemas sociais dentro de áreas periféricas em Porto Alegre.',
    },
  },
]

// A label vem de `ui` para traduzir; value e href são iguais nos dois.
export const contacts = [
  { key: 'email', value: 'guilhermealmreis@gmail.com', href: 'mailto:guilhermealmreis@gmail.com' },
  { key: 'GitHub', value: '@Galmreis', href: 'https://github.com/Galmreis' },
  { key: 'LinkedIn', value: '/guilhermeareiss', href: 'https://linkedin.com/in/guilhermeareiss' },
]

// -- Terminal --

// Os comandos não ficam aqui: `ls` e `cd` são comandos,
// não texto, e não se traduz. Só a resposta depende do idioma.
// {cmd} e {arg} são placeholders que o Terminal.jsx troca, para cada idioma
// poder pôr o valor onde a frase pede.

// Carimbado pelo Vite no build, ver vite.config.js.
export const build = __BUILD__

export const machine = {
  os: 'Arch Linux',
  shell: 'bash',
  editor: 'VS Code',
  wm: 'Wayfire',
}

export const terminal = {
  en: {
    label: 'Interactive terminal',
    hint: "type 'help' and press Enter",
    boot: [
      'reis.portfolio — build {build}',
      "type 'help' for the command list, or 'neofetch' to start.",
    ],
    helpTitle: 'available commands',
    // [comando, o que faz], renderizado em duas colunas.
    help: [
      ['help', 'this list'],
      ['whoami', 'the short version'],
      ['neofetch', 'system info, with the Arch logo'],
      ['ls', 'list the sections of this page'],
      ['cd <section>', 'scroll to a section'],
      ['stack', 'what I use and what I am learning'],
      ['projects', 'what I have built'],
      ['contact', 'how to reach me'],
      ['art [name]', 'ASCII art: arch, invader, rain, code, palette'],
      ['clear', 'wipe the screen'],
    ],
    labels: {
      now: 'now',
      role: 'role',
      location: 'location',
      os: 'os',
      shell: 'shell',
      editor: 'editor',
      wm: 'wm',
      using: 'using',
      learning: 'learning',
    },
    role: 'Web Development student',
    notFound: "command not found: {cmd}. try 'help'.",
    jumping: 'opening {arg}...',
    noSection: 'no such section: {arg}',
    needsArg: "cd needs a section. try 'ls' first.",
    noArt: 'no art named {arg}. try: arch, invader, rain, code, palette',
    sudo: 'this incident will be reported.',
    exit: 'there is no exit. it is a portfolio.',
    demo: 'demo',
    demoDone: "your turn — type 'help'.",
    empty: '',
  },
  pt: {
    label: 'Terminal interativo',
    hint: "digite 'help' e aperte Enter",
    boot: [
      'reis.portfolio — build {build}',
      "digite 'help' para a lista de comandos, ou 'neofetch' para começar.",
    ],
    helpTitle: 'comandos disponíveis',
    help: [
      ['help', 'esta lista'],
      ['whoami', 'a versão curta'],
      ['neofetch', 'infos do sistema, com o logo do Arch'],
      ['ls', 'lista as seções desta página'],
      ['cd <seção>', 'rola até uma seção'],
      ['stack', 'o que eu uso e o que estou aprendendo'],
      ['projects', 'o que eu construí'],
      ['contact', 'como falar comigo'],
      ['art [nome]', 'arte ASCII: arch, invader, rain, code, palette'],
      ['clear', 'limpa a tela'],
    ],
    labels: {
      now: 'agora',
      role: 'função',
      location: 'local',
      os: 'so',
      shell: 'shell',
      editor: 'editor',
      wm: 'wm',
      using: 'uso hoje',
      learning: 'aprendendo',
    },
    role: 'Estudante de Desenvolvimento Web',
    notFound: "comando não encontrado: {cmd}. tente 'help'.",
    jumping: 'abrindo {arg}...',
    noSection: 'seção inexistente: {arg}',
    needsArg: "cd precisa de uma seção. tente 'ls' antes.",
    noArt: 'não existe arte chamada {arg}. tente: arch, invader, rain, code, palette',
    sudo: 'este incidente será reportado.',
    exit: 'não há saída. isto é um portfólio.',
    demo: 'demo',
    demoDone: "sua vez — digite 'help'.",
    empty: '',
  },
}
