const GITHUB_USERNAME = 'isaquevereda';

const translations = {
  pt: {
    'nav.about': 'Sobre',
    'nav.experience': 'Carreira',
    'nav.consultancy': 'Consultoria',
    'nav.skills': 'Stack',
    'nav.projects': 'GitHub',
    'nav.education': 'Formação',
    'nav.contact': 'Contato',
    'hero.badge': '5+ anos em TI • Oracle CX Sales & Full-Stack TypeScript',
    'hero.greeting': 'Olá, eu sou',
    'hero.subtitle':
      'Desenvolvedor Pleno especializado no ecossistema <strong>Oracle CX</strong> (OSC, CPQ, Incentive Compensation e OCI) e engenheiro <strong>Full-Stack</strong> (TypeScript, Next.js, React, Node.js e PHP). Transformo regras de negócio complexas em integrações resilientes e produtos digitais prontos para escala.',
    'trait.smiling': 'Sorridente',
    'trait.objective': 'Objetivo',
    'trait.determined': 'Determinado',
    'trait.helpful': 'Prestativo',
    'hero.ctaPrimary': 'Vamos conversar',
    'hero.printCv': 'Imprimir / PDF',
    'hero.yearsExp': 'Anos em TI',
    'hero.oracleCerts': 'Certificações Oracle',
    'hero.publicRepos': 'Repos no GitHub',
    'about.kicker': 'Essência & Perfil',
    'about.title': 'Muito além do código: como eu trabalho',
    'about.p1':
      'Sou Técnico em Desenvolvimento de Sistemas pela <strong>ETEC Jorge Street</strong> e Tecnólogo em Gestão da Tecnologia da Informação pela <strong>UNIP</strong>, com formação Full-Stack pelo <strong>Instituto PROA</strong>. Ao longo de mais de 5 anos na área de tecnologia, construí uma carreira unindo visão de negócio, arquitetura de integrações e entrega prática.',
    'about.p2':
      'Atualmente atuo como <strong>Desenvolvedor e Configurador Pleno</strong> na <strong>Infinity</strong>, resolvendo desafios complexos no ecossistema Oracle CX (Sales Cloud, CPQ, Incentive Compensation e OCI) para diferentes clientes corporativos. Acredito que tecnologia só faz sentido quando simplifica a rotina das pessoas e gera resultado real.',
    'about.langPt': 'Português (Nativo)',
    'about.langEn': 'Inglês (Intermediário)',
    'qualities.q1Title': 'Sorridente & Comunicativo',
    'qualities.q1Desc':
      'Levo leveza e boa energia para o dia a dia, facilitando o diálogo entre times técnicos e áreas de negócio.',
    'qualities.q2Title': 'Objetivo',
    'qualities.q2Desc':
      'Foco claro na causa raiz do problema, priorizando soluções simples, escaláveis e que entregam valor rápido.',
    'qualities.q3Title': 'Determinado',
    'qualities.q3Desc':
      'Não recuo diante de integrações difíceis ou incidentes críticos — investigo até destravar e estabilizar.',
    'qualities.q4Title': 'Prestativo & Colaborativo',
    'qualities.q4Desc':
      'Sempre pronto para apoiar colegas, revisar código, compartilhar aprendizados e somar com a equipe.',
    'exp.kicker': 'Trajetória',
    'exp.title': 'Experiência Profissional',
    'exp.currentBadge': 'Atual',
    'exp.infinityDesc':
      'Atuação na equipe de sustentação e evolução, desenvolvendo customizações, automações e melhorias para ambientes de CRM corporativos com ferramentas Oracle (<strong>OSC</strong>, <strong>CPQ</strong>, <strong>Incentive Compensation</strong> e <strong>OCI</strong>). Uso intensivo de <strong>BML (CPQ Language)</strong>, <strong>Groovy Script</strong> e <strong>JavaScript</strong>, além de desenho e manutenção de integrações <strong>REST</strong> e <strong>SOAP</strong> com múltiplos sistemas externos.',
    'exp.r2sisDesc':
      'Desenvolvimento de sistemas Web Full-Stack utilizando <strong>PHP</strong>, <strong>JavaScript</strong>, <strong>HTML5</strong> e <strong>CSS3</strong>, com frameworks e bibliotecas como <strong>CodeIgniter 3 e 4</strong>, <strong>jQuery</strong> e <strong>Bootstrap</strong>. Modelagem e manutenção de bancos de dados relacionais (<strong>MySQL</strong> e <strong>SQL Server</strong>) atuando com metodologia ágil <strong>Scrum</strong>.',
    'cons.kicker': 'Experiência Multiempresa (NDA-Safe)',
    'cons.title': 'Atuação em Clientes Corporativos via Consultoria',
    'cons.lead':
      'Por atuar em consultoria (Infinity), participei de projetos e sustentações em diversas empresas de grande porte. Em respeito a acordos de confidencialidade (NDA), os nomes dos clientes são preservados — abaixo estão as frentes técnicas e entregas realizadas nesses ambientes.',
    'cons.filterAll': 'Todas as frentes',
    'cons.c1Badge': 'Vendas & CRM Corporativo',
    'cons.c1Title': 'Customizações & Automações em Oracle Sales Cloud (OSC)',
    'cons.c1Desc':
      'Criação de triggers, validações de negócio, objetos customizados e rotinas automatizadas em Groovy Script para otimizar o funil comercial de equipes de vendas B2B.',
    'cons.c2Badge': 'Cotação & Precificação',
    'cons.c2Title': 'Motor de Regras & Propostas no Oracle CPQ',
    'cons.c2Desc':
      'Desenvolvimento e manutenção de regras de configuração, cálculo de descontos, aprovações e geração de propostas comerciais usando BML e JavaScript.',
    'cons.c3Badge': 'Performance Comercial',
    'cons.c3Title': 'Sustentação em Oracle Incentive Compensation',
    'cons.c3Desc':
      'Apoio técnico e ajustes em regras de comissionamento, apuração de metas e suporte contínuo às áreas financeiras e comerciais durante fechamentos mensais.',
    'cons.c4Badge': 'Arquitetura & APIs',
    'cons.c4Title': 'Integrações REST / SOAP & Ecossistema OCI',
    'cons.c4Desc':
      'Integração bidirecional entre Oracle CX, ERPs e serviços externos via APIs REST e SOAP, garantindo consistência de cadastros, pedidos e dados de clientes.',
    'skills.kicker': 'Competências',
    'skills.title': 'Stack Tecnológica & Ferramentas',
    'skills.fullstack': 'Desenvolvimento Full-Stack',
    'skills.data': 'IA, Automação, Cloud & Dados',
    'projects.kicker': 'Portfólio Técnico & Open Source',
    'projects.title': 'Últimos Projetos & GitHub',
    'projects.viewAll': 'Ver perfil completo',
    'projects.liveFeedTitle': 'Outros repositórios recentes no GitHub',
    'projects.loading': 'Carregando repositórios públicos de @isaquevereda...',
    'proj.liveDemo': 'Acessar App ↗',
    'proj.p1Badge': 'ERP • Produção / Full-Stack',
    'proj.p1Desc':
      'Sistema ERP web completo para gestão operacional, comercial, documental, financeira e fiscal de serviços ambientais. Inclui agenda inteligente, geração de PDFs/QR Codes, gráficos analíticos e testes automatizados.',
    'proj.p2Badge': 'SaaS • Gestão Setorial',
    'proj.p2Desc':
      'Plataforma web completa para gestão administrativa, organizacional e financeira do CREIO, centralizando indicadores em tempo real, cadastro de líderes, eventos, reuniões e exportação de relatórios em PDF e Excel.',
    'proj.p3Badge': 'Back-end • Arquitetura',
    'proj.p3Desc':
      'API REST para gerenciamento de usuários desenvolvida com foco em arquitetura limpa, desacoplamento de camadas e aplicação prática dos princípios SOLID em TypeScript.',
    'proj.p4Badge': 'Front-end • DevOps',
    'proj.p4Desc':
      'Plataforma de eventos e aulas em vídeo construída com React e TypeScript (deploy na Vercel), além de um guia prático passo a passo para instalação e uso de containers Docker.',
    'edu.kicker': 'Base Acadêmica',
    'edu.title': 'Formação & Certificações',
    'edu.academicTitle': 'Formação Acadêmica & Cursos',
    'edu.certsTitle': 'Certificações Oficiais',
    'contact.kicker': 'Próximo Passo',
    'contact.title': 'Vamos construir algo juntos?',
    'contact.desc':
      'Estou sempre aberto a trocar ideias sobre tecnologia, ecossistema Oracle CX, desenvolvimento Full-Stack e novos desafios profissionais.',
    'footer.rights': 'Desenvolvido com objetividade, dedicação e um sorriso.'
  },
  en: {
    'nav.about': 'About',
    'nav.experience': 'Career',
    'nav.consultancy': 'Consultancy',
    'nav.skills': 'Tech Stack',
    'nav.projects': 'GitHub',
    'nav.education': 'Education',
    'nav.contact': 'Contact',
    'hero.badge': '5+ years in IT • Oracle CX Sales & Full-Stack TypeScript',
    'hero.greeting': 'Hi, I am',
    'hero.subtitle':
      'Mid-level Developer specialized in the <strong>Oracle CX</strong> ecosystem (OSC, CPQ, Incentive Compensation & OCI) and <strong>Full-Stack</strong> engineer (TypeScript, Next.js, React, Node.js, PHP). I turn complex business rules into resilient integrations and scalable digital products.',
    'trait.smiling': 'Approachable',
    'trait.objective': 'Objective',
    'trait.determined': 'Determined',
    'trait.helpful': 'Helpful',
    'hero.ctaPrimary': "Let's talk",
    'hero.printCv': 'Print / PDF',
    'hero.yearsExp': 'Years in IT',
    'hero.oracleCerts': 'Oracle Certifications',
    'hero.publicRepos': 'GitHub Repos',
    'about.kicker': 'Essence & Profile',
    'about.title': 'Beyond code: how I work',
    'about.p1':
      'I hold a Technical degree in Systems Development from <strong>ETEC Jorge Street</strong>, a degree in IT Management from <strong>UNIP</strong>, and Full-Stack Web training from <strong>Instituto PROA</strong>. Over 5+ years in tech, I have combined business acumen, integration architecture, and hands-on delivery.',
    'about.p2':
      'I currently work as a <strong>Mid-level Developer & Configurator</strong> at <strong>Infinity</strong>, solving complex challenges across Oracle CX (Sales Cloud, CPQ, Incentive Compensation, and OCI) for enterprise clients. I believe technology only matters when it simplifies people’s work and delivers measurable value.',
    'about.langPt': 'Portuguese (Native)',
    'about.langEn': 'English (Intermediate)',
    'qualities.q1Title': 'Smiling & Communicative',
    'qualities.q1Desc':
      'I bring positive energy to daily collaboration, bridging the gap between engineering teams and business stakeholders.',
    'qualities.q2Title': 'Objective',
    'qualities.q2Desc':
      'Clear focus on root causes, prioritizing clean, scalable solutions that deliver value quickly.',
    'qualities.q3Title': 'Determined',
    'qualities.q3Desc':
      'I don’t back down from tough integrations or critical incidents — I investigate until everything is unblocked and stable.',
    'qualities.q4Title': 'Helpful & Collaborative',
    'qualities.q4Desc':
      'Always ready to support teammates, review code, share knowledge, and help the whole squad succeed.',
    'exp.kicker': 'Career Path',
    'exp.title': 'Professional Experience',
    'exp.currentBadge': 'Current',
    'exp.infinityDesc':
      'Part of the sustainment and continuous-improvement team, building customizations, automations, and enhancements for enterprise CRM environments with Oracle tools (<strong>OSC</strong>, <strong>CPQ</strong>, <strong>Incentive Compensation</strong>, and <strong>OCI</strong>). Daily work with <strong>BML (CPQ Language)</strong>, <strong>Groovy Script</strong>, and <strong>JavaScript</strong>, plus <strong>REST</strong> and <strong>SOAP</strong> integrations.',
    'exp.r2sisDesc':
      'Full-Stack Web development using <strong>PHP</strong>, <strong>JavaScript</strong>, <strong>HTML5</strong>, and <strong>CSS3</strong>, with frameworks and libraries such as <strong>CodeIgniter 3 & 4</strong>, <strong>jQuery</strong>, and <strong>Bootstrap</strong>. Relational database modeling (<strong>MySQL</strong> & <strong>SQL Server</strong>) under <strong>Scrum</strong> agile practices.',
    'cons.kicker': 'Multi-Client Experience (NDA-Safe)',
    'cons.title': 'Enterprise Client Engagements via Consultancy',
    'cons.lead':
      'Working at a consultancy (Infinity), I have contributed to projects and sustainment across several large enterprises. Respecting non-disclosure agreements (NDAs), client names are kept confidential — below are the technical workstreams delivered.',
    'cons.filterAll': 'All workstreams',
    'cons.c1Badge': 'Sales & Enterprise CRM',
    'cons.c1Title': 'Customizations & Automations in Oracle Sales Cloud (OSC)',
    'cons.c1Desc':
      'Development of triggers, business validations, custom objects, and automated Groovy Script routines to streamline B2B sales pipelines.',
    'cons.c2Badge': 'Quoting & Pricing',
    'cons.c2Title': 'Rules Engine & Proposals in Oracle CPQ',
    'cons.c2Desc':
      'Implementation and maintenance of configuration rules, discount calculations, approval workflows, and commercial proposals using BML and JavaScript.',
    'cons.c3Badge': 'Sales Performance',
    'cons.c3Title': 'Oracle Incentive Compensation Sustainment',
    'cons.c3Desc':
      'Technical support and adjustments to commission rules, quota tracking, and ongoing assistance to finance and sales operations during monthly closings.',
    'cons.c4Badge': 'Architecture & APIs',
    'cons.c4Title': 'REST / SOAP Integrations & OCI Ecosystem',
    'cons.c4Desc':
      'Bidirectional integration between Oracle CX, ERPs, and external services via REST and SOAP APIs, ensuring data consistency across accounts and orders.',
    'skills.kicker': 'Capabilities',
    'skills.title': 'Tech Stack & Tools',
    'skills.fullstack': 'Full-Stack Development',
    'skills.data': 'AI, Automation, Cloud & Data',
    'projects.kicker': 'Technical Portfolio & Open Source',
    'projects.title': 'Latest Projects & GitHub',
    'projects.viewAll': 'View full profile',
    'projects.liveFeedTitle': 'Other recent repositories on GitHub',
    'projects.loading': 'Loading public repositories from @isaquevereda...',
    'proj.liveDemo': 'Live App ↗',
    'proj.p1Badge': 'ERP • Production / Full-Stack',
    'proj.p1Desc':
      'End-to-end web ERP for operational, commercial, documental, financial, and tax service management. Features smart scheduling, PDF/QR Code generation, analytics charts, and automated testing.',
    'proj.p2Badge': 'SaaS • Sector Management',
    'proj.p2Desc':
      'Full-featured administrative, organizational, and financial management platform with real-time KPI dashboards, leader directory, event tracking, and PDF/Excel report exports.',
    'proj.p3Badge': 'Back-end • Architecture',
    'proj.p3Desc':
      'REST API for user management built around clean architecture, layered decoupling, and practical SOLID principles in TypeScript.',
    'proj.p4Badge': 'Front-end • DevOps',
    'proj.p4Desc':
      'Video learning platform built with React and TypeScript (deployed on Vercel), plus a hands-on step-by-step Docker setup and containerization guide.',
    'edu.kicker': 'Academic Background',
    'edu.title': 'Education & Certifications',
    'edu.academicTitle': 'Degrees & Training',
    'edu.certsTitle': 'Official Certifications',
    'contact.kicker': 'Next Step',
    'contact.title': "Let's build something together?",
    'contact.desc':
      'Always open to connecting about technology, the Oracle CX ecosystem, Full-Stack engineering, and new professional challenges.',
    'footer.rights': 'Built with objectivity, dedication, and a smile.'
  }
};

let currentLang = localStorage.getItem('portfolio-lang') || 'pt';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('portfolio-lang', lang);
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.getElementById('lang-label').textContent = lang === 'pt' ? 'EN' : 'PT';

  const dict = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio-theme-v2', theme);
  const sun = document.getElementById('icon-sun');
  const moon = document.getElementById('icon-moon');
  if (theme === 'light') {
    sun.classList.add('hidden');
    moon.classList.remove('hidden');
  } else {
    sun.classList.remove('hidden');
    moon.classList.add('hidden');
  }
}

async function loadGitHubData() {
  const statusEl = document.getElementById('github-status');
  const gridEl = document.getElementById('github-repos');
  const countEl = document.getElementById('gh-repos-count');

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=9`)
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error('GitHub API unavailable');
    }

    const user = await userRes.json();
    const repos = await reposRes.json();

    if (typeof user.public_repos === 'number') {
      countEl.textContent = String(user.public_repos);
    }

    const visibleRepos = Array.isArray(repos)
      ? repos.filter((repo) => !repo.fork).slice(0, 6)
      : [];

    if (visibleRepos.length === 0) {
      statusEl.textContent =
        currentLang === 'pt'
          ? 'Nenhum repositório público encontrado no momento. Acesse o perfil diretamente no GitHub.'
          : 'No public repositories found right now. Visit the GitHub profile directly.';
      return;
    }

    statusEl.classList.add('hidden');
    gridEl.innerHTML = visibleRepos
      .map(
        (repo) => `
        <a class="card repo-card" href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
          <div>
            <h3>${escapeHtml(repo.name)}</h3>
            <p>${escapeHtml(repo.description || (currentLang === 'pt' ? 'Projeto desenvolvido no GitHub.' : 'Project hosted on GitHub.'))}</p>
          </div>
          <div class="repo-footer">
            <span>${escapeHtml(repo.language || 'Code')}</span>
            <span>★ ${repo.stargazers_count ?? 0}</span>
          </div>
        </a>
      `
      )
      .join('');
  } catch {
    countEl.textContent = 'GitHub';
    statusEl.innerHTML =
      currentLang === 'pt'
        ? `Não foi possível carregar a lista automática agora. <a href="https://github.com/${GITHUB_USERNAME}" target="_blank" rel="noopener noreferrer" style="color: var(--accent-2);">Abrir github.com/${GITHUB_USERNAME} ↗</a>`
        : `Could not load repositories automatically right now. <a href="https://github.com/${GITHUB_USERNAME}" target="_blank" rel="noopener noreferrer" style="color: var(--accent-2);">Open github.com/${GITHUB_USERNAME} ↗</a>`;
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function setupConsultancyFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.consultancy-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      cards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = String(new Date().getFullYear());

  const savedTheme = localStorage.getItem('portfolio-theme-v2') || 'light';
  applyTheme(savedTheme);
  applyLanguage(currentLang);

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  document.getElementById('lang-toggle').addEventListener('click', () => {
    applyLanguage(currentLang === 'pt' ? 'en' : 'pt');
  });

  document.getElementById('print-cv').addEventListener('click', () => {
    window.print();
  });

  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  menuToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('hidden');
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileNav.classList.add('hidden'));
  });

  setupConsultancyFilters();
  loadGitHubData();
});
