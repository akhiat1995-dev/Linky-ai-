import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const en = {
  nav: {
    capabilities: 'Capabilities',
    process: 'Process',
    features: 'Features',
    pricing: 'Pricing',
    analyze: 'Analyze Profile',
  },
  hero: {
    title1: 'Your LinkedIn Profile',
    title2: 'Deserves a Score',
    title3: ' of 100',
    subtitle: 'Get a comprehensive AI analysis of your LinkedIn profile with actionable insights to increase your visibility and attract top opportunities.',
    cta: 'Start Free Analysis',
    how: 'See How It Works',
    stats: { profiles: 'Profiles Analyzed', rating: 'Average Rating', improvement: 'See Improvement' },
    cardTitle: 'AI Analytics',
    cardBadge: 'Live Preview',
    overall: 'Overall Score',
    potential: '+23 pts potential',
    optimization: 'with optimizations',
    complete: 'Analysis Complete',
    ready: '12 recommendations ready',
    items: ['Headline Optimization', 'About Section Impact', 'Experience Depth', 'Skills & Endorsements'],
  },
  social: { title: 'Trusted by professionals from' },
  features: {
    badge: 'Capabilities',
    title1: 'Everything You Need to',
    title2: 'Excel',
    subtitle: 'From AI-powered analysis to bilingual reports — all the tools to craft a standout profile in a simple, actionable format.',
    items: [
      { title: 'AI-Powered Analysis', desc: 'Multi-agent AI evaluates every section of your LinkedIn profile against industry benchmarks and recruiter expectations.' },
      { title: 'Precision Scoring', desc: 'Get a detailed score for each profile section with clear, prioritized improvement paths.' },
      { title: 'Bilingual Reports', desc: 'Receive comprehensive analysis and actionable recommendations in both English and French.' },
      { title: 'Progress Tracking', desc: 'Monitor your improvement over time with detailed score history and growth metrics.' },
      { title: 'Audience Insights', desc: 'Understand exactly how your profile resonates with recruiters and hiring managers.' },
      { title: 'Privacy First', desc: 'Your data is fully encrypted and never shared. Delete your analyses at any time.' },
    ],
  },
  how: {
    badge: 'Process',
    title: 'How It Works',
    subtitle: 'A streamlined 3-step process designed to deliver actionable insights in under 2 minutes.',
    steps: [
      { title: 'Upload Your PDF', desc: 'Export your LinkedIn profile as a PDF and upload it securely. Our system is fully privacy-compliant.' },
      { title: 'AI Analysis', desc: 'Our AI agents evaluate every section against thousands of successful profiles and recruiter preferences.' },
      { title: 'Get Your Report', desc: 'Receive a detailed bilingual report with scores, insights, and step-by-step recommendations.' },
    ],
  },
  testimonials: {
    badge: 'Testimonials',
    title1: 'Trusted by',
    title2: 'Professionals',
    subtitle: 'Hear from professionals who transformed their LinkedIn presence with LinkAnalyst.',
    items: [
      { name: 'Sarah Chen', role: 'Product Manager at Google', quote: 'LinkAnalyst transformed my LinkedIn profile. My recruiter outreach increased by 3x within weeks of implementing the AI recommendations.' },
      { name: 'Marcus Johnson', role: 'Software Engineer at Stripe', quote: 'The bilingual reports are a game-changer. The AI analysis was incredibly detailed and the actionable steps were easy to follow.' },
      { name: 'Elena Rodriguez', role: 'Marketing Director at Shopify', quote: 'I was skeptical, but the precision scoring showed me exactly where I was losing opportunities. My profile now ranks in the top 5% for my industry.' },
    ],
  },
  pricing: {
    badge: 'Pricing',
    title1: 'Simple,',
    title2: 'Transparent',
    title3: 'Pricing',
    subtitle: 'Choose the plan that fits your career stage. Upgrade or cancel anytime.',
    monthly: 'Monthly',
    annual: 'Annual',
    save: 'Save 20%',
    mostPopular: 'Most Popular',
    billed: 'Billed annually',
    footnote: 'All plans include a 14-day free trial. No credit card required to start.',
    compare: 'Compare Plans',
    feature: 'Feature',
    tiers: {
      starter: { name: 'Starter', desc: 'Perfect for getting started', cta: 'Get Started Free', features: ['1 profile review per month', 'Basic score breakdown', 'Core recommendations', 'Email support'] },
      professional: { name: 'Professional', desc: 'For serious professionals', cta: 'Start Free Trial', features: ['Unlimited profile reviews', 'Deep audience insights', 'Personalized strategy plan', 'Bilingual reports (EN/FR)', 'Score history & tracking', 'Priority support'] },
      enterprise: { name: 'Enterprise', desc: 'For teams & organizations', cta: 'Contact Sales', features: ['Everything in Professional', 'Team dashboard & analytics', 'Bulk profile analysis', 'Custom AI training', 'API access', 'Dedicated account manager'] },
    },
    table: {
      rows: [
        ['Monthly analyses', '1 review/mo', 'Unlimited', 'Unlimited'],
        ['Score breakdown', 'Basic', 'Detailed', 'Advanced'],
        ['AI recommendations', 'Core', 'Personalized strategy', 'Custom AI training'],
        ['Bilingual reports (EN/FR)', '\u2014', '\u2713', '\u2713'],
        ['Audience insights', '\u2014', 'Deep insights', 'Deep insights'],
        ['Score history & tracking', '\u2014', '\u2713', '\u2713'],
        ['Team dashboard', '\u2014', '\u2014', '\u2713'],
        ['API access', '\u2014', '\u2014', '\u2713'],
        ['Dedicated manager', '\u2014', '\u2014', '\u2713'],
        ['14-day free trial', '\u2713', '\u2713', '\u2713'],
      ],
    },
  },
  cta: {
    title: 'Ready to Transform Your LinkedIn Presence?',
    subtitle: 'Join thousands of professionals who have already elevated their profiles with AI-driven insights.',
    cta: 'Start Your Free Analysis',
  },
  featuresPage: {
    badge: 'Capabilities',
    title1: 'Everything You Need to',
    title2: 'Stand Out',
    subtitle: 'From AI-powered analysis to bilingual reports — all the tools to craft a standout LinkedIn profile in a simple, actionable format.',
    ctaTitle: 'Ready to optimize your profile?',
    ctaSub: 'Start your free AI-powered LinkedIn analysis today.',
    cta: 'Start Free Analysis',
    items: [
      { title: 'AI-Powered Analysis', desc: 'Multi-agent AI evaluates every section of your LinkedIn profile against industry benchmarks and recruiter expectations.' },
      { title: 'Precision Scoring', desc: 'Get a detailed score for each section \u2014 Headline, About, Experience, Skills \u2014 with clear, prioritized improvement paths.' },
      { title: 'Bilingual Reports', desc: 'Receive comprehensive analysis and actionable recommendations in both English and French for maximum clarity.' },
      { title: 'Progress Tracking', desc: 'Monitor your improvement over time with detailed score history and growth metrics across multiple analyses.' },
      { title: 'Audience Insights', desc: 'Understand exactly how your profile resonates with recruiters and hiring managers in your target industry.' },
      { title: 'Privacy First', desc: 'Your data is fully encrypted and never shared. Delete your analyses at any time with a single click.' },
      { title: 'Instant Results', desc: 'Get your full AI analysis in under 2 minutes. No waiting, no manual review \u2014 just fast, accurate insights.' },
      { title: 'Expert Recommendations', desc: 'Insider tips crafted by career experts and refined by AI to help you stand out in any industry.' },
    ],
  },
  pricingPage: {
    badge: 'Pricing',
    title1: 'Simple,',
    title2: 'Transparent',
    title3: 'Pricing',
    subtitle: 'Choose the plan that fits your career stage. No hidden fees. Upgrade or cancel anytime.',
    footnote: 'All plans include a 14-day free trial. No credit card required to start.',
  },
  analyze: {
    title: 'Analyze Your Profile',
    subtitle: 'Upload your LinkedIn PDF for an instant AI analysis',
    dropzone: 'Drop your LinkedIn PDF here',
    browse: 'browse files',
    pdfOnly: 'Supports PDF files only',
    ready: 'Ready to analyze',
    generate: 'Generate AI Report',
    analyzing: 'Analyzing your profile\u2026',
    newAnalysis: 'New Analysis',
    back: 'Back to Home',
    error: 'Please upload a valid PDF file.',
    steps: ['Upload PDF', 'AI Analysis', 'Get Report'],
    history: 'Recent Analyses',
    search: 'Search by name\u2026',
    clear: 'Clear All',
    score: 'Score',
    scores: 'Section Scores',
    click: '(click for details)',
    overall: 'Overall Impact Score',
    english: 'English Report',
    french: 'Rapport Fran\u00e7ais',
    download: 'Download PDF',
    modal: 'Section Analysis',
    issues: 'Critical Issues',
    recommendation: 'Recommendation',
    content: 'Parsed Content',
    toast: 'Analysis complete! View your results below.',
    workspace: 'Analysis Workspace',
    objective: 'Select your objective',
    objectiveDesc: 'Choose what you want to achieve with your profile analysis. The AI will tailor feedback to your goal.',
    objectives: {
      general: { title: 'General Review', desc: 'Get a well-rounded profile assessment' },
      get_a_job: { title: 'Get a Job', desc: 'Optimize for recruiters and ATS systems' },
      attract_clients: { title: 'Attract Clients', desc: 'Position yourself as a trusted expert' },
      grow_network: { title: 'Grow Network', desc: 'Expand your professional reach' },
      optimize_seo: { title: 'SEO Visibility', desc: 'Rank higher in LinkedIn search' },
    },
  },
  footer: {
    desc: 'AI-powered LinkedIn profile optimization for professionals who want to stand out and accelerate their career.',
    product: 'Product',
    resources: 'Resources',
    company: 'Company',
    blog: 'Blog',
    cases: 'Case Studies',
    help: 'Help Center',
    about: 'About',
    privacy: 'Privacy',
    terms: 'Terms',
    rights: 'All rights reserved.',
    built: 'Built with passion for professionals worldwide',
  },
  faq: {
    badge: 'FAQ',
    title1: 'Frequently Asked',
    title2: 'Questions',
    subtitle: 'Everything you need to know about LinkAnalyst and how it works.',
    items: [
      { q: 'How does the AI analysis work?', a: 'Our multi-agent AI system extracts text from your LinkedIn PDF and evaluates each section \u2014 Headline, About, Experience, Skills, Education \u2014 against industry benchmarks and recruiter preferences. Each agent focuses on a specific aspect and collaborates to produce a comprehensive report with prioritized recommendations.' },
      { q: 'Is my data secure and private?', a: 'Absolutely. All uploaded PDFs are encrypted in transit and at rest. Your data is never shared with third parties, and you can delete your analyses at any time. We process your profile and immediately store it securely.' },
      { q: 'What file formats do you support?', a: 'Currently we support PDF exports from LinkedIn. Exporting your profile takes about 30 seconds: go to your LinkedIn profile, click "More" \u2192 "Save to PDF" and upload the file here.' },
      { q: 'How long does the analysis take?', a: 'Most analyses complete in under 2 minutes. The AI processes your profile section by section, generating scores, identifying issues, and producing actionable recommendations in both English and French.' },
      { q: 'Can I re-analyze my profile after making changes?', a: 'Yes! Professional plan subscribers get unlimited profile reviews. Simply upload your updated PDF and get a fresh analysis with new scores and recommendations to track your improvement over time.' },
      { q: 'What is the difference between Starter and Professional?', a: 'Starter includes 1 analysis per month with basic scoring and core recommendations. Professional offers unlimited analyses, deep audience insights, personalized strategy plans, bilingual reports, score history tracking, and priority support \u2014 everything you need for a complete profile transformation.' },
    ],
  },
};

const fr = {
  nav: {
    capabilities: 'Fonctionnalit\u00e9s',
    process: 'Processus',
    features: 'D\u00e9tails',
    pricing: 'Tarifs',
    analyze: 'Analyser mon profil',
  },
  hero: {
    title1: 'Votre Profil LinkedIn',
    title2: 'M\u00e9rite un Score',
    title3: ' de 100',
    subtitle: 'Obtenez une analyse IA compl\u00e8te de votre profil LinkedIn avec des conseils actionnables pour augmenter votre visibilit\u00e9 et attirer les meilleures opportunit\u00e9s.',
    cta: 'Analyse gratuite',
    how: 'Comment \u00e7a marche',
    stats: { profiles: 'Profil(s) analys\u00e9(s)', rating: 'Note moyenne', improvement: "Voir l'am\u00e9lioration" },
    cardTitle: 'Analytique IA',
    cardBadge: 'Aper\u00e7u en direct',
    overall: 'Score global',
    potential: '+23 pts potentiel',
    optimization: "avec optimisations",
    complete: 'Analyse termin\u00e9e',
    ready: '12 recommandations pr\u00eates',
    items: ["Optimisation du titre", "Impact de la section \u00c0 propos", "Profondeur de l'exp\u00e9rience", "Comp\u00e9tences et recommandations"],
  },
  social: { title: 'Reconnu par des professionnels de' },
  features: {
    badge: 'Capacit\u00e9s',
    title1: 'Tout ce dont vous avez besoin pour',
    title2: 'Exceller',
    subtitle: 'De l\u2019analyse IA aux rapports bilingues \u2014 tous les outils pour cr\u00e9er un profil remarquable dans un format simple et actionnable.',
    items: [
      { title: 'Analyse par IA', desc: 'Une IA multi-agent \u00e9value chaque section de votre profil LinkedIn par rapport aux r\u00e9f\u00e9rences du secteur et aux attentes des recruteurs.' },
      { title: 'Score de pr\u00e9cision', desc: 'Obtenez un score d\u00e9taill\u00e9 pour chaque section avec des pistes d\u2019am\u00e9lioration claires et prioris\u00e9es.' },
      { title: 'Rapports bilingues', desc: 'Recevez une analyse compl\u00e8te et des recommandations actionnables en anglais et en fran\u00e7ais.' },
      { title: 'Suivi des progr\u00e8s', desc: 'Suivez votre am\u00e9lioration au fil du temps avec un historique d\u00e9taill\u00e9 des scores et des m\u00e9triques de croissance.' },
      { title: 'Aper\u00e7us audience', desc: 'Comprenez exactement comment votre profil r\u00e9sonne aupr\u00e8s des recruteurs et des responsables RH.' },
      { title: 'Confidentialit\u00e9', desc: 'Vos donn\u00e9es sont enti\u00e8rement crypt\u00e9es et jamais partag\u00e9es. Supprimez vos analyses \u00e0 tout moment.' },
    ],
  },
  how: {
    badge: 'Processus',
    title: 'Comment \u00e7a marche',
    subtitle: 'Un processus simplifi\u00e9 en 3 \u00e9tapes con\u00e7u pour fournir des informations actionnables en moins de 2 minutes.',
    steps: [
      { title: 'T\u00e9l\u00e9chargez votre PDF', desc: 'Exportez votre profil LinkedIn en PDF et t\u00e9l\u00e9chargez-le en toute s\u00e9curit\u00e9. Notre syst\u00e8me respecte totalement la confidentialit\u00e9.' },
      { title: 'Analyse IA', desc: 'Nos agents IA \u00e9valuent chaque section par rapport \u00e0 des milliers de profils performants et aux pr\u00e9f\u00e9rences des recruteurs.' },
      { title: 'Obtenez votre rapport', desc: 'Recevez un rapport bilingue d\u00e9taill\u00e9 avec des scores, des insights et des recommandations \u00e9tape par \u00e9tape.' },
    ],
  },
  testimonials: {
    badge: 'T\u00e9moignages',
    title1: 'Approuv\u00e9 par des',
    title2: 'Professionnels',
    subtitle: 'D\u00e9couvrez comment des professionnels ont transform\u00e9 leur pr\u00e9sence LinkedIn avec LinkAnalyst.',
    items: [
      { name: 'Sarah Chen', role: 'Chef de Produit chez Google', quote: 'LinkAnalyst a transform\u00e9 mon profil LinkedIn. Mes opportunit\u00e9s de recrutement ont augment\u00e9 de 3x en quelques semaines gr\u00e2ce aux recommandations IA.' },
      { name: 'Marcus Johnson', role: 'Ing\u00e9nieur Logiciel chez Stripe', quote: 'Les rapports bilingues sont une r\u00e9volution. L\u2019analyse IA \u00e9tait incroyablement d\u00e9taill\u00e9e et les actions faciles \u00e0 suivre.' },
      { name: 'Elena Rodriguez', role: 'Directrice Marketing chez Shopify', quote: 'J\u2019\u00e9tais sceptique, mais le score de pr\u00e9cision m\u2019a montr\u00e9 exactement o\u00f9 je perdais des opportunit\u00e9s. Mon profil est maintenant dans le top 5% de mon secteur.' },
    ],
  },
  pricing: {
    badge: 'Tarifs',
    title1: 'Une tarification',
    title2: 'simple et',
    title3: 'transparente',
    subtitle: 'Choisissez le plan qui correspond \u00e0 votre carri\u00e8re. R\u00e9siliez ou changez \u00e0 tout moment.',
    monthly: 'Mensuel',
    annual: 'Annuel',
    save: '\u00c9conomisez 20%',
    mostPopular: 'Le plus populaire',
    billed: 'Factur\u00e9 annuellement',
    footnote: 'Tous les plans incluent un essai gratuit de 14 jours. Aucune carte de cr\u00e9dit requise.',
    compare: 'Comparer les offres',
    feature: 'Fonctionnalit\u00e9',
    tiers: {
      starter: { name: 'D\u00e9butant', desc: 'Id\u00e9al pour commencer', cta: 'Commencer gratuitement', features: ['1 analyse par mois', 'Score de base', 'Recommandations essentielles', 'Support par e-mail'] },
      professional: { name: 'Professionnel', desc: 'Pour les pros s\u00e9rieux', cta: 'Essai gratuit', features: ['Analyses illimit\u00e9es', 'Aper\u00e7us approfondis', 'Plan strat\u00e9gique personnalis\u00e9', 'Rapports bilingues (FR/EN)', 'Historique des scores', 'Support prioritaire'] },
      enterprise: { name: 'Entreprise', desc: 'Pour \u00e9quipes & organisations', cta: 'Contacter les ventes', features: ['Tout ce qui est inclus dans Pro', 'Dashboard d\u2019\u00e9quipe', 'Analyse de profils en lot', 'Formation IA personnalis\u00e9e', 'Acc\u00e8s API', 'Gestionnaire d\u00e9di\u00e9'] },
    },
    table: {
      rows: [
        ['Analyses mensuelles', '1 analyse/mois', 'Illimit\u00e9', 'Illimit\u00e9'],
        ['D\u00e9tail des scores', 'De base', 'D\u00e9taill\u00e9', 'Avanc\u00e9'],
        ['Recommandations IA', 'Essentielles', 'Strat\u00e9gie personnalis\u00e9e', 'Formation IA sur mesure'],
        ['Rapports bilingues (FR/EN)', '\u2014', '\u2713', '\u2713'],
        ['Aper\u00e7us audience', '\u2014', 'Approfondis', 'Approfondis'],
        ['Historique des scores', '\u2014', '\u2713', '\u2713'],
        ['Dashboard d\u2019\u00e9quipe', '\u2014', '\u2014', '\u2713'],
        ['Acc\u00e8s API', '\u2014', '\u2014', '\u2713'],
        ['Gestionnaire d\u00e9di\u00e9', '\u2014', '\u2014', '\u2713'],
        ['Essai gratuit 14 jours', '\u2713', '\u2713', '\u2713'],
      ],
    },
  },
  cta: {
    title: 'Pr\u00eat \u00e0 transformer votre pr\u00e9sence LinkedIn ?',
    subtitle: 'Rejoignez des milliers de professionnels qui ont d\u00e9j\u00e0 am\u00e9lior\u00e9 leur profil gr\u00e2ce aux insights de l\u2019IA.',
    cta: 'Commencez votre analyse gratuite',
  },
  featuresPage: {
    badge: 'Capacit\u00e9s',
    title1: 'Tout ce dont vous avez besoin pour',
    title2: 'Vous d\u00e9marquer',
    subtitle: 'De l\u2019analyse IA aux rapports bilingues \u2014 tous les outils pour cr\u00e9er un profil LinkedIn remarquable dans un format simple et actionnable.',
    ctaTitle: 'Pr\u00eat \u00e0 optimiser votre profil ?',
    ctaSub: 'Commencez votre analyse LinkedIn gratuite par IA d\u00e8s aujourd\u2019hui.',
    cta: 'Analyse gratuite',
    items: [
      { title: 'Analyse par IA', desc: 'Une IA multi-agent \u00e9value chaque section de votre profil LinkedIn par rapport aux r\u00e9f\u00e9rences du secteur et aux attentes des recruteurs.' },
      { title: 'Score de pr\u00e9cision', desc: 'Obtenez un score d\u00e9taill\u00e9 pour chaque section \u2014 Titre, \u00c0 propos, Exp\u00e9rience, Comp\u00e9tences \u2014 avec des pistes d\u2019am\u00e9lioration claires.' },
      { title: 'Rapports bilingues', desc: 'Recevez une analyse compl\u00e8te et des recommandations actionnables en anglais et en fran\u00e7ais pour une clart\u00e9 maximale.' },
      { title: 'Suivi des progr\u00e8s', desc: "Suivez votre am\u00e9lioration au fil du temps avec un historique d\u00e9taill\u00e9 des scores et des m\u00e9triques de croissance." },
      { title: 'Aper\u00e7us audience', desc: 'Comprenez exactement comment votre profil r\u00e9sonne aupr\u00e8s des recruteurs et des responsables RH dans votre secteur cible.' },
      { title: 'Confidentialit\u00e9', desc: 'Vos donn\u00e9es sont enti\u00e8rement crypt\u00e9es et jamais partag\u00e9es. Supprimez vos analyses \u00e0 tout moment en un clic.' },
      { title: 'R\u00e9sultats instantan\u00e9s', desc: 'Obtenez votre analyse IA compl\u00e8te en moins de 2 minutes. Pas d\u2019attente, pas de r\u00e9vision manuelle \u2014 des r\u00e9sultats rapides et pr\u00e9cis.' },
      { title: 'Recommandations expertes', desc: 'Des conseils d\u2019experts en carri\u00e8re, peaufin\u00e9s par l\u2019IA, pour vous aider \u00e0 vous d\u00e9marquer dans n\u2019importe quel secteur.' },
    ],
  },
  pricingPage: {
    badge: 'Tarifs',
    title1: 'Une tarification',
    title2: 'simple et',
    title3: 'transparente',
    subtitle: 'Choisissez le plan qui correspond \u00e0 votre carri\u00e8re. Sans frais cach\u00e9s. R\u00e9siliez ou changez \u00e0 tout moment.',
    footnote: 'Tous les plans incluent un essai gratuit de 14 jours. Aucune carte de cr\u00e9dit requise.',
  },
  analyze: {
    title: 'Analysez votre profil',
    subtitle: 'T\u00e9l\u00e9chargez votre PDF LinkedIn pour une analyse IA instantan\u00e9e',
    dropzone: 'D\u00e9posez votre PDF LinkedIn ici',
    browse: 'parcourir les fichiers',
    pdfOnly: 'Seuls les fichiers PDF sont accept\u00e9s',
    ready: 'Pr\u00eat \u00e0 analyser',
    generate: 'G\u00e9n\u00e9rer le rapport IA',
    analyzing: 'Analyse de votre profil en cours\u2026',
    newAnalysis: 'Nouvelle analyse',
    back: 'Retour \u00e0 l\u2019accueil',
    error: 'Veuillez t\u00e9l\u00e9charger un fichier PDF valide.',
    steps: ['T\u00e9l\u00e9charger PDF', 'Analyse IA', 'Obtenir le rapport'],
    history: 'Analyses r\u00e9centes',
    search: 'Rechercher par nom\u2026',
    clear: 'Tout effacer',
    score: 'Score',
    scores: 'Scores des sections',
    click: '(cliquez pour les d\u00e9tails)',
    overall: "Score d'impact global",
    english: 'Rapport anglais',
    french: 'Rapport fran\u00e7ais',
    download: 'T\u00e9l\u00e9charger PDF',
    modal: 'Analyse de section',
    issues: 'Probl\u00e8mes critiques',
    recommendation: 'Recommandation',
    content: 'Contenu extrait',
    toast: 'Analyse termin\u00e9e ! Consultez vos r\u00e9sultats ci-dessous.',
    workspace: 'Espace de travail',
    objective: 'Choisissez votre objectif',
    objectiveDesc: 'S\u00e9lectionnez ce que vous voulez accomplir. L\u2019IA adaptera ses recommandations \u00e0 votre objectif.',
    objectives: {
      general: { title: 'Bilan g\u00e9n\u00e9ral', desc: 'Obtenez une \u00e9valuation compl\u00e8te' },
      get_a_job: { title: 'Obtenir un emploi', desc: 'Optimisez pour les recruteurs et ATS' },
      attract_clients: { title: 'Attirer des clients', desc: 'Positionnez-vous en expert de confiance' },
      grow_network: { title: 'D\u00e9velopper son r\u00e9seau', desc: '\u00c9tendez votre port\u00e9e professionnelle' },
      optimize_seo: { title: 'Visibilit\u00e9 SEO', desc: 'Apparaissez plus haut dans les recherches' },
    },
  },
  footer: {
    desc: "Optimisation de profil LinkedIn par IA pour les professionnels qui veulent se d\u00e9marquer et acc\u00e9l\u00e9rer leur carri\u00e8re.",
    product: 'Produit',
    resources: 'Ressources',
    company: 'Entreprise',
    blog: 'Blog',
    cases: '\u00c9tudes de cas',
    help: 'Centre d\u2019aide',
    about: '\u00c0 propos',
    privacy: 'Confidentialit\u00e9',
    terms: 'Conditions',
    rights: 'Tous droits r\u00e9serv\u00e9s.',
    built: 'Con\u00e7u avec passion pour les professionnels du monde entier',
  },
  faq: {
    badge: 'FAQ',
    title1: 'Questions',
    title2: 'fr\u00e9quentes',
    subtitle: 'Tout ce que vous devez savoir sur LinkAnalyst et son fonctionnement.',
    items: [
      { q: "Comment fonctionne l'analyse IA ?", a: "Notre syst\u00e8me IA multi-agent extrait le texte de votre PDF LinkedIn et \u00e9value chaque section \u2014 Titre, \u00c0 propos, Exp\u00e9rience, Comp\u00e9tences, Formation \u2014 par rapport aux r\u00e9f\u00e9rences du secteur et aux pr\u00e9f\u00e9rences des recruteurs." },
      { q: 'Mes donn\u00e9es sont-elles s\u00e9curis\u00e9es ?', a: 'Absolument. Tous les PDF t\u00e9l\u00e9charg\u00e9s sont crypt\u00e9s en transit et au repos. Vos donn\u00e9es ne sont jamais partag\u00e9es avec des tiers et vous pouvez supprimer vos analyses \u00e0 tout moment.' },
      { q: 'Quels formats de fichiers sont support\u00e9s ?', a: 'Nous supportons actuellement les exports PDF de LinkedIn. Exportez votre profil en 30 secondes : allez sur votre profil LinkedIn, cliquez sur "Plus" \u2192 "Enregistrer en PDF" et t\u00e9l\u00e9chargez le fichier ici.' },
      { q: "Combien de temps prend l'analyse ?", a: "La plupart des analyses se terminent en moins de 2 minutes. L'IA traite votre profil section par section, g\u00e9n\u00e8re des scores, identifie les probl\u00e8mes et produit des recommandations actionnables en anglais et en fran\u00e7ais." },
      { q: 'Puis-je r\u00e9-analyser mon profil apr\u00e8s modifications ?', a: 'Oui ! Les abonn\u00e9s au plan Professionnel b\u00e9n\u00e9ficient d\u2019analyses illimit\u00e9es. T\u00e9l\u00e9chargez simplement votre PDF mis \u00e0 jour pour obtenir une nouvelle analyse avec des scores et recommandations actualis\u00e9s.' },
      { q: 'Quelle est la diff\u00e9rence entre D\u00e9butant et Professionnel ?', a: 'D\u00e9butant inclut 1 analyse par mois avec un score de base. Professionnel offre des analyses illimit\u00e9es, des aper\u00e7us approfondis, des plans strat\u00e9giques personnalis\u00e9s, des rapports bilingues, un suivi historique et un support prioritaire.' },
    ],
  },
};

const LangContext = createContext();

export const useLang = () => useContext(LangContext);

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('linky-lang');
    return saved || 'en';
  });

  useEffect(() => {
    localStorage.setItem('linky-lang', lang);
  }, [lang]);

  const t = useCallback((path) => {
    const dict = lang === 'fr' ? fr : en;
    const keys = path.split('.');
    let val = dict;
    for (const key of keys) {
      if (val == null) return path;
      val = val[key];
    }
    return val ?? path;
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'fr' : 'en'));
  }, []);

  return (
    <LangContext.Provider value={{ lang, t, toggleLang, setLang }}>
      {children}
    </LangContext.Provider>
  );
};
