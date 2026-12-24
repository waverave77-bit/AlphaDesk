// Homepage copy in every language (rendered by components/Landing.tsx).
// To add a language: add a code to LANGS, a LANG_NAMES entry,
// and a Copy object below — /<code> is generated automatically.

export const LANGS = ['en', 'es', 'fr', 'pt', 'de'] as const
export type Lang = (typeof LANGS)[number]
export const LANG_NAMES: Record<Lang, string> = { en: 'English', es: 'Español', fr: 'Français', pt: 'Português', de: 'Deutsch' }
export const LANG_LOCALES: Record<Lang, string> = { en: 'en_US', es: 'es_ES', fr: 'fr_FR', pt: 'pt_BR', de: 'de_DE' }

export interface Copy {
  title: string
  description: string
  signIn: string
  start: string
  heroA: string
  heroB: string
  heroSub: string
  startFree: string
  lookAround: string
  noAccount: string
  featuresTitle: string
  featuresSub: string
  features: { title: string; desc: string; badge?: string }[]
  disclaimer: string
  challengeTag: string
  challengeTitle: string
  challengeDesc: string
  challengeBtn: string
  faqTitle: string
  faqSub: string
  faq: { q: string; a: string }[]
  pricingTitle: string
  pricingSub: string
  free: string
  perMonth: string
  noCard: string
  freeList: string[]
  startForFree: string
  mostPopular: string
  pro: string
  cancelAnytime: string
  proList: string[]
  unlockPro: string
  termsTitle: string
  termsSub: string
  browseDict: string
  finalTitle: string
  finalSub: string
  nav: { dictionary: string; guides: string; learn: string; challenge: string; markets: string; privacy: string; terms: string }
  note: string
}

export const COPY: Record<Lang, Copy> = {
  en: {
    title: 'Mr. Guy Invests — Learn Investing the Fun Way',
    description: 'Mr. Guy Invests is the beginner-friendly way to learn investing: bite-sized lessons, a $100K virtual practice account, and an AI tutor that explains any stock in plain English.',
    signIn: 'Sign in',
    start: 'Start →',
    heroA: 'Learn investing like a',
    heroB: 'game.',
    heroSub: 'Bite-sized lessons, a $100K practice account, and Mr. Guy to explain anything in plain English. No finance degree. No confusing terms. No real risk.',
    startFree: 'Start free',
    lookAround: 'Look around first',
    noAccount: 'No account needed to look around.',
    featuresTitle: 'Everything a beginner needs',
    featuresSub: 'Six ways to go from “I have no idea” to “I’ve got this” — all in one place.',
    features: [
      { title: 'Learn the Basics', desc: 'Bite-sized lessons that take you from clueless to confident. Earn XP, keep your streak, level up.', badge: 'Start here' },
      { title: '$100K Challenge', desc: 'Practice with $100,000 in virtual cash. Real stocks, real prices, zero real risk.', badge: 'Free to play' },
      { title: 'Ask Mr. Guy', desc: 'Ask anything about any stock and get a straight, plain-English answer — never a wall of confusing terms.' },
      { title: 'Investing Dictionary', desc: 'P/E ratio, market cap, short squeeze — every confusing term explained like you are a person.' },
      { title: 'Research a Stock', desc: 'When you are ready to go deeper: the real numbers, news, and charts for any company.' },
      { title: 'Markets & Earnings', desc: 'See what is moving today and which companies report next — without the endless doom-scroll.' },
    ],
    disclaimer: 'For informational and educational purposes only. Not financial advice. Always consult a qualified professional before investing.',
    challengeTag: 'Free to play',
    challengeTitle: 'The $100K Challenge',
    challengeDesc: 'Think you can beat the market? Start with $100,000 in virtual cash, trade real stocks at real prices, and climb the leaderboard — before a single real dollar is on the line.',
    challengeBtn: 'Join the challenge',
    faqTitle: 'Good questions',
    faqSub: 'Honest answers before you sign up for anything.',
    faq: [
      { q: 'Do I need to know anything about investing?', a: 'Nope — that is the whole point. You start at zero with short beginner lessons and a $100K practice account. No experience required.' },
      { q: 'Will I lose real money?', a: 'Never. The $100K Challenge uses 100% virtual cash, so you can practice and make mistakes with zero real risk.' },
      { q: 'Is this financial advice?', a: 'No. Mr. Guy Invests is an educational tool. Nothing here is financial advice — always do your own research and consult a qualified professional.' },
      { q: 'Is it actually free?', a: 'Yes. The lessons, the dictionary, and the full $100K Challenge are free. Pro just lifts the daily limits on the AI tools for $4.99/month.' },
      { q: 'Are stock prices real-time?', a: 'Prices may be delayed up to 15 minutes. Always verify with your broker before making a real trade.' },
      { q: 'Can I cancel Pro anytime?', a: 'Yes — cancel anytime, no fees. You keep Pro access until the end of your billing period.' },
    ],
    pricingTitle: 'Start free. Upgrade if you love it.',
    pricingSub: 'No credit card, no commitment — real value from day one.',
    free: 'Free',
    perMonth: '/month',
    noCard: 'No credit card needed',
    freeList: ['All lessons & the learning path', '$100K Challenge (full access)', 'Investing dictionary', 'Markets, earnings & watchlist', '3 Mr. Guy chats/day', '2 AI stock breakdowns/day'],
    startForFree: 'Start for free',
    mostPopular: 'Most popular',
    pro: 'Pro',
    cancelAnytime: 'Cancel anytime',
    proList: ['Everything in Free', 'Unlimited Mr. Guy chat', 'Unlimited AI stock breakdowns', 'No daily limits, ever', 'A 2nd $100K portfolio', 'Exclusive colour themes & outfits', 'A Pro badge on the leaderboard'],
    unlockPro: 'Unlock Pro — $4.99',
    termsTitle: 'Confused by a word? Start here.',
    termsSub: 'Every investing term explained in plain English — free, no sign-up.',
    browseDict: 'Browse the full dictionary →',
    finalTitle: 'Go from confused to confident.',
    finalSub: 'Join the beginners learning investing the fun way — one small lesson at a time.',
    nav: { dictionary: 'Dictionary', guides: 'Guides', learn: 'Learn', challenge: '$100K Challenge', markets: 'Markets', privacy: 'Privacy', terms: 'Terms' },
    note: '',
  },
  es: {
    title: 'Mr. Guy Invests — Aprende a invertir de forma divertida',
    description: 'Mr. Guy Invests es la forma más fácil de aprender a invertir: lecciones cortas, una cuenta de práctica virtual de $100K y un tutor de IA que explica cualquier acción en lenguaje sencillo.',
    signIn: 'Iniciar sesión',
    start: 'Empezar →',
    heroA: 'Aprende a invertir como en un',
    heroB: 'juego.',
    heroSub: 'Lecciones cortas, una cuenta de práctica de $100K y Mr. Guy para explicártelo todo en lenguaje sencillo. Sin títulos en finanzas. Sin términos confusos. Sin riesgo real.',
    startFree: 'Empieza gratis',
    lookAround: 'Echa un vistazo primero',
    noAccount: 'No necesitas cuenta para echar un vistazo.',
    featuresTitle: 'Todo lo que un principiante necesita',
    featuresSub: 'Seis formas de pasar de “no tengo ni idea” a “esto lo tengo controlado”, todo en un solo lugar.',
    features: [
      { title: 'Aprende lo básico', desc: 'Lecciones cortas que te llevan de no saber nada a sentirte seguro. Gana XP, mantén tu racha y sube de nivel.', badge: 'Empieza aquí' },
      { title: 'Desafío de $100K', desc: 'Practica con $100,000 en dinero virtual. Acciones reales, precios reales, cero riesgo real.', badge: 'Gratis' },
      { title: 'Pregúntale a Mr. Guy', desc: 'Pregunta lo que quieras sobre cualquier acción y recibe una respuesta clara y sencilla, sin un muro de términos confusos.' },
      { title: 'Diccionario de inversión', desc: 'Ratio P/E, capitalización de mercado, short squeeze: cada término confuso explicado como a una persona normal.' },
      { title: 'Investiga una acción', desc: 'Cuando estés listo para profundizar: los números reales, noticias y gráficos de cualquier empresa.' },
      { title: 'Mercados y resultados', desc: 'Mira qué se mueve hoy y qué empresas presentan resultados pronto, sin el scroll infinito de malas noticias.' },
    ],
    disclaimer: 'Solo con fines informativos y educativos. No es asesoramiento financiero. Consulta siempre a un profesional cualificado antes de invertir.',
    challengeTag: 'Gratis',
    challengeTitle: 'El Desafío de $100K',
    challengeDesc: '¿Crees que puedes ganarle al mercado? Empieza con $100,000 en dinero virtual, opera acciones reales a precios reales y sube en la clasificación, antes de arriesgar un solo dólar real.',
    challengeBtn: 'Únete al desafío',
    faqTitle: 'Buenas preguntas',
    faqSub: 'Respuestas honestas antes de registrarte en nada.',
    faq: [
      { q: '¿Necesito saber algo de inversión?', a: 'No, esa es la idea. Empiezas desde cero con lecciones cortas para principiantes y una cuenta de práctica de $100K. No hace falta experiencia.' },
      { q: '¿Perderé dinero real?', a: 'Nunca. El Desafío de $100K usa 100 % dinero virtual, así que puedes practicar y cometer errores sin ningún riesgo real.' },
      { q: '¿Esto es asesoramiento financiero?', a: 'No. Mr. Guy Invests es una herramienta educativa. Nada aquí es asesoramiento financiero: investiga siempre por tu cuenta y consulta a un profesional cualificado.' },
      { q: '¿De verdad es gratis?', a: 'Sí. Las lecciones, el diccionario y el Desafío de $100K completo son gratis. Pro solo elimina los límites diarios de las herramientas de IA por $4.99 al mes.' },
      { q: '¿Los precios de las acciones son en tiempo real?', a: 'Los precios pueden tener hasta 15 minutos de retraso. Verifica siempre con tu bróker antes de hacer una operación real.' },
      { q: '¿Puedo cancelar Pro cuando quiera?', a: 'Sí, cancela cuando quieras y sin comisiones. Mantienes el acceso Pro hasta el final del periodo de facturación.' },
    ],
    pricingTitle: 'Empieza gratis. Mejora si te encanta.',
    pricingSub: 'Sin tarjeta de crédito ni compromiso: valor real desde el primer día.',
    free: 'Gratis',
    perMonth: '/mes',
    noCard: 'No necesitas tarjeta de crédito',
    freeList: ['Todas las lecciones y la ruta de aprendizaje', 'Desafío de $100K (acceso completo)', 'Diccionario de inversión', 'Mercados, resultados y lista de seguimiento', '3 chats con Mr. Guy al día', '2 análisis de acciones con IA al día'],
    startForFree: 'Empieza gratis',
    mostPopular: 'Más popular',
    pro: 'Pro',
    cancelAnytime: 'Cancela cuando quieras',
    proList: ['Todo lo de Gratis', 'Chat ilimitado con Mr. Guy', 'Análisis de acciones con IA ilimitados', 'Sin límites diarios, nunca', 'Una segunda cartera de $100K', 'Temas de color y atuendos exclusivos', 'Una insignia Pro en la clasificación'],
    unlockPro: 'Desbloquea Pro — $4.99',
    termsTitle: '¿Una palabra te confunde? Empieza aquí.',
    termsSub: 'Cada término de inversión explicado en lenguaje sencillo: gratis y sin registro.',
    browseDict: 'Ver el diccionario completo →',
    finalTitle: 'Pasa de la confusión a la confianza.',
    finalSub: 'Únete a los principiantes que aprenden a invertir de forma divertida, una pequeña lección a la vez.',
    nav: { dictionary: 'Diccionario', guides: 'Guías', learn: 'Aprender', challenge: 'Desafío $100K', markets: 'Mercados', privacy: 'Privacidad', terms: 'Términos' },
    note: 'Las lecciones, guías y la app están disponibles en inglés.',
  },
  fr: {
    title: 'Mr. Guy Invests — Apprenez à investir en vous amusant',
    description: 'Mr. Guy Invests est la façon la plus simple d’apprendre à investir : des leçons courtes, un compte d’entraînement virtuel de 100 000 $ et un tuteur IA qui explique n’importe quelle action en termes simples.',
    signIn: 'Se connecter',
    start: 'Commencer →',
    heroA: 'Apprenez à investir comme dans un',
    heroB: 'jeu.',
    heroSub: 'Des leçons courtes, un compte d’entraînement de 100 000 $ et Mr. Guy pour tout vous expliquer simplement. Pas besoin de diplôme en finance. Pas de jargon. Aucun risque réel.',
    startFree: 'Commencer gratuitement',
    lookAround: 'Jeter un œil d’abord',
    noAccount: 'Aucun compte nécessaire pour jeter un œil.',
    featuresTitle: 'Tout ce dont un débutant a besoin',
    featuresSub: 'Six façons de passer de « je n’y comprends rien » à « je gère », réunies au même endroit.',
    features: [
      { title: 'Apprendre les bases', desc: 'Des leçons courtes pour passer de novice à confiant. Gagnez de l’XP, gardez votre série et montez de niveau.', badge: 'Commencez ici' },
      { title: 'Défi 100 000 $', desc: 'Entraînez-vous avec 100 000 $ virtuels. De vraies actions, de vrais prix, aucun risque réel.', badge: 'Gratuit' },
      { title: 'Demandez à Mr. Guy', desc: 'Posez n’importe quelle question sur n’importe quelle action et obtenez une réponse claire, sans mur de termes compliqués.' },
      { title: 'Dictionnaire de l’investissement', desc: 'Ratio P/E, capitalisation boursière, short squeeze : chaque terme compliqué expliqué simplement.' },
      { title: 'Analyser une action', desc: 'Quand vous êtes prêt à aller plus loin : les vrais chiffres, l’actualité et les graphiques de n’importe quelle entreprise.' },
      { title: 'Marchés et résultats', desc: 'Voyez ce qui bouge aujourd’hui et quelles entreprises publient bientôt leurs résultats, sans le défilement déprimant.' },
    ],
    disclaimer: 'À titre informatif et éducatif uniquement. Ne constitue pas un conseil financier. Consultez toujours un professionnel qualifié avant d’investir.',
    challengeTag: 'Gratuit',
    challengeTitle: 'Le Défi 100 000 $',
    challengeDesc: 'Vous pensez battre le marché ? Partez avec 100 000 $ virtuels, échangez de vraies actions à de vrais prix et grimpez au classement, avant de risquer le moindre vrai dollar.',
    challengeBtn: 'Rejoindre le défi',
    faqTitle: 'Bonnes questions',
    faqSub: 'Des réponses honnêtes avant de vous inscrire à quoi que ce soit.',
    faq: [
      { q: 'Dois-je déjà m’y connaître en investissement ?', a: 'Non, c’est justement le but. Vous partez de zéro avec de courtes leçons pour débutants et un compte d’entraînement de 100 000 $. Aucune expérience requise.' },
      { q: 'Vais-je perdre de l’argent réel ?', a: 'Jamais. Le Défi 100 000 $ utilise de l’argent 100 % virtuel : vous pouvez vous entraîner et faire des erreurs sans aucun risque réel.' },
      { q: 'Est-ce un conseil financier ?', a: 'Non. Mr. Guy Invests est un outil éducatif. Rien ici n’est un conseil financier : faites toujours vos propres recherches et consultez un professionnel qualifié.' },
      { q: 'Est-ce vraiment gratuit ?', a: 'Oui. Les leçons, le dictionnaire et le Défi 100 000 $ complet sont gratuits. Pro lève simplement les limites quotidiennes des outils d’IA pour 4,99 $ par mois.' },
      { q: 'Les cours des actions sont-ils en temps réel ?', a: 'Les cours peuvent avoir jusqu’à 15 minutes de retard. Vérifiez toujours auprès de votre courtier avant de passer un vrai ordre.' },
      { q: 'Puis-je résilier Pro à tout moment ?', a: 'Oui, résiliez quand vous voulez, sans frais. Vous gardez l’accès Pro jusqu’à la fin de votre période de facturation.' },
    ],
    pricingTitle: 'Commencez gratuitement. Passez à Pro si vous aimez.',
    pricingSub: 'Pas de carte bancaire, pas d’engagement : de la vraie valeur dès le premier jour.',
    free: 'Gratuit',
    perMonth: '/mois',
    noCard: 'Aucune carte bancaire requise',
    freeList: ['Toutes les leçons et le parcours d’apprentissage', 'Défi 100 000 $ (accès complet)', 'Dictionnaire de l’investissement', 'Marchés, résultats et liste de suivi', '3 discussions avec Mr. Guy par jour', '2 analyses d’actions par IA par jour'],
    startForFree: 'Commencer gratuitement',
    mostPopular: 'Le plus populaire',
    pro: 'Pro',
    cancelAnytime: 'Résiliable à tout moment',
    proList: ['Tout ce qui est dans Gratuit', 'Discussions illimitées avec Mr. Guy', 'Analyses d’actions par IA illimitées', 'Aucune limite quotidienne, jamais', 'Un 2e portefeuille de 100 000 $', 'Thèmes de couleurs et tenues exclusifs', 'Un badge Pro au classement'],
    unlockPro: 'Débloquer Pro — 4,99 $',
    termsTitle: 'Un mot vous échappe ? Commencez ici.',
    termsSub: 'Chaque terme d’investissement expliqué simplement, gratuit et sans inscription.',
    browseDict: 'Parcourir tout le dictionnaire →',
    finalTitle: 'De la confusion à la confiance.',
    finalSub: 'Rejoignez les débutants qui apprennent à investir en s’amusant, une petite leçon à la fois.',
    nav: { dictionary: 'Dictionnaire', guides: 'Guides', learn: 'Apprendre', challenge: 'Défi 100 000 $', markets: 'Marchés', privacy: 'Confidentialité', terms: 'Conditions' },
    note: 'Les leçons, guides et l’application sont disponibles en anglais.',
  },
  pt: {
    title: 'Mr. Guy Invests — Aprenda a investir de forma divertida',
    description: 'O Mr. Guy Invests é o jeito mais fácil de aprender a investir: lições curtas, uma conta de prática virtual de $100K e um tutor de IA que explica qualquer ação em linguagem simples.',
    signIn: 'Entrar',
    start: 'Começar →',
    heroA: 'Aprenda a investir como em um',
    heroB: 'jogo.',
    heroSub: 'Lições curtas, uma conta de prática de $100K e o Mr. Guy para explicar tudo em linguagem simples. Sem diploma em finanças. Sem termos confusos. Sem risco real.',
    startFree: 'Comece grátis',
    lookAround: 'Dê uma olhada primeiro',
    noAccount: 'Não precisa de conta para dar uma olhada.',
    featuresTitle: 'Tudo o que um iniciante precisa',
    featuresSub: 'Seis jeitos de ir de “não faço ideia” para “eu entendo isso”, tudo em um só lugar.',
    features: [
      { title: 'Aprenda o básico', desc: 'Lições curtas que levam você de perdido a confiante. Ganhe XP, mantenha sua sequência e suba de nível.', badge: 'Comece aqui' },
      { title: 'Desafio de $100K', desc: 'Pratique com $100.000 em dinheiro virtual. Ações reais, preços reais, zero risco real.', badge: 'Grátis' },
      { title: 'Pergunte ao Mr. Guy', desc: 'Pergunte qualquer coisa sobre qualquer ação e receba uma resposta direta e simples, sem um monte de termos confusos.' },
      { title: 'Dicionário de investimentos', desc: 'Índice P/L, valor de mercado, short squeeze: cada termo confuso explicado de forma simples.' },
      { title: 'Pesquise uma ação', desc: 'Quando estiver pronto para ir mais fundo: os números reais, notícias e gráficos de qualquer empresa.' },
      { title: 'Mercados e resultados', desc: 'Veja o que está se movendo hoje e quais empresas divulgam resultados em breve, sem o scroll infinito de más notícias.' },
    ],
    disclaimer: 'Apenas para fins informativos e educacionais. Não é aconselhamento financeiro. Consulte sempre um profissional qualificado antes de investir.',
    challengeTag: 'Grátis',
    challengeTitle: 'O Desafio de $100K',
    challengeDesc: 'Acha que consegue vencer o mercado? Comece com $100.000 em dinheiro virtual, negocie ações reais a preços reais e suba no ranking, antes de arriscar um único dólar de verdade.',
    challengeBtn: 'Entre no desafio',
    faqTitle: 'Boas perguntas',
    faqSub: 'Respostas honestas antes de você se cadastrar em qualquer coisa.',
    faq: [
      { q: 'Preciso saber alguma coisa sobre investimentos?', a: 'Não, esse é o objetivo. Você começa do zero com lições curtas para iniciantes e uma conta de prática de $100K. Não precisa de experiência.' },
      { q: 'Vou perder dinheiro de verdade?', a: 'Nunca. O Desafio de $100K usa 100% de dinheiro virtual, então você pode praticar e errar sem nenhum risco real.' },
      { q: 'Isto é aconselhamento financeiro?', a: 'Não. O Mr. Guy Invests é uma ferramenta educacional. Nada aqui é aconselhamento financeiro: pesquise sempre por conta própria e consulte um profissional qualificado.' },
      { q: 'É realmente grátis?', a: 'Sim. As lições, o dicionário e o Desafio de $100K completo são grátis. O Pro apenas remove os limites diários das ferramentas de IA por $4,99 por mês.' },
      { q: 'Os preços das ações são em tempo real?', a: 'Os preços podem ter até 15 minutos de atraso. Confirme sempre com sua corretora antes de fazer uma operação real.' },
      { q: 'Posso cancelar o Pro quando quiser?', a: 'Sim, cancele quando quiser, sem taxas. Você mantém o acesso Pro até o fim do período de cobrança.' },
    ],
    pricingTitle: 'Comece grátis. Faça upgrade se gostar.',
    pricingSub: 'Sem cartão de crédito, sem compromisso: valor real desde o primeiro dia.',
    free: 'Grátis',
    perMonth: '/mês',
    noCard: 'Não precisa de cartão de crédito',
    freeList: ['Todas as lições e a trilha de aprendizado', 'Desafio de $100K (acesso completo)', 'Dicionário de investimentos', 'Mercados, resultados e lista de acompanhamento', '3 conversas com o Mr. Guy por dia', '2 análises de ações com IA por dia'],
    startForFree: 'Comece grátis',
    mostPopular: 'Mais popular',
    pro: 'Pro',
    cancelAnytime: 'Cancele quando quiser',
    proList: ['Tudo do plano Grátis', 'Chat ilimitado com o Mr. Guy', 'Análises de ações com IA ilimitadas', 'Sem limites diários, nunca', 'Uma 2ª carteira de $100K', 'Temas de cores e roupas exclusivos', 'Um selo Pro no ranking'],
    unlockPro: 'Desbloqueie o Pro — $4,99',
    termsTitle: 'Confuso com uma palavra? Comece aqui.',
    termsSub: 'Cada termo de investimento explicado em linguagem simples: grátis e sem cadastro.',
    browseDict: 'Ver o dicionário completo →',
    finalTitle: 'Saia da confusão e ganhe confiança.',
    finalSub: 'Junte-se aos iniciantes que aprendem a investir de forma divertida, uma pequena lição por vez.',
    nav: { dictionary: 'Dicionário', guides: 'Guias', learn: 'Aprender', challenge: 'Desafio $100K', markets: 'Mercados', privacy: 'Privacidade', terms: 'Termos' },
    note: 'As lições, guias e o app estão disponíveis em inglês.',
  },
  de: {
    title: 'Mr. Guy Invests — Investieren lernen mit Spaß',
    description: 'Mr. Guy Invests ist der einfachste Weg, Investieren zu lernen: kurze Lektionen, ein virtuelles 100.000-$-Übungskonto und ein KI-Tutor, der jede Aktie in einfachen Worten erklärt.',
    signIn: 'Anmelden',
    start: 'Los geht’s →',
    heroA: 'Investieren lernen wie ein',
    heroB: 'Spiel.',
    heroSub: 'Kurze Lektionen, ein 100.000-$-Übungskonto und Mr. Guy, der dir alles in einfachen Worten erklärt. Kein Finanzstudium. Keine verwirrenden Begriffe. Kein echtes Risiko.',
    startFree: 'Kostenlos starten',
    lookAround: 'Erst mal umsehen',
    noAccount: 'Zum Umsehen brauchst du kein Konto.',
    featuresTitle: 'Alles, was Einsteiger brauchen',
    featuresSub: 'Sechs Wege von „keine Ahnung“ zu „das hab ich drauf“, alles an einem Ort.',
    features: [
      { title: 'Die Grundlagen lernen', desc: 'Kurze Lektionen, die dich von ahnungslos zu selbstsicher bringen. Sammle XP, halte deine Serie und steige auf.', badge: 'Hier starten' },
      { title: '100.000-$-Challenge', desc: 'Übe mit 100.000 $ virtuellem Geld. Echte Aktien, echte Preise, null echtes Risiko.', badge: 'Kostenlos' },
      { title: 'Frag Mr. Guy', desc: 'Frag alles zu jeder Aktie und bekomme eine klare, einfache Antwort, ohne eine Wand aus Fachbegriffen.' },
      { title: 'Investment-Lexikon', desc: 'KGV, Marktkapitalisierung, Short Squeeze: jeder verwirrende Begriff einfach erklärt.' },
      { title: 'Eine Aktie recherchieren', desc: 'Wenn du tiefer einsteigen willst: die echten Zahlen, Nachrichten und Charts zu jedem Unternehmen.' },
      { title: 'Märkte & Quartalszahlen', desc: 'Sieh, was sich heute bewegt und welche Unternehmen als Nächstes Zahlen melden, ohne endloses Doomscrollen.' },
    ],
    disclaimer: 'Nur zu Informations- und Bildungszwecken. Keine Anlageberatung. Sprich vor dem Investieren immer mit einem qualifizierten Fachmann.',
    challengeTag: 'Kostenlos',
    challengeTitle: 'Die 100.000-$-Challenge',
    challengeDesc: 'Glaubst du, du schlägst den Markt? Starte mit 100.000 $ virtuellem Geld, handle echte Aktien zu echten Preisen und klettere in der Rangliste, bevor auch nur ein echter Dollar im Spiel ist.',
    challengeBtn: 'Challenge beitreten',
    faqTitle: 'Gute Fragen',
    faqSub: 'Ehrliche Antworten, bevor du dich irgendwo anmeldest.',
    faq: [
      { q: 'Muss ich etwas über Investieren wissen?', a: 'Nein, genau darum geht es. Du startest bei null mit kurzen Anfänger-Lektionen und einem 100.000-$-Übungskonto. Keine Erfahrung nötig.' },
      { q: 'Verliere ich echtes Geld?', a: 'Nie. Die 100.000-$-Challenge nutzt zu 100 % virtuelles Geld, du kannst also üben und Fehler machen, ganz ohne echtes Risiko.' },
      { q: 'Ist das eine Anlageberatung?', a: 'Nein. Mr. Guy Invests ist ein Lernangebot. Nichts hier ist Anlageberatung: recherchiere immer selbst und sprich mit einem qualifizierten Fachmann.' },
      { q: 'Ist es wirklich kostenlos?', a: 'Ja. Die Lektionen, das Lexikon und die komplette 100.000-$-Challenge sind kostenlos. Pro hebt nur die Tageslimits der KI-Tools auf, für 4,99 $ im Monat.' },
      { q: 'Sind die Aktienkurse in Echtzeit?', a: 'Kurse können bis zu 15 Minuten verzögert sein. Prüfe sie immer bei deinem Broker, bevor du echt handelst.' },
      { q: 'Kann ich Pro jederzeit kündigen?', a: 'Ja, jederzeit und ohne Gebühren. Du behältst den Pro-Zugang bis zum Ende deines Abrechnungszeitraums.' },
    ],
    pricingTitle: 'Kostenlos starten. Upgraden, wenn es dir gefällt.',
    pricingSub: 'Keine Kreditkarte, keine Verpflichtung: echter Mehrwert ab Tag eins.',
    free: 'Kostenlos',
    perMonth: '/Monat',
    noCard: 'Keine Kreditkarte nötig',
    freeList: ['Alle Lektionen und der Lernpfad', '100.000-$-Challenge (voller Zugang)', 'Investment-Lexikon', 'Märkte, Quartalszahlen & Watchlist', '3 Chats mit Mr. Guy pro Tag', '2 KI-Aktienanalysen pro Tag'],
    startForFree: 'Kostenlos starten',
    mostPopular: 'Am beliebtesten',
    pro: 'Pro',
    cancelAnytime: 'Jederzeit kündbar',
    proList: ['Alles aus Kostenlos', 'Unbegrenzter Chat mit Mr. Guy', 'Unbegrenzte KI-Aktienanalysen', 'Nie wieder Tageslimits', 'Ein zweites 100.000-$-Portfolio', 'Exklusive Farbthemen & Outfits', 'Ein Pro-Abzeichen in der Rangliste'],
    unlockPro: 'Pro freischalten — 4,99 $',
    termsTitle: 'Ein Wort verwirrt dich? Fang hier an.',
    termsSub: 'Jeder Investment-Begriff in einfachen Worten erklärt, kostenlos und ohne Anmeldung.',
    browseDict: 'Das ganze Lexikon durchstöbern →',
    finalTitle: 'Von verwirrt zu selbstsicher.',
    finalSub: 'Schließ dich den Einsteigern an, die mit Spaß investieren lernen, eine kleine Lektion nach der anderen.',
    nav: { dictionary: 'Lexikon', guides: 'Ratgeber', learn: 'Lernen', challenge: '100.000-$-Challenge', markets: 'Märkte', privacy: 'Datenschutz', terms: 'AGB' },
    note: 'Lektionen, Ratgeber und die App sind auf Englisch verfügbar.',
  },
}
