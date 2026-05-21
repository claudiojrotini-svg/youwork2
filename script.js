/* ═══════════════════════════════════════════════════════════
   YOUWORK · script.js  —  v4.0 Premium SaaS Edition
   IA real, Chat Facebook, 50+ Profissionais, Avaliações
═══════════════════════════════════════════════════════════ */
'use strict';

/* ─── DADOS: 50 PROFISSIONAIS ───────────────────────────── */
const PROFESSIONALS = [
  { id:1,  initials:'MF', name:'Marcos Ferreira',    role:'Eletricista Residencial',       rating:4.9, reviews:127, distance:'1.2 km', response:'5 min',  gradient:'linear-gradient(135deg,#667eea,#764ba2)', category:'eletricista',   verified:true,  price:'R$ 80–400',    city:'São Paulo, SP',   exp:'8 anos',  bio:'Especialista em instalações elétricas residenciais e comerciais, SPDA e automação.' },
  { id:2,  initials:'JL', name:'Julia Lopes',          role:'Designer UI/UX',                rating:5.0, reviews:89,  distance:'0.8 km', response:'3 min',  gradient:'linear-gradient(135deg,#f093fb,#f5576c)', category:'design',        verified:true,  price:'R$ 150–800',   city:'São Paulo, SP',   exp:'5 anos',  bio:'Criação de interfaces digitais intuitivas e experiências de usuário memoráveis.' },
  { id:3,  initials:'CS', name:'Carlos Santos',        role:'Consultor de Negócios',         rating:4.8, reviews:64,  distance:'2.1 km', response:'8 min',  gradient:'linear-gradient(135deg,#4facfe,#00f2fe)', category:'consultoria',   verified:true,  price:'R$ 200–600',   city:'São Paulo, SP',   exp:'12 anos', bio:'Estratégia empresarial, planejamento financeiro e crescimento de negócios locais.' },
  { id:4,  initials:'PR', name:'Paula Ramos',           role:'Psicóloga Clínica',             rating:5.0, reviews:201, distance:'1.5 km', response:'10 min', gradient:'linear-gradient(135deg,#a18cd1,#fbc2eb)', category:'saúde',         verified:true,  price:'R$ 150–250',   city:'São Paulo, SP',   exp:'9 anos',  bio:'Terapia cognitivo-comportamental, ansiedade, depressão e desenvolvimento pessoal.' },
  { id:5,  initials:'TN', name:'Tiago Nunes',           role:'Jardineiro Paisagista',         rating:4.7, reviews:48,  distance:'3.0 km', response:'12 min', gradient:'linear-gradient(135deg,#43e97b,#38f9d7)', category:'jardinagem',    verified:false, price:'R$ 100–350',   city:'Curitiba, PR',    exp:'6 anos',  bio:'Paisagismo residencial e comercial, manutenção e criação de jardins únicos.' },
  { id:6,  initials:'RA', name:'Renata Alves',          role:'Montadora de Móveis',           rating:4.9, reviews:93,  distance:'0.5 km', response:'4 min',  gradient:'linear-gradient(135deg,#f7971e,#ffd200)', category:'montagem',      verified:true,  price:'R$ 120–300',   city:'São Paulo, SP',   exp:'4 anos',  bio:'Montagem e desmontagem de móveis de todos os fabricantes com precisão e rapidez.' },
  { id:7,  initials:'DM', name:'Diego Martins',         role:'Técnico em TI / Suporte',       rating:4.8, reviews:72,  distance:'2.4 km', response:'6 min',  gradient:'linear-gradient(135deg,#30cfd0,#330867)', category:'programador',   verified:true,  price:'R$ 100–500',   city:'São Paulo, SP',   exp:'7 anos',  bio:'Suporte técnico, redes, manutenção de computadores e instalação de sistemas.' },
  { id:8,  initials:'FC', name:'Fernanda Costa',        role:'Limpeza Residencial',           rating:5.0, reviews:156, distance:'1.0 km', response:'2 min',  gradient:'linear-gradient(135deg,#96fbc4,#f9f586)', category:'limpeza',       verified:true,  price:'R$ 80–200',    city:'São Paulo, SP',   exp:'5 anos',  bio:'Limpeza profissional residencial e comercial com produtos de qualidade.' },
  { id:9,  initials:'LO', name:'Lucas Oliveira',        role:'Programador Full-Stack',        rating:4.9, reviews:44,  distance:'1.8 km', response:'15 min', gradient:'linear-gradient(135deg,#2af598,#009efd)', category:'programador',   verified:true,  price:'R$ 80–200/h',  city:'Remoto',          exp:'6 anos',  bio:'Desenvolvimento de sistemas web, APIs RESTful, React, Node.js e bancos de dados.' },
  { id:10, initials:'BM', name:'Beatriz Moura',         role:'Psicóloga / Terapeuta',         rating:4.8, reviews:118, distance:'2.0 km', response:'20 min', gradient:'linear-gradient(135deg,#feada6,#f5efef)', category:'saúde',         verified:true,  price:'R$ 180–280',   city:'Belo Horizonte, MG', exp:'11 anos', bio:'Psicoterapia de abordagem humanista, relacionamentos e autoconhecimento.' },
  { id:11, initials:'RS', name:'Rafael Souza',          role:'Eletricista Comercial',         rating:4.7, reviews:61,  distance:'3.5 km', response:'7 min',  gradient:'linear-gradient(135deg,#fccb90,#d57eeb)', category:'eletricista',   verified:false, price:'R$ 150–600',   city:'São Paulo, SP',   exp:'10 anos', bio:'Instalações elétricas industriais, quadros elétricos e projetos completos.' },
  { id:12, initials:'GA', name:'Giovana Assis',         role:'Designer Gráfico',              rating:5.0, reviews:77,  distance:'1.1 km', response:'5 min',  gradient:'linear-gradient(135deg,#e0c3fc,#8ec5fc)', category:'design',        verified:true,  price:'R$ 100–600',   city:'Rio de Janeiro, RJ', exp:'7 anos', bio:'Criação de identidades visuais, logotipos, materiais gráficos e branding.' },
  { id:13, initials:'AT', name:'Ana Torres',            role:'Tatuadora Profissional',        rating:4.9, reviews:213, distance:'1.4 km', response:'8 min',  gradient:'linear-gradient(135deg,#1a1a2e,#c05c7e)', category:'tatuagem',      verified:true,  price:'R$ 200–1.500', city:'São Paulo, SP',   exp:'9 anos',  bio:'Especialista em fine line, blackwork e aquarela. Portfolio no Instagram @ana.ink.' },
  { id:14, initials:'MP', name:'Marcos Pereira',        role:'Barbeiro Master',               rating:5.0, reviews:318, distance:'0.6 km', response:'5 min',  gradient:'linear-gradient(135deg,#2d3561,#c05c7e)', category:'barbearia',     verified:true,  price:'R$ 40–150',    city:'São Paulo, SP',   exp:'12 anos', bio:'Cortes masculinos, barba, pigmentação e penteados modernos. Estilo premium.' },
  { id:15, initials:'GR', name:'Gabriel Rocha',         role:'Mecânico Automotivo',           rating:4.8, reviews:98,  distance:'2.5 km', response:'10 min', gradient:'linear-gradient(135deg,#232526,#414345)', category:'mecânica',      verified:true,  price:'R$ 80–500',    city:'São Paulo, SP',   exp:'15 anos', bio:'Mecânica geral, diagnóstico eletrônico, freios, suspensão e revisões completas.' },
  { id:16, initials:'VL', name:'Viviane Lima',          role:'Encanadora Profissional',       rating:4.7, reviews:52,  distance:'1.9 km', response:'9 min',  gradient:'linear-gradient(135deg,#4e54c8,#8f94fb)', category:'construção',    verified:true,  price:'R$ 100–400',   city:'São Paulo, SP',   exp:'8 anos',  bio:'Instalações hidráulicas, reparos de vazamentos, boiler e sistemas de aquecimento.' },
  { id:17, initials:'PG', name:'Paulo Gomes',           role:'Pintor Residencial',            rating:4.6, reviews:87,  distance:'2.2 km', response:'11 min', gradient:'linear-gradient(135deg,#f2994a,#f2c94c)', category:'construção',    verified:false, price:'R$ 150–800',   city:'São Paulo, SP',   exp:'10 anos', bio:'Pintura interna e externa, texturas, revestimentos e restauração de fachadas.' },
  { id:18, initials:'IA', name:'Isabela Araújo',        role:'Arquiteta e Urbanista',         rating:5.0, reviews:34,  distance:'3.1 km', response:'20 min', gradient:'linear-gradient(135deg,#11998e,#38ef7d)', category:'arquitetura',   verified:true,  price:'R$ 300–2.000', city:'São Paulo, SP',   exp:'7 anos',  bio:'Projetos residenciais, comerciais, interiores e aprovações de prefeitura.' },
  { id:19, initials:'EC', name:'Eduardo Carvalho',      role:'Engenheiro Civil',              rating:4.9, reviews:41,  distance:'4.0 km', response:'30 min', gradient:'linear-gradient(135deg,#FC466B,#3F5EFB)', category:'construção',    verified:true,  price:'R$ 250–1.500', city:'São Paulo, SP',   exp:'14 anos', bio:'Estruturas, fundações, laudos técnicos e gerenciamento de obras.' },
  { id:20, initials:'SM', name:'Sofia Mendes',          role:'Social Media Manager',          rating:4.9, reviews:167, distance:'0.9 km', response:'3 min',  gradient:'linear-gradient(135deg,#ee0979,#ff6a00)', category:'marketing',     verified:true,  price:'R$ 800–3.000/mês', city:'Remoto', exp:'5 anos', bio:'Gestão de redes sociais, criação de conteúdo, Instagram, TikTok e LinkedIn.' },
  { id:21, initials:'RC', name:'Roberto Campos',        role:'Copywriter Sênior',             rating:4.8, reviews:92,  distance:'1.6 km', response:'4 min',  gradient:'linear-gradient(135deg,#56ab2f,#a8e063)', category:'marketing',     verified:true,  price:'R$ 150–500/texto', city:'Remoto', exp:'8 anos', bio:'Copywriting persuasivo para ads, landing pages, emails e vendas B2B/B2C.' },
  { id:22, initials:'MV', name:'Mateus Vieira',         role:'Editor de Vídeo Profissional',  rating:4.9, reviews:78,  distance:'2.3 km', response:'6 min',  gradient:'linear-gradient(135deg,#141E30,#243B55)', category:'audiovisual',   verified:true,  price:'R$ 200–1.200',  city:'São Paulo, SP',   exp:'6 anos',  bio:'Edição para YouTube, Reels, comerciais, documentários e conteúdo corporativo.' },
  { id:23, initials:'LP', name:'Larissa Pinto',         role:'Motion Designer',               rating:5.0, reviews:55,  distance:'1.3 km', response:'5 min',  gradient:'linear-gradient(135deg,#f953c6,#b91d73)', category:'audiovisual',   verified:true,  price:'R$ 400–2.000',  city:'São Paulo, SP',   exp:'5 anos',  bio:'Animações 2D/3D, motion graphics, vinhetas, opening e conteúdo para redes.' },
  { id:24, initials:'FB', name:'Felipe Braga',          role:'Fotógrafo Profissional',        rating:4.8, reviews:143, distance:'1.7 km', response:'7 min',  gradient:'linear-gradient(135deg,#0f0c29,#302b63)', category:'audiovisual',   verified:true,  price:'R$ 300–2.500',  city:'São Paulo, SP',   exp:'9 anos',  bio:'Fotografia de casamentos, eventos, produtos, retratos e ensaios fotográficos.' },
  { id:25, initials:'CT', name:'Camila Torres',         role:'Personal Trainer',              rating:5.0, reviews:189, distance:'0.7 km', response:'2 min',  gradient:'linear-gradient(135deg,#f46b45,#eea849)', category:'saúde',         verified:true,  price:'R$ 80–200/h',   city:'São Paulo, SP',   exp:'7 anos',  bio:'Treino personalizado, emagrecimento, hipertrofia e condicionamento físico.' },
  { id:26, initials:'NF', name:'Natália Fonseca',       role:'Nutricionista Esportiva',       rating:4.9, reviews:124, distance:'2.0 km', response:'8 min',  gradient:'linear-gradient(135deg,#16a085,#f4d03f)', category:'saúde',         verified:true,  price:'R$ 200–350',    city:'São Paulo, SP',   exp:'6 anos',  bio:'Planos alimentares personalizados para emagrecimento, ganho de massa e saúde.' },
  { id:27, initials:'AM', name:'André Monteiro',        role:'Dentista Clínico',              rating:4.9, reviews:87,  distance:'1.5 km', response:'15 min', gradient:'linear-gradient(135deg,#1CB5E0,#000851)', category:'saúde',         verified:true,  price:'R$ 150–800',    city:'São Paulo, SP',   exp:'10 anos', bio:'Clínica geral, limpeza, restaurações, clareamento e ortodontia.' },
  { id:28, initials:'JF', name:'Juliana Franco',        role:'Fisioterapeuta',                rating:5.0, reviews:96,  distance:'2.1 km', response:'10 min', gradient:'linear-gradient(135deg,#8e9eab,#eef2f3)', category:'saúde',         verified:true,  price:'R$ 120–250',    city:'São Paulo, SP',   exp:'8 anos',  bio:'Reabilitação ortopédica, dor crônica, RPG e pilates terapêutico.' },
  { id:29, initials:'HR', name:'Henrique Reis',         role:'Advogado Trabalhista',          rating:4.8, reviews:58,  distance:'3.2 km', response:'25 min', gradient:'linear-gradient(135deg,#3a1c71,#d76d77)', category:'consultoria',   verified:true,  price:'R$ 300–1.500',  city:'São Paulo, SP',   exp:'12 anos', bio:'Direito trabalhista, cível, contratos e assessoria jurídica empresarial.' },
  { id:30, initials:'CA', name:'Cláudia Amaral',        role:'Contadora e Fiscal',            rating:4.9, reviews:73,  distance:'2.8 km', response:'15 min', gradient:'linear-gradient(135deg,#0052D4,#4364F7)', category:'consultoria',   verified:true,  price:'R$ 200–800',    city:'São Paulo, SP',   exp:'13 anos', bio:'Contabilidade, declaração IR, abertura de empresa, MEI e planejamento tributário.' },
  { id:31, initials:'CL', name:'Chef Lucas',            role:'Chef de Cozinha',               rating:5.0, reviews:112, distance:'1.1 km', response:'6 min',  gradient:'linear-gradient(135deg,#DA4453,#89216B)', category:'gastronomia',   verified:true,  price:'R$ 400–1.800',  city:'São Paulo, SP',   exp:'10 anos', bio:'Jantares privados, eventos, catering e aulas de culinária especializadas.' },
  { id:32, initials:'PP', name:'Patricia Paes',         role:'Confeiteira Profissional',      rating:5.0, reviews:201, distance:'0.9 km', response:'4 min',  gradient:'linear-gradient(135deg,#ff9a9e,#fecfef)', category:'gastronomia',   verified:true,  price:'R$ 150–600',    city:'São Paulo, SP',   exp:'7 anos',  bio:'Bolos artísticos, doces finos, casamentos e eventos corporativos personalizados.' },
  { id:33, initials:'AE', name:'Alexandre Elias',       role:'Especialista em Automação',     rating:4.9, reviews:46,  distance:'2.6 km', response:'12 min', gradient:'linear-gradient(135deg,#355C7D,#68B684)', category:'automação',     verified:true,  price:'R$ 500–3.000',  city:'São Paulo, SP',   exp:'8 anos',  bio:'Automação residencial, IoT, Smart Home, Alexa/Google Home e sistemas integrados.' },
  { id:34, initials:'DP', name:'Daniel Porto',          role:'Desenvolvedor Mobile',          rating:4.8, reviews:38,  distance:'2.9 km', response:'10 min', gradient:'linear-gradient(135deg,#0575E6,#021B79)', category:'programador',   verified:true,  price:'R$ 80–250/h',   city:'Remoto',          exp:'5 anos',  bio:'Apps iOS e Android com React Native e Flutter. Publicação nas lojas incluída.' },
  { id:35, initials:'MS', name:'Marina Silveira',       role:'Analista de Dados / BI',        rating:5.0, reviews:29,  distance:'3.4 km', response:'20 min', gradient:'linear-gradient(135deg,#8360c3,#2ebf91)', category:'programador',   verified:true,  price:'R$ 100–300/h',  city:'Remoto',          exp:'6 anos',  bio:'Power BI, Python, SQL, dashboards e relatórios executivos para tomada de decisão.' },
  { id:36, initials:'JP', name:'João Paulo',            role:'DevOps & Cloud Engineer',       rating:4.9, reviews:33,  distance:'1.7 km', response:'8 min',  gradient:'linear-gradient(135deg,#1e3c72,#2a5298)', category:'programador',   verified:true,  price:'R$ 100–300/h',  city:'Remoto',          exp:'7 anos',  bio:'AWS, Azure, CI/CD, Docker, Kubernetes e infraestrutura como código.' },
  { id:37, initials:'VB', name:'Vanessa Borba',         role:'UX Researcher',                 rating:4.8, reviews:41,  distance:'2.0 km', response:'7 min',  gradient:'linear-gradient(135deg,#B24592,#F15F79)', category:'design',        verified:true,  price:'R$ 120–400/h',  city:'São Paulo, SP',   exp:'5 anos',  bio:'Pesquisa com usuários, testes de usabilidade, personas e jornada do cliente.' },
  { id:38, initials:'FN', name:'Fernando Neto',         role:'Especialista SEO',              rating:4.7, reviews:66,  distance:'1.3 km', response:'5 min',  gradient:'linear-gradient(135deg,#0099F7,#F11712)', category:'marketing',     verified:false, price:'R$ 1.000–4.000/mês', city:'Remoto', exp:'9 anos', bio:'SEO técnico e on-page, link building, auditoria e crescimento orgânico.' },
  { id:39, initials:'AG', name:'Amanda Guimarães',      role:'Gestora de Tráfego Pago',       rating:4.9, reviews:88,  distance:'0.8 km', response:'4 min',  gradient:'linear-gradient(135deg,#f64f59,#c471ed)', category:'marketing',     verified:true,  price:'R$ 1.200–5.000/mês', city:'Remoto', exp:'6 anos', bio:'Google Ads, Meta Ads, campanhas de performance e ROAS otimizado.' },
  { id:40, initials:'RD', name:'Rodrigo Duarte',        role:'Produtor Musical',              rating:5.0, reviews:57,  distance:'2.2 km', response:'9 min',  gradient:'linear-gradient(135deg,#373B44,#4286f4)', category:'audiovisual',   verified:true,  price:'R$ 500–3.000',  city:'São Paulo, SP',   exp:'11 anos', bio:'Produção musical, mixagem, masterização e trilhas para publicidade.' },
  { id:41, initials:'KS', name:'Karen Souza',           role:'Professora de Inglês',          rating:5.0, reviews:134, distance:'1.0 km', response:'5 min',  gradient:'linear-gradient(135deg,#36D1DC,#5B86E5)', category:'educação',      verified:true,  price:'R$ 60–120/h',   city:'São Paulo, SP',   exp:'8 anos',  bio:'Inglês conversacional, business English, IELTS, TOEFL e fluência garantida.' },
  { id:42, initials:'HN', name:'Hugo Nascimento',       role:'Professor de Matemática',       rating:4.9, reviews:91,  distance:'1.6 km', response:'6 min',  gradient:'linear-gradient(135deg,#7F7FD5,#91EAE4)', category:'educação',      verified:true,  price:'R$ 60–100/h',   city:'São Paulo, SP',   exp:'7 anos',  bio:'Reforço escolar, ENEM, vestibulares e concursos públicos de matemática.' },
  { id:43, initials:'LB', name:'Laura Bastos',          role:'Dog Walker e Pet Sitter',       rating:5.0, reviews:178, distance:'0.4 km', response:'2 min',  gradient:'linear-gradient(135deg,#f9d423,#ff4e50)', category:'pets',          verified:true,  price:'R$ 40–120',     city:'São Paulo, SP',   exp:'4 anos',  bio:'Passeio de pets, hospedagem, adestramento básico e banho e tosa.' },
  { id:44, initials:'JC', name:'José Carlos',           role:'Pedreiro e Construtor',         rating:4.8, reviews:67,  distance:'3.8 km', response:'14 min', gradient:'linear-gradient(135deg,#544a7d,#ffd452)', category:'construção',    verified:false, price:'R$ 150–600/dia', city:'São Paulo, SP',  exp:'20 anos', bio:'Alvenaria, revestimentos, pisos, reformas e construção de alto padrão.' },
  { id:45, initials:'WM', name:'Wilson Melo',           role:'Marceneiro Master',             rating:4.9, reviews:54,  distance:'4.2 km', response:'18 min', gradient:'linear-gradient(135deg,#8B4513,#D2691E)', category:'marcenaria',    verified:true,  price:'R$ 200–2.000',  city:'São Paulo, SP',   exp:'16 anos', bio:'Móveis planejados, reformas, restauração de madeira e marcenaria artesanal.' },
  { id:46, initials:'IO', name:'Igor Oliveira',         role:'Serralheiro e Soldador',        rating:4.7, reviews:43,  distance:'3.0 km', response:'13 min', gradient:'linear-gradient(135deg,#485563,#29323c)', category:'construção',    verified:true,  price:'R$ 150–800',    city:'São Paulo, SP',   exp:'12 anos', bio:'Grades, portões, escadas, estruturas metálicas e soldagem MIG/TIG.' },
  { id:47, initials:'TG', name:'Thiago Gomes',          role:'Segurança Eletrônica',          rating:4.8, reviews:39,  distance:'2.7 km', response:'11 min', gradient:'linear-gradient(135deg,#1c1c1c,#8B0000)', category:'automação',     verified:true,  price:'R$ 300–1.500',  city:'São Paulo, SP',   exp:'9 anos',  bio:'CFTV, alarmes, controle de acesso, cercas elétricas e monitoramento 24h.' },
  { id:48, initials:'CB', name:'Cristina Barros',       role:'Redatora de Conteúdo',          rating:4.9, reviews:102, distance:'1.1 km', response:'3 min',  gradient:'linear-gradient(135deg,#ff6e7f,#bfe9ff)', category:'marketing',     verified:true,  price:'R$ 100–400/texto', city:'Remoto', exp:'6 anos', bio:'Blog posts, artigos, roteiros e conteúdo otimizado para SEO e conversão.' },
  { id:49, initials:'EF', name:'Estela Freitas',        role:'Decoradora de Interiores',      rating:5.0, reviews:68,  distance:'2.4 km', response:'9 min',  gradient:'linear-gradient(135deg,#c94b4b,#4b134f)', category:'arquitetura',   verified:true,  price:'R$ 500–3.000',  city:'São Paulo, SP',   exp:'7 anos',  bio:'Projetos de interiores, conceito, paleta de cores, móveis e execução completa.' },
  { id:50, initials:'NL', name:'Nicolas Lima',          role:'Especialista em IA/ML',         rating:5.0, reviews:22,  distance:'2.0 km', response:'5 min',  gradient:'linear-gradient(135deg,#0f0c29,#302b63)', category:'programador',   verified:true,  price:'R$ 150–400/h',  city:'Remoto',          exp:'4 anos',  bio:'Modelos de machine learning, automação com IA, LLMs e integração de APIs de IA.' },
];

const JOBS = [
  { id:1, title:'Desenvolvedor Front-End',    company:'TechBR',   coInitials:'TB', coGrad:'linear-gradient(135deg,#667eea,#764ba2)', salary:'R$ 5.000–8.000', mode:'Remoto',    location:'São Paulo, SP',     tags:['React','Tailwind','TypeScript'] },
  { id:2, title:'Designer de Produtos',       company:'Criativa', coInitials:'CR', coGrad:'linear-gradient(135deg,#f093fb,#f5576c)', salary:'R$ 4.000–6.500', mode:'Híbrido',   location:'Curitiba, PR',      tags:['Figma','UX','Pesquisa'] },
  { id:3, title:'Especialista em Marketing',  company:'GrowthCo', coInitials:'GC', coGrad:'linear-gradient(135deg,#4facfe,#00f2fe)', salary:'R$ 3.500–5.500', mode:'Presencial', location:'Rio de Janeiro, RJ', tags:['SEO','Tráfego','Analytics'] },
  { id:4, title:'Analista Financeiro',        company:'Capital',  coInitials:'CP', coGrad:'linear-gradient(135deg,#43e97b,#38f9d7)', salary:'R$ 4.500–7.000', mode:'Híbrido',   location:'São Paulo, SP',     tags:['Excel','Financeiro','BI'] },
  { id:5, title:'Gerente de Projetos',        company:'Nexo',     coInitials:'NX', coGrad:'linear-gradient(135deg,#f7971e,#ffd200)', salary:'R$ 6.000–9.000', mode:'Remoto',    location:'Nacional',          tags:['Agile','Scrum','PMP'] },
  { id:6, title:'Suporte Técnico Senior',     company:'SysTech',  coInitials:'ST', coGrad:'linear-gradient(135deg,#30cfd0,#330867)', salary:'R$ 3.000–4.500', mode:'Presencial', location:'Belo Horizonte, MG', tags:['Windows','Redes','Linux'] },
  { id:7, title:'Analista de Dados',          company:'DataBR',   coInitials:'DB', coGrad:'linear-gradient(135deg,#8360c3,#2ebf91)', salary:'R$ 5.500–9.000', mode:'Remoto',    location:'Nacional',          tags:['Python','SQL','Power BI'] },
  { id:8, title:'Social Media Pleno',         company:'Agência X', coInitials:'AX', coGrad:'linear-gradient(135deg,#ee0979,#ff6a00)', salary:'R$ 2.800–4.200', mode:'Híbrido',  location:'São Paulo, SP',     tags:['Instagram','TikTok','Meta Ads'] },
];

const AC_SUGGESTIONS = [
  { icon:'⚡', label:'Eletricista',      cat:'Mais buscado' },
  { icon:'🎨', label:'Designer',         cat:'Em alta' },
  { icon:'🧠', label:'Psicólogo',        cat:'Mais buscado' },
  { icon:'🌿', label:'Jardinagem',       cat:'Popular' },
  { icon:'💻', label:'Programador',      cat:'Em alta' },
  { icon:'🔧', label:'Montagem',         cat:'Popular' },
  { icon:'🏠', label:'Limpeza',          cat:'Popular' },
  { icon:'💼', label:'Consultoria',      cat:'Empresas' },
  { icon:'🩺', label:'Nutricionista',    cat:'Saúde' },
  { icon:'📐', label:'Arquiteto',        cat:'Popular' },
  { icon:'🪒', label:'Barbeiro',         cat:'Em alta' },
  { icon:'🎭', label:'Tatuador',         cat:'Criativo' },
  { icon:'🚗', label:'Mecânico',         cat:'Popular' },
  { icon:'📸', label:'Fotógrafo',        cat:'Criativo' },
  { icon:'💪', label:'Personal Trainer', cat:'Saúde' },
  { icon:'📱', label:'Social Media',     cat:'Marketing' },
  { icon:'🤖', label:'IA e Automação',   cat:'Tecnologia' },
  { icon:'🎬', label:'Editor de Vídeo',  cat:'Audiovisual' },
];

/* ─── NAVEGAÇÃO SPA ─────────────────────────────────────── */
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => initReveal(), 100);
  }
}

function initPageLinks() {
  document.addEventListener('click', function(e) {
    const logo = e.target.closest('.hdr-logo');
    if (logo) { e.preventDefault(); showPage('home'); return; }
    const el = e.target.closest('[data-page]');
    if (!el) return;
    e.preventDefault();
    const page = el.getAttribute('data-page');
    if (page) showPage(page);
  });
}

/* ─── HEADER ────────────────────────────────────────────── */
function initHeader() {
  const header = document.getElementById('yw-header');
  if (!header) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        header.classList.toggle('scrolled', window.scrollY > 10);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ─── MOBILE NAV ─────────────────────────────────────────── */
function initMobileNav() {
  const toggle = document.getElementById('hdrToggle');
  const mobileNav = document.getElementById('hdrMobile');
  if (!toggle || !mobileNav) return;
  toggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    mobileNav.setAttribute('aria-hidden', String(!open));
    const spans = toggle.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
  mobileNav.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
      toggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
}

/* ─── AUTOCOMPLETE ──────────────────────────────────────── */
function initAutocomplete() {
  const input  = document.getElementById('hdrSearchInput');
  const box    = document.getElementById('hdrSearchBox');
  const acList = document.getElementById('hdrAutoComplete');
  if (!input || !acList) return;

  function renderAC(query) {
    const q = query.trim().toLowerCase();
    const filtered = q ? AC_SUGGESTIONS.filter(s => s.label.toLowerCase().includes(q)) : AC_SUGGESTIONS.slice(0, 8);
    if (!filtered.length) { acList.classList.remove('open'); return; }
    let html = '<div class="ac-divider">Sugestões</div>';
    filtered.forEach(s => {
      html += `<div class="ac-item" onclick="hdrSearch('${s.label}')">
        <span class="ac-icon">${s.icon}</span>
        <span class="ac-label">${s.label}</span>
        <span class="ac-cat">${s.cat}</span>
      </div>`;
    });
    acList.innerHTML = html;
    acList.classList.add('open');
  }

  input.addEventListener('focus', () => renderAC(input.value));
  input.addEventListener('input', () => renderAC(input.value));
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') hdrSearch(input.value);
    if (e.key === 'Escape') acList.classList.remove('open');
  });
  document.addEventListener('click', e => {
    if (!box.contains(e.target)) acList.classList.remove('open');
  });
}

function hdrSearch(term) {
  const input = document.getElementById('hdrSearchInput');
  if (input) input.value = term;
  document.getElementById('hdrAutoComplete')?.classList.remove('open');
  showPage('buscar');
  setTimeout(() => {
    const mainInput = document.getElementById('mainSearchInput');
    if (mainInput) { mainInput.value = term; doSearch(); }
  }, 150);
}

/* ─── SCROLL REVEAL ─────────────────────────────────────── */
function initReveal() {
  const elements = document.querySelectorAll('[data-reveal]:not(.in)');
  if (!elements.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || '0', 10);
        setTimeout(() => entry.target.classList.add('in'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  elements.forEach(el => observer.observe(el));
}

/* ─── PARTICLES ─────────────────────────────────────────── */
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = window.innerWidth < 768 ? 6 : 16;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'pt';
    const size = (Math.random() * 3 + 1.5) + 'px';
    p.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;width:${size};height:${size};--dx:${(Math.random()-.5)*200}px;--dy:${-(Math.random()*280+80)}px;animation-duration:${(Math.random()*12+8)}s;animation-delay:-${(Math.random()*12)}s;`;
    container.appendChild(p);
  }
}

/* ─── COUNTER ANIMATION ─────────────────────────────────── */
function initCounters() {
  const nums = document.querySelectorAll('[data-target]');
  if (!nums.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      const dur = 1400;
      const start = performance.now();
      function tick(now) {
        const t = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - t, 4);
        el.textContent = Math.floor(ease * target) + suffix;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  nums.forEach(el => observer.observe(el));
}

/* ─── RENDER PROFESSIONALS (Atualizado com Chat e Estrelas) ─── */
function renderProfessionals(list, containerId) {
  const grid = document.getElementById(containerId);
  if (!grid) return;

  grid.innerHTML = Array(6).fill(`<div class="prof-card skeleton"><div class="skel-av"></div><div class="skel-line"></div><div class="skel-line short"></div><div class="skel-line" style="margin-top:20px"></div></div>`).join('');

  setTimeout(() => {
    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 24px;color:var(--text3)">Nenhum profissional encontrado.</div>`;
      return;
    }

    grid.innerHTML = list.map(p => `
      <div class="prof-card" onclick="openProfile(${p.id})">
        <div class="prof-card-top">
          <div class="prof-av" style="background:${p.gradient}">${p.initials}</div>
          <div>
            <div class="prof-name">${p.name}</div>
            <div class="prof-role">${p.role}</div>
            ${p.verified ? '<span class="prof-badge">✓ Verificado</span>' : ''}
          </div>
        </div>
        <div class="prof-meta">
          <span class="prof-meta-star">★ ${p.rating}</span>
          <span>(${p.reviews})</span>
          <span>· ${p.distance}</span>
        </div>
        <div style="font-size:12.5px;color:var(--text3);margin-bottom:8px">${p.price} · ${p.city}</div>
        <div style="display:flex;gap:8px;margin-top:2px">
          <button class="prof-btn" style="flex:1" onclick="event.stopPropagation();openProfile(${p.id})">Ver perfil</button>
          <button class="prof-btn-chat" onclick="event.stopPropagation();openUserChat(${p.id})" title="Conversar">💬</button>
        </div>
      </div>
    `).join('');
  }, 700);
}

/* ─── SISTEMA DE AVALIAÇÃO CORRIGIDO ─────────────────────── */
function initRatingSystem() {
  const stars = document.querySelectorAll('.star-rating .star');
  stars.forEach(star => {
    star.addEventListener('click', () => {
      const val = star.getAttribute('data-value');
      document.getElementById('starRating').dataset.rating = val;
      stars.forEach((s, i) => s.classList.toggle('active', i < val));
    });
  });
}

function submitReview() {
  const ratingContainer = document.getElementById('starRating');
  const rating = ratingContainer ? ratingContainer.dataset.rating : 0;
  const text = document.getElementById('reviewText').value;

  if (rating == 0) {
    showToast('⚠️', 'Atenção', 'Selecione uma nota de 1 a 5 estrelas.');
    return;
  }

  // Adiciona a avaliação visualmente na lista
  const list = document.getElementById('reviewsList');
  if (list) {
    const div = document.createElement('div');
    div.className = 'review-item';
    div.innerHTML = `<div class="review-stars">${'★'.repeat(rating)}</div><p class="review-text">"${text}"</p><div class="review-auth">— Você · agora</div>`;
    list.prepend(div);
  }

  showToast('🌟', 'Avaliação enviada!', 'Obrigado pelo seu feedback!');
  document.getElementById('reviewText').value = '';
  ratingContainer.dataset.rating = 0;
  ratingContainer.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
}

// Garante que o chat saiba quem abrir
function openUserChat(id) {
    const p = PROFESSIONALS.find(x => x.id === id);
    if(p) {
        document.getElementById('ucName').textContent = p.name;
        document.getElementById('ucAvatar').textContent = p.initials;
        document.getElementById('ucAvatar').style.background = p.gradient;
        document.getElementById('userChatWindow').classList.add('open');
    }
}

/* ─── SEARCH ─────────────────────────────────────────────── */
function doSearch() {
  const q = (document.getElementById('mainSearchInput')?.value || '').trim().toLowerCase();
  const filtered = q ? PROFESSIONALS.filter(p => p.name.toLowerCase().includes(q) || p.role.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) : PROFESSIONALS;
  renderProfessionals(filtered, 'mainResultsGrid');
}

function filterProfessionals(btn, cat) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const filtered = cat === 'todos' ? PROFESSIONALS : PROFESSIONALS.filter(p => p.category === cat);
  renderProfessionals(filtered, 'mainResultsGrid');
  const input = document.getElementById('mainSearchInput');
  if (input) input.value = cat === 'todos' ? '' : cat;
}

let searchTimer;
document.addEventListener('input', e => {
  if (e.target.id === 'mainSearchInput') {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(doSearch, 260);
  }
});
document.addEventListener('keydown', e => {
  if (e.target.id === 'mainSearchInput' && e.key === 'Enter') doSearch();
});

/* ─── OPEN PROFILE ──────────────────────────────────────── */
let currentProfileId = null;
function openProfile(id) {
  const p = PROFESSIONALS.find(x => x.id === id);
  if (!p) return;
  currentProfileId = id;

  const el = id2 => document.getElementById(id2);
  if (el('profileAvatar')) { el('profileAvatar').style.background = p.gradient; el('profileAvatar').textContent = p.initials; }
  if (el('profileName'))  el('profileName').textContent  = p.name;
  if (el('profileRole'))  el('profileRole').textContent  = p.role;
  if (el('profileRating')) el('profileRating').textContent = p.rating;
  if (el('profileDist'))  el('profileDist').textContent  = p.distance + ' de você';
  if (el('profileResp'))  el('profileResp').textContent  = p.response;
  if (el('profileExp'))   el('profileExp').textContent   = p.exp + ' de experiência';
  if (el('profileBio'))   el('profileBio').textContent   = p.bio;
  if (el('profileCity'))  el('profileCity').textContent  = p.city;
  if (el('profilePrice')) el('profilePrice').textContent = p.price;

  showPage('perfil');
}

function goSearch(term) {
  showPage('buscar');
  setTimeout(() => {
    const input = document.getElementById('mainSearchInput');
    if (input) { input.value = term; doSearch(); }
  }, 150);
}

/* ─── RENDER JOBS ────────────────────────────────────────── */
function renderJobs() {
  const grid = document.getElementById('jobGrid');
  if (!grid) return;
  grid.innerHTML = JOBS.map(j => `
    <div class="job-card">
      <div class="job-top">
        <div class="job-co-av" style="background:${j.coGrad}">${j.coInitials}</div>
        <div><div class="job-title">${j.title}</div><div class="job-co">${j.company}</div></div>
      </div>
      <div class="job-meta"><span>📍 ${j.location}</span><span>🏠 ${j.mode}</span></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">${j.tags.map(t => `<span class="job-tag">${t}</span>`).join('')}</div>
      <div class="job-salary">${j.salary}</div>
      <button class="job-btn" onclick="showToast('📋','Candidatura enviada!','Sua candidatura para ${j.title} foi enviada.')">Candidatar-se</button>
    </div>
  `).join('');
}

/* ─── TOAST ─────────────────────────────────────────────── */
let toastTimer;
function showToast(icon, title, msg) {
  const toast = document.getElementById('globalToast');
  if (!toast) return;
  document.getElementById('toastIcon').textContent  = icon;
  document.getElementById('toastTitle').textContent = title;
  document.getElementById('toastMsg').textContent   = msg;
  const bar = toast.querySelector('.toast-bar');
  if (bar) { bar.style.animation = 'none'; requestAnimationFrame(() => { bar.style.animation = ''; }); }
  clearTimeout(toastTimer);
  toast.classList.remove('show');
  requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
}

/* ─── TRUST BAR ─────────────────────────────────────────── */
function initTrustBar() {
  const track = document.querySelector('.trust-track');
  if (!track) return;
  track.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
  track.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
}

/* ─── KEYBOARD ──────────────────────────────────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.getElementById('hdrAutoComplete')?.classList.remove('open');
    document.getElementById('hdrMobile')?.classList.remove('open');
    document.getElementById('globalToast')?.classList.remove('show');
    closeScheduleModal();
  }
});

/* ─── CSS: .page display ────────────────────────────────── */
(function injectPageCSS() {
  const style = document.createElement('style');
  style.textContent = `.page{display:none}.page.active{display:block;animation:fadePage .4s ease}@keyframes fadePage{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}`;
  document.head.appendChild(style);
})();

/* ══════════════════════════════════════════════════════════
   DARK MODE
══════════════════════════════════════════════════════════ */
function initDarkMode() {
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  const applyTheme = (dark) => {
    document.body.classList.toggle('dark-mode', dark);
    toggleBtn.textContent = dark ? '☀️' : '🌙';
  };

  applyTheme(localStorage.getItem('theme') === 'dark');

  toggleBtn.addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
    applyTheme(!isDark);
  });
}

/* ══════════════════════════════════════════════════════════
   MODAL DE AGENDAMENTO CORRIGIDO
══════════════════════════════════════════════════════════ */
let scheduleSubmitting = false;

function openScheduleModal() {
  const modal = document.getElementById('scheduleModal');
  if (!modal) return;
  scheduleSubmitting = false;
  const btn = modal.querySelector('.sm-confirm-btn');
  if (btn) { btn.disabled = false; btn.textContent = 'Confirmar Agendamento'; }
  modal.style.display = 'flex';
  requestAnimationFrame(() => modal.classList.add('open'));
}

function closeScheduleModal() {
  const modal = document.getElementById('scheduleModal');
  if (!modal) return;
  modal.classList.remove('open');
  setTimeout(() => { modal.style.display = 'none'; }, 300);
}

function confirmSchedule() {
  if (scheduleSubmitting) return;
  scheduleSubmitting = true;
  const btn = document.querySelector('.sm-confirm-btn');
  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="btn-loading-dot"></span><span class="btn-loading-dot"></span><span class="btn-loading-dot"></span>'; }
  setTimeout(() => {
    closeScheduleModal();
    scheduleSubmitting = false;
    showToast('🤝', 'Solicitação enviada com sucesso!', 'O profissional receberá seu pedido e entrará em contato em breve.');
  }, 1200);
}

document.addEventListener('click', e => {
  const modal = document.getElementById('scheduleModal');
  if (modal && e.target === modal) closeScheduleModal();
});

document.addEventListener('click', e => {
  if (e.target.matches('.sm-day, .sm-time')) {
    e.target.closest('.sm-days, .sm-times')?.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
  }
});

/* ══════════════════════════════════════════════════════════
   FACEBOOK MESSENGER STYLE MULTI-CHAT
══════════════════════════════════════════════════════════ */
const chatState = { chats: [], maxChats: 3 };

const chatReplies = [
  'Olá! Obrigado pelo contato 😊 Como posso ajudar?',
  'Ótimo! Quando seria o melhor horário para você?',
  'Posso atender essa semana sem problema.',
  'Me conta mais sobre o que você precisa 👍',
  'Tenho disponibilidade e posso passar um orçamento.',
  'Perfeito! Qual o endereço do serviço?',
  'Já realizei varios serviços assim, fica tranquilo!',
  'Meu preço para esse serviço é muito justo 😊',
];

function startDirectChat(proId) {
  const pro = PROFESSIONALS.find(p => p.id === proId);
  if (!pro) return;

  const existing = chatState.chats.find(c => c.id === proId);
  if (existing) {
    existing.minimized = false;
    renderChatDock();
    return;
  }

  if (chatState.chats.length >= chatState.maxChats) chatState.chats.shift();

  chatState.chats.push({
    id: proId,
    name: pro.name,
    initials: pro.initials,
    gradient: pro.gradient,
    role: pro.role,
    minimized: false,
    messages: [
      { from: 'them', text: `Olá! 👋 Vi que você acessou meu perfil. Sou ${pro.role.toLowerCase()} e estou disponível para atender você!`, time: 'agora' }
    ],
    unread: 0
  });

  renderChatDock();
  setTimeout(() => focusChatInput(proId), 200);
}

function renderChatDock() {
  let dock = document.getElementById('chatDock');
  if (!dock) {
    dock = document.createElement('div');
    dock.id = 'chatDock';
    dock.className = 'chat-dock';
    document.body.appendChild(dock);
  }

  dock.innerHTML = chatState.chats.map((chat, idx) => `
    <div class="chat-window ${chat.minimized ? 'minimized' : ''}" id="cw-${chat.id}" data-idx="${idx}">
      <div class="cw-header" onclick="toggleChatMinimize(${chat.id})" style="background:${chat.gradient}">
        <div class="cw-hav">${chat.initials}</div>
        <div class="cw-hinfo">
          <strong>${chat.name}</strong>
          <span class="cw-status"><span class="cw-dot"></span>Online</span>
        </div>
        <div class="cw-hbtns">
          <button onclick="event.stopPropagation();closeChat(${chat.id})" title="Fechar">✕</button>
        </div>
        ${chat.unread && chat.minimized ? `<span class="cw-badge">${chat.unread}</span>` : ''}
      </div>
      ${!chat.minimized ? `
      <div class="cw-body" id="cwb-${chat.id}">
        ${chat.messages.map(m => `
          <div class="cw-msg ${m.from === 'me' ? 'cw-me' : 'cw-them'}">
            ${m.from === 'them' ? `<div class="cw-msg-av" style="background:${chat.gradient}">${chat.initials[0]}</div>` : ''}
            <div class="cw-bubble">${m.text}<span class="cw-time">${m.time}</span></div>
          </div>
        `).join('')}
      </div>
      <div class="cw-input-area">
        <input type="text" class="cw-input" id="cwi-${chat.id}" placeholder="Mensagem..." onkeydown="if(event.key==='Enter')sendChatMsg(${chat.id})">
        <button class="cw-send" onclick="sendChatMsg(${chat.id})">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg>
        </button>
      </div>
      ` : ''}
    </div>
  `).join('');

  // Scroll bodies to bottom
  chatState.chats.forEach(chat => {
    if (!chat.minimized) {
      const body = document.getElementById(`cwb-${chat.id}`);
      if (body) body.scrollTop = body.scrollHeight;
    }
  });
}

function focusChatInput(proId) {
  document.getElementById(`cwi-${proId}`)?.focus();
}

function toggleChatMinimize(proId) {
  const chat = chatState.chats.find(c => c.id === proId);
  if (!chat) return;
  chat.minimized = !chat.minimized;
  if (!chat.minimized) chat.unread = 0;
  renderChatDock();
}

function closeChat(proId) {
  chatState.chats = chatState.chats.filter(c => c.id !== proId);
  renderChatDock();
}

function sendChatMsg(proId) {
  const input = document.getElementById(`cwi-${proId}`);
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  const chat = chatState.chats.find(c => c.id === proId);
  if (!chat) return;

  const now = new Date();
  const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2,'0')}`;

  chat.messages.push({ from: 'me', text, time });
  input.value = '';
  renderChatDock();

  // Simulated reply
  setTimeout(() => {
    const reply = chatReplies[Math.floor(Math.random() * chatReplies.length)];
    chat.messages.push({ from: 'them', text: reply, time });
    if (chat.minimized) chat.unread = (chat.unread || 0) + 1;
    renderChatDock();
  }, 800 + Math.random() * 1200);
}

// Override old openUserChat to use new system
function openUserChat() {
  if (currentProfileId) startDirectChat(currentProfileId);
  else if (PROFESSIONALS.length) startDirectChat(PROFESSIONALS[0].id);
}

/* ══════════════════════════════════════════════════════════
   SISTEMA DE AVALIAÇÕES COM ESTRELAS CLICÁVEIS
══════════════════════════════════════════════════════════ */
const ratingsStore = {};
let pendingRating = 0;

function initRatingSystem() {
  const container = document.getElementById('ratingStarsInput');
  if (!container) return;

  container.innerHTML = [1,2,3,4,5].map(n =>
    `<button class="rating-star-btn" data-val="${n}" onclick="setRating(${n})" onmouseover="hoverRating(${n})" onmouseout="resetHoverRating()">★</button>`
  ).join('');
}

function setRating(n) {
  pendingRating = n;
  updateStarDisplay(n);
}

function hoverRating(n) {
  updateStarDisplay(n);
}

function resetHoverRating() {
  updateStarDisplay(pendingRating);
}

function updateStarDisplay(n) {
  document.querySelectorAll('.rating-star-btn').forEach(btn => {
    const val = parseInt(btn.dataset.val);
    btn.classList.toggle('active', val <= n);
  });
}

function submitRating() {
  if (!pendingRating) { showToast('⚠️', 'Selecione uma nota', 'Clique nas estrelas para avaliar.'); return; }
  const comment = document.getElementById('ratingComment')?.value.trim() || '';
  if (!currentProfileId) return;

  if (!ratingsStore[currentProfileId]) ratingsStore[currentProfileId] = [];
  ratingsStore[currentProfileId].push({ rating: pendingRating, comment, date: 'agora' });

  // Append to review list
  const list = document.getElementById('reviewsList');
  if (list && comment) {
    const stars = '★'.repeat(pendingRating) + '☆'.repeat(5 - pendingRating);
    const div = document.createElement('div');
    div.className = 'review-item new-review';
    div.innerHTML = `<div class="review-stars">${stars}</div><p class="review-text">"${comment}"</p><div class="review-auth">— Você · agora</div>`;
    list.prepend(div);
    setTimeout(() => div.classList.remove('new-review'), 100);
  }

  pendingRating = 0;
  updateStarDisplay(0);
  if (document.getElementById('ratingComment')) document.getElementById('ratingComment').value = '';
  showToast('⭐', 'Avaliação enviada!', 'Obrigado pelo seu feedback. Ele ajuda outros usuários!');
}

/* ══════════════════════════════════════════════════════════
   IA REAL — GERAÇÃO DE PERFIL (Anthropic API)
══════════════════════════════════════════════════════════ */
async function generateAIProfile() {
  const profEl   = document.getElementById('aiProfileProfession');
  const descEl   = document.getElementById('aiProfileTextarea');
  const btn      = document.getElementById('aiGenerateBtn');
  const resultEl = document.getElementById('aiProfileResult');

  const profession  = profEl?.value.trim();
  const description = descEl?.value.trim();

  if (!profession || !description) {
    showToast('⚠️', 'Campos incompletos', 'Preencha a profissão e a descrição para gerar o perfil.');
    return;
  }

  btn.disabled = true;
  btn.innerHTML = '<span class="ai-loading-dots"><span></span><span></span><span></span></span> IA gerando perfil...';
  if (resultEl) resultEl.style.display = 'none';

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{
          role: 'user',
          content: `Você é especialista em marketing pessoal e perfis profissionais de alta conversão. 
Crie um perfil profissional COMPLETO e PERSUASIVO para atrair clientes no Brasil.
Profissão: ${profession}
Descrição fornecida: ${description}

Retorne SOMENTE um JSON válido com estas chaves:
{
  "headline": "título profissional atrativo e específico (ex: Eletricista Residencial Certificado | 8 anos | SP)",
  "bio": "bio profissional persuasiva em 3-4 frases que destaca diferenciais, resultados e conquistas",
  "skills": ["habilidade 1", "habilidade 2", "habilidade 3", "habilidade 4", "habilidade 5"],
  "pitch": "argumento de venda único em 1 frase poderosa"
}`
        }]
      })
    });

    const data = await response.json();
    const text = data.content.map(c => c.text || '').join('');
    const clean = text.replace(/```json|```/g, '').trim();
    const profile = JSON.parse(clean);

    if (resultEl) {
      resultEl.style.display = 'block';
      resultEl.innerHTML = `
        <div class="ai-result-box">
          <div class="ai-result-label">✨ Perfil gerado pela IA</div>
          <div class="ai-result-headline">${profile.headline}</div>
          <p class="ai-result-bio">${profile.bio}</p>
          <div class="ai-result-pitch">💡 "${profile.pitch}"</div>
          <div class="ai-result-skills">${(profile.skills || []).map(s => `<span class="skill-tag">${s}</span>`).join('')}</div>
          <button class="btn btn-primary btn-md" style="width:100%;margin-top:16px" onclick="showToast('✅','Perfil salvo!','Seu perfil profissional foi publicado na plataforma.')">
            ✓ Usar este perfil
          </button>
        </div>
      `;
      resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    showToast('🤖', 'Perfil criado com IA!', 'Seu perfil profissional foi gerado automaticamente.');

  } catch (err) {
    console.error('AI Error:', err);
    showToast('❌', 'Erro na IA', 'Verifique sua conexão e tente novamente.');
  } finally {
    btn.disabled = false;
    btn.innerHTML = '✦ Criar perfil com IA';
  }
}

/* ══════════════════════════════════════════════════════════
   MAP TOGGLE
══════════════════════════════════════════════════════════ */
function initMapToggle() {
  const btnGrid = document.getElementById('btnViewGrid');
  const btnMap  = document.getElementById('btnViewMap');
  const grid    = document.getElementById('mainResultsGrid');
  const mapCont = document.getElementById('mapViewContainer');
  if (btnGrid && btnMap) {
    btnGrid.addEventListener('click', () => {
      btnGrid.classList.add('active'); btnMap.classList.remove('active');
      grid.style.display = 'grid'; mapCont.style.display = 'none';
    });
    btnMap.addEventListener('click', () => {
      btnMap.classList.add('active'); btnGrid.classList.remove('active');
      grid.style.display = 'none'; mapCont.style.display = 'block';
    });
  }
}

/* ══════════════════════════════════════════════════════════
   AI CHATBOT (assistente de busca)
══════════════════════════════════════════════════════════ */
function initChatbot() {
  const btn     = document.getElementById('aiChatBtn');
  const win     = document.getElementById('aiChatWindow');
  const close   = document.getElementById('aiChatClose');
  const send    = document.getElementById('aiChatSend');
  const input   = document.getElementById('aiChatInput');
  const body    = document.getElementById('aiChatBody');
  if (!btn) return;

  btn.addEventListener('click', () => win.classList.add('open'));
  close.addEventListener('click', () => win.classList.remove('open'));

  const handleSend = async () => {
    const text = input.value.trim();
    if (!text) return;
    body.innerHTML += `<div class="ai-msg ai-user">${text}</div>`;
    input.value = '';
    body.scrollTop = body.scrollHeight;

    const typingDiv = document.createElement('div');
    typingDiv.className = 'ai-msg ai-bot ai-typing';
    typingDiv.innerHTML = '<span></span><span></span><span></span>';
    body.appendChild(typingDiv);
    body.scrollTop = body.scrollHeight;

    setTimeout(async () => {
      typingDiv.remove();
      try {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 200,
            messages: [{
              role: 'user',
              content: `Você é o assistente da YOUWORK, plataforma de serviços locais no Brasil. Responda de forma CURTA e DIRETA (máx 2 frases) sobre encontrar profissionais. Pergunta: ${text}`
            }]
          })
        });
        const data = await res.json();
        const reply = data.content?.[0]?.text || 'Entendi! Buscando os melhores profissionais para você...';
        body.innerHTML += `<div class="ai-msg ai-bot">${reply}</div>`;
        body.scrollTop = body.scrollHeight;
        setTimeout(() => { goSearch(text.split(' ')[0]); win.classList.remove('open'); }, 1800);
      } catch {
        body.innerHTML += `<div class="ai-msg ai-bot">Buscando profissionais para "${text}" na sua região...</div>`;
        body.scrollTop = body.scrollHeight;
        setTimeout(() => { goSearch(text); win.classList.remove('open'); }, 1500);
      }
    }, 800);
  };

  send.addEventListener('click', handleSend);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') handleSend(); });
}

/* ── INIT ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initPageLinks();
  initHeader();
  initMobileNav();
  initAutocomplete();
  initReveal();
  initParticles();
  initCounters();
  initTrustBar();
  renderProfessionals(PROFESSIONALS, 'mainResultsGrid');
  renderJobs();
  initDarkMode();
  initMapToggle();
  initChatbot();
  initRatingSystem();

  console.log(
    '%cYOUWORK%c v4.0 Premium · IA, Chat, 50+ Profissionais',
    'color:#F97316;font-weight:900;font-size:16px;',
    'color:#9CA3AF;font-size:12px;'
  );
});

/* ═══════════════════════════════════════════════════════════
   SISTEMA INTERNO DA IA: MELHORIA DE PERFIS
   Mais de 50 descrições profissionais estilo Fiverr/LinkedIn
═══════════════════════════════════════════════════════════ */
const AI_ENHANCE_DB = [
  { keys: ['eletricista', 'elétrica', 'instalador elétrico'], text: 'Eletricista profissional especializado em instalações elétricas residenciais e comerciais, manutenção preventiva, reparos e soluções seguras para sua casa ou empresa. Atendimento ágil, organizado e com foco total na segurança e qualidade do serviço.' },
  { keys: ['encanador', 'hidráulica', 'vazamento', 'bombeiro hidráulico'], text: 'Encanador profissional com experiência em manutenção hidráulica, instalação de tubulações, reparos residenciais e soluções rápidas para vazamentos e problemas hidráulicos. Serviço ágil, limpo e com atendimento de qualidade.' },
  { keys: ['site', 'sites', 'programador', 'desenvolvedor', 'software', 'front', 'back', 'fullstack'], text: 'Desenvolvedor especializado na criação de sites modernos, sistemas rápidos e responsivos para empresas e negócios digitais. Trabalho com arquitetura escalável, design profissional e foco em conversão e presença online.' },
  { keys: ['video', 'videos', 'edição', 'editor', 'audiovisual', 'videomaker'], text: 'Editor de vídeo criativo especializado em conteúdos modernos para redes sociais, YouTube, TikTok e campanhas publicitárias. Produções dinâmicas, profissionais e adaptadas para aumentar o engajamento e a retenção do público.' },
  { keys: ['pintura', 'pintor', 'textura'], text: 'Pintor profissional especializado em pintura residencial e comercial, acabamentos modernos, textura, revitalização de ambientes e serviços com excelente acabamento e atenção aos detalhes.' },
  { keys: ['pc', 'computador', 'manutenção', 'técnico em informática', 'notebook'], text: 'Técnico em informática especializado em manutenção de computadores, notebooks e suporte técnico completo. Atendimento rápido para formatação, upgrades, limpeza, remoção de vírus e otimização de desempenho.' },
  { keys: ['designer', 'design', 'identidade visual', 'logo', 'logotipo'], text: 'Designer criativo especializado em identidade visual, redes sociais, logotipos e materiais profissionais para empresas e marcas que desejam se destacar e transmitir autoridade no mercado.' },
  { keys: ['entregas', 'motoboy', 'entregador', 'transporte', 'frete'], text: 'Profissional de entregas rápidas com compromisso, pontualidade e responsabilidade. Atendimento eficiente para transporte de encomendas, documentos e mercadorias com segurança.' },
  { keys: ['social media', 'instagram', 'redes sociais', 'conteúdo'], text: 'Social Media especializado em crescimento digital, criação de conteúdo estratégico, engajamento e fortalecimento de marcas nas redes sociais para atração de novos clientes.' },
  { keys: ['barbeiro', 'barbearia', 'corte de cabelo', 'cabelo masculino'], text: 'Barbeiro profissional especializado em cortes modernos, degradê, design de barba e atendimento personalizado para clientes que valorizam estilo, estética e qualidade.' },
  { keys: ['tatuagem', 'tatuador', 'tattoo'], text: 'Tatuador especializado em artes personalizadas, traços modernos e atendimento profissional. Criação de tatuagens únicas com qualidade, precisão e rigorosos padrões de higiene.' },
  { keys: ['fotografo', 'fotografia', 'fotos', 'ensaio'], text: 'Fotógrafo profissional especializado em ensaios, eventos, produtos e fotografia criativa. Foco em registrar momentos únicos com sensibilidade, técnica e edição premium.' },
  { keys: ['mecanico', 'mecânica', 'oficina', 'carros'], text: 'Mecânico automotivo especializado em diagnósticos precisos, manutenção preventiva e corretiva. Compromisso com a transparência, peças de qualidade e segurança para o seu veículo.' },
  { keys: ['soldador', 'solda', 'serralheiro', 'metalurgia'], text: 'Soldador e serralheiro experiente, especialista em estruturas metálicas, portões, grades e projetos sob medida. Acabamento resistente, durável e com precisão milimétrica.' },
  { keys: ['pedreiro', 'obra', 'reforma', 'construção'], text: 'Pedreiro e construtor com vasta experiência em obras e reformas residenciais e comerciais. Especialista em alvenaria, revestimentos e acabamentos com garantia de qualidade e cumprimento rigoroso de prazos.' },
  { keys: ['arquiteto', 'arquitetura', 'projeto', 'interiores'], text: 'Arquiteto focado na criação de projetos residenciais e comerciais modernos e funcionais. Especialista em design de interiores, otimização de espaços e acompanhamento detalhado de obras.' },
  { keys: ['ux', 'ui', 'ux/ui', 'interface', 'usabilidade'], text: 'Especialista em UX/UI Design focado em criar interfaces digitais intuitivas, estéticas e centradas no usuário. Transformo ideias complexas em experiências digitais fluidas e altamente conversivas.' },
  { keys: ['motion', 'animação', 'after effects', 'motion designer'], text: 'Motion Designer especializado em animações 2D/3D, vinhetas, vídeos explicativos e efeitos visuais imersivos que dão vida à sua marca e prendem a atenção do espectador.' },
  { keys: ['copywriter', 'copy', 'textos persuasivos', 'redator'], text: 'Copywriter estratégico focado na criação de textos persuasivos, páginas de vendas, e-mail marketing e anúncios que geram conexão emocional e multiplicam as taxas de conversão.' },
  { keys: ['trafego', 'tráfego pago', 'gestor de tráfego', 'anuncios', 'ads'], text: 'Gestor de Tráfego Pago especialista em Google Ads e Meta Ads. Focado em otimização de campanhas, redução de CPA e escala agressiva de vendas com previsibilidade e inteligência de dados.' },
  { keys: ['celular', 'smartphone', 'assistencia', 'conserto de celular'], text: 'Técnico em manutenção de smartphones e tablets. Troca de telas, baterias e reparo em placas com agilidade, componentes originais e garantia total do serviço.' },
  { keys: ['diarista', 'faxineira', 'limpeza residencial'], text: 'Diarista profissional com foco em limpeza pesada, conservação e organização de ambientes residenciais e comerciais. Trabalho com total confiança, discrição e atenção absoluta aos detalhes.' },
  { keys: ['motorista', 'uber', 'transporte executivo', 'viagens'], text: 'Motorista executivo e particular com veículo próprio. Foco em segurança, máximo conforto e pontualidade para traslados urbanos, viagens e atendimento corporativo.' },
  { keys: ['manicure', 'pedicure', 'unhas', 'nail designer'], text: 'Nail Designer e Manicure profissional. Especialista em alongamento, esmaltação em gel e nail art, proporcionando beleza, durabilidade e cuidados avançados com a saúde das unhas.' },
  { keys: ['cabeleireiro', 'cabeleireira', 'salao', 'mechas'], text: 'Cabeleireiro(a) especialista em visagismo, colorimetria, cortes modernos e tratamentos capilares de alto padrão. Realce a sua beleza com produtos premium e atendimento exclusivo.' },
  { keys: ['cozinheiro', 'personal chef', 'gastronomia', 'comida'], text: 'Chef de cozinha e cozinheiro profissional. Criação de cardápios personalizados, eventos íntimos e consultoria gastronômica com ingredientes selecionados e sabor inesquecível.' },
  { keys: ['marceneiro', 'marcenaria', 'móveis planejados', 'mdf'], text: 'Marceneiro especializado no design e fabricação de móveis planejados sob medida. Soluções inteligentes e elegantes em MDF/Madeira para otimizar e embelezar seus ambientes.' },
  { keys: ['jardineiro', 'paisagismo', 'jardim', 'poda'], text: 'Jardineiro e paisagista dedicado à criação e manutenção de áreas verdes. Execução de poda, plantio, controle de pragas e revitalização visual de jardins residenciais e corporativos.' },
  { keys: ['cuidador', 'cuidadora', 'idosos', 'enfermagem'], text: 'Cuidador(a) de idosos e pacientes com necessidades especiais. Atendimento humanizado, paciente e responsável, auxiliando na rotina diária, medicação e bem-estar físico e emocional.' },
  { keys: ['professor', 'aulas', 'ensino', 'tutoria'], text: 'Professor particular e tutor especializado. Metodologia didática, adaptativa e focada nas necessidades do aluno para garantir aprendizado real, nivelamento e superação de dificuldades acadêmicas.' },
  { keys: ['tradutor', 'tradução', 'ingles', 'espanhol'], text: 'Tradutor profissional especialista em versões técnicas, literárias e corporativas. Garantia de fluidez, fidelidade ao sentido original e gramática impecável em múltiplos idiomas.' },
  { keys: ['locutor', 'narrador', 'voz', 'dublador'], text: 'Locutor e narrador profissional com estúdio próprio. Voz versátil, imponente e comercial para vídeos institucionais, comerciais de TV/Rádio, audiobooks e URA.' },
  { keys: ['músico', 'cantor', 'banda', 'violão'], text: 'Músico profissional e intérprete para eventos corporativos, casamentos e cerimônias. Repertório versátil, equipamento de alta qualidade e performance que emociona os convidados.' },
  { keys: ['produtor musical', 'beatmaker', 'audio', 'mixagem'], text: 'Produtor musical, beatmaker e engenheiro de áudio. Especialista em captação, mixagem e masterização para elevar a sua música ou podcast aos padrões máximos da indústria.' },
  { keys: ['streamer', 'criador de conteudo', 'live'], text: 'Streamer e criador de conteúdo digital focado em entretenimento, interação em tempo real com a comunidade e transmissões de alta qualidade visual e técnica.' },
  { keys: ['gamer', 'pro player', 'coach esports'], text: 'Gamer profissional e coach de eSports. Auxilio jogadores a evoluírem suas mecânicas, visão estratégica de jogo e mentalidade competitiva para subirem de elo rapidamente.' },
  { keys: ['podcast', 'editor de podcast', 'audiovisual podcast'], text: 'Especialista em edição e produção de Podcasts. Limpeza rigorosa de áudio, cortes dinâmicos para redes sociais (Shorts/Reels) e formatação completa para plataformas de streaming.' },
  { keys: ['ia', 'inteligencia artificial', 'gpt', 'chatgpt'], text: 'Especialista em Inteligência Artificial focado na implementação de soluções automatizadas, fine-tuning de modelos LLM e otimização de processos para escalar a eficiência de empresas.' },
  { keys: ['automação', 'make', 'zapier', 'n8n'], text: 'Engenheiro de automação de processos. Conecto os softwares da sua empresa (CRM, ERP, WhatsApp) para eliminar tarefas manuais e aumentar significativamente a produtividade da sua equipe.' },
  { keys: ['chatbot', 'bot', 'atendimento automatico'], text: 'Desenvolvedor de Chatbots e assistentes virtuais inteligentes. Crio fluxos de atendimento automatizados para WhatsApp e sites, garantindo suporte 24h e aumento de conversões de vendas.' },
  { keys: ['marketing', 'estrategista', 'cmo'], text: 'Estrategista de Marketing Digital focado em branding, aquisição de clientes e funis de vendas. Crio planos de ação data-driven para escalar a receita de negócios B2B e B2C.' },
  { keys: ['consultor', 'consultoria', 'gestão', 'vendas'], text: 'Consultor empresarial com vasta experiência em reestruturação de processos, gestão de equipes e escalabilidade comercial. Foco absoluto em métricas financeiras e eficiência operacional.' },
  { keys: ['dj', 'discotecario', 'festa'], text: 'DJ profissional especializado em casamentos, eventos corporativos e festas. Transições perfeitas, leitura de pista avançada e um repertório diversificado que garante a animação do início ao fim.' },
  { keys: ['personal trainer', 'treinador', 'musculação', 'fitness'], text: 'Personal Trainer especialista em hipertrofia, emagrecimento e qualidade de vida. Treinamentos individualizados, baseados em ciência biomecânica e acompanhamento contínuo focado em resultados.' },
  { keys: ['nutricionista', 'dieta', 'nutricao', 'emagrecimento'], text: 'Nutricionista clínica e esportiva. Plano alimentar personalizado, sem restrições extremas, com foco em saúde, performance, emagrecimento sustentável e mudança de hábitos reais.' },
  { keys: ['fisioterapeuta', 'fisio', 'reabilitação', 'pilates'], text: 'Fisioterapeuta especialista em reabilitação motora, ortopedia e prevenção de lesões. Terapias manuais, pilates clínico e tratamentos personalizados para restaurar o movimento e a qualidade de vida.' },
  { keys: ['dentista', 'odontologia', 'clareamento', 'ortodontia'], text: 'Cirurgião Dentista especialista em estética dental, ortodontia e reabilitação oral. Transformação de sorrisos com tecnologia de ponta, extremo conforto e biossegurança rigorosa.' },
  { keys: ['corretor', 'imoveis', 'imobiliaria', 'venda de casas'], text: 'Corretor de imóveis especialista no mercado de alto padrão e oportunidades de investimento. Assessoria imobiliária completa, garantindo negociações seguras, ágeis e transparentes.' }
];

function initAIEnhancer() {
  const btnAI = document.getElementById('btnImproveAI');
  const inputProf = document.getElementById('profInput');
  const inputDesc = document.getElementById('descInput');
  
  if(!btnAI || !inputDesc) return;

  btnAI.addEventListener('click', () => {
    const rawProf = (inputProf ? inputProf.value.toLowerCase() : '');
    const rawDesc = inputDesc.value.toLowerCase();
    
    const combinedText = rawProf + ' ' + rawDesc;
    if(!combinedText.trim()) {
        showToast('⚠️', 'Aviso', 'Digite ao menos a sua profissão para a IA poder atuar.');
        return;
    }

    // Feedback visual (Simulando o processamento da IA)
    const originalBtnHTML = btnAI.innerHTML;
    btnAI.innerHTML = '<span class="ai-spinner"></span> Otimizando perfil...';
    btnAI.disabled = true;

    setTimeout(() => {
      let foundText = null;
      
      // Motor de busca inteligente
      for(let item of AI_ENHANCE_DB) {
        if(item.keys.some(k => combinedText.includes(k))) {
          foundText = item.text;
          break;
        }
      }

      // Se a IA não identificar a profissão exata, cria uma descrição profissional genérica premium
      if(!foundText) {
         const baseProf = inputProf && inputProf.value ? inputProf.value : 'Especialista';
         foundText = `${baseProf.charAt(0).toUpperCase() + baseProf.slice(1)} com sólida experiência no mercado, oferecendo serviços de alta qualidade, precisão e comprometimento. Foco na satisfação total do cliente, cumprimento rigoroso de prazos e execução impecável de cada projeto.`;
      }

      // Injeta o novo texto
      inputDesc.value = foundText;
      
      // Restaura o botão e notifica
      btnAI.innerHTML = '✨ Descrição Profissional Gerada!';
      showToast('🤖', 'Sucesso!', 'A IA reescreveu o seu perfil com técnicas avançadas de persuasão.');
      
      setTimeout(() => {
         btnAI.innerHTML = originalBtnHTML;
         btnAI.disabled = false;
      }, 3500);
      
    }, 1200); // 1.2 segundos de delay simulando o GPT
  });
}

// Inicializa a IA automaticamente ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
  initAIEnhancer();
});

/* ─── SISTEMA DE AVALIAÇÃO ─────────────────────────────── */
function initRatingSystem() {
  const stars = document.querySelectorAll('.star');
  let currentRating = 0;

  stars.forEach(star => {
    star.addEventListener('click', () => {
      currentRating = star.getAttribute('data-value');
      stars.forEach((s, idx) => {
        s.classList.toggle('active', idx < currentRating);
      });
    });
  });
}

function submitReview() {
  const text = document.getElementById('reviewText').value;
  const rating = document.querySelectorAll('.star.active').length;

  if (rating === 0) {
    showToast('⚠️', 'Atenção', 'Selecione uma nota de 1 a 5 estrelas.');
    return;
  }

  // Aqui você enviaria para o seu banco de dados ou API
  console.log(`Avaliação enviada: ${rating} estrelas, Comentário: ${text}`);
  
  showToast('🌟', 'Avaliação enviada!', 'Obrigado pelo seu feedback!');
  document.getElementById('reviewText').value = '';
}

// Chame initRatingSystem() dentro do seu DOMContentLoaded no final do script.js