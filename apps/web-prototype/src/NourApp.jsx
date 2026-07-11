import { useState, useEffect, useMemo } from "react";
import {
  Star, Gem, Trophy, Home, BookOpen, ArrowLeft, Sparkles,
  Lock, Check, X, ChevronRight, Users, MapPin, Volume2, Globe
} from "lucide-react";

/* ---------------------------------------------------------
   NOUR — L'Univers Éducatif Intelligent
   Prototype trilingue (AR / FR / EN), aligné sur le
   programme scolaire algérien, avec voix de mascotte.
--------------------------------------------------------- */

const COLORS = {
  blue: "#1976FF", deepBlue: "#0047AB", sky: "#56CCF2", turquoise: "#00D4FF",
  success: "#2ECC71", reward: "#FFD93D", motivation: "#FF8C42", soft: "#FF6B6B", bg: "#F7FAFF",
};

const LANGS = [
  { id: "fr", label: "Français" },
  { id: "ar", label: "العربية" },
  { id: "en", label: "English" },
];

const speakLang = { fr: "fr-FR", ar: "ar-SA", en: "en-US" };

function speak(text, lang) {
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = speakLang[lang] || "fr-FR";
    u.pitch = 1.25;
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  } catch {}
}

const MASCOTS = [
  { id: "fennec", emoji: "🦊", name: { fr: "Fennec", ar: "فنك", en: "Fennec" }, line: { fr: "Curieux et malin", ar: "فضولي وذكي", en: "Curious and clever" } },
  { id: "hibou", emoji: "🦉", name: { fr: "Hibou", ar: "بومة", en: "Owl" }, line: { fr: "Sage et attentif", ar: "حكيم ومنتبه", en: "Wise and attentive" } },
  { id: "robot", emoji: "🤖", name: { fr: "Robot", ar: "روبوت", en: "Robot" }, line: { fr: "Logique et drôle", ar: "منطقي ومرح", en: "Logical and funny" } },
  { id: "lion", emoji: "🦁", name: { fr: "Lionceau", ar: "شبل الأسد", en: "Lion Cub" }, line: { fr: "Courageux et joyeux", ar: "شجاع ومرح", en: "Brave and joyful" } },
  { id: "dragon", emoji: "🐉", name: { fr: "Dragon", ar: "تنين", en: "Dragon" }, line: { fr: "Aventurier et fier", ar: "مغامر وفخور", en: "Adventurous and proud" } },
  { id: "panda", emoji: "🐼", name: { fr: "Panda", ar: "باندا", en: "Panda" }, line: { fr: "Calme et gentil", ar: "هادئ ولطيف", en: "Calm and kind" } },
  { id: "ours", emoji: "🧸", name: { fr: "Petit Ours", ar: "دبدوب صغير", en: "Little Bear" }, line: { fr: "Doux et fidèle", ar: "رقيق ووفي", en: "Gentle and loyal" } },
];

const AVATAR_COLORS = ["#1976FF", "#00D4FF", "#2ECC71", "#FFD93D", "#FF8C42", "#FF6B6B"];
const BUILDINGS = ["🏠", "🏫", "📚", "🏛️", "🔭", "🧪", "🌳", "🎪", "🕌", "🗼"];

const LEVELS = [
  { id: "c1", label: { fr: "Cycle 1", ar: "الطور الأول", en: "Cycle 1" }, sub: { fr: "6-8 ans", ar: "6-8 سنوات", en: "Ages 6-8" } },
  { id: "c2", label: { fr: "Cycle 2", ar: "الطور الثاني", en: "Cycle 2" }, sub: { fr: "9-11 ans", ar: "9-11 سنة", en: "Ages 9-11" } },
  { id: "college", label: { fr: "Collège", ar: "المتوسط", en: "Middle School" }, sub: { fr: "12-14 ans", ar: "12-14 سنة", en: "Ages 12-14" } },
];

const KINGDOMS = [
  {
    id: "math", name: { fr: "Mathématiques", ar: "الرياضيات", en: "Mathematics" }, icon: "🧮", grad: ["#1976FF", "#00D4FF"],
    questions: {
      c1: [
        { q: "Combien font 3 + 4 ?", options: ["6", "7", "8"], a: 1 },
        { q: "Quel nombre vient après 9 ?", options: ["10", "11", "8"], a: 0 },
      ],
      c2: [
        { q: "Combien font 7 × 6 ?", options: ["42", "36", "48"], a: 0 },
        { q: "Quelle est la moitié de 84 ?", options: ["42", "44", "40"], a: 0 },
      ],
      college: [
        { q: "Quel est le résultat de 15% de 200 ?", options: ["30", "20", "15"], a: 0 },
        { q: "Si x + 5 = 12, que vaut x ?", options: ["7", "6", "17"], a: 0 },
      ],
    },
  },
  {
    id: "sciences", name: { fr: "Sciences", ar: "العلوم", en: "Science" }, icon: "🔬", grad: ["#00D4FF", "#2ECC71"],
    questions: {
      c1: [
        { q: "Combien de pattes a un chat ?", options: ["4", "2", "6"], a: 0 },
        { q: "Quel astre nous donne la lumière du jour ?", options: ["Le Soleil", "La Lune", "Une étoile"], a: 0 },
      ],
      c2: [
        { q: "Quel organe pompe le sang dans le corps ?", options: ["Le cœur", "Le foie", "Le poumon"], a: 0 },
        { q: "Quel est l'état de l'eau à 0°C ?", options: ["Solide (glace)", "Liquide", "Gazeux"], a: 0 },
      ],
      college: [
        { q: "Quel gaz les plantes absorbent-elles pour la photosynthèse ?", options: ["Le dioxyde de carbone", "L'oxygène", "L'azote"], a: 0 },
        { q: "Combien d'os compte le corps humain adulte, environ ?", options: ["206", "150", "300"], a: 0 },
      ],
    },
  },
  {
    id: "histoire", name: { fr: "Histoire d'Algérie", ar: "تاريخ الجزائر", en: "Algerian History" }, icon: "📜", grad: ["#FF8C42", "#FFD93D"],
    questions: {
      c1: [
        { q: "Quelles sont les couleurs du drapeau algérien ?", options: ["Rouge, blanc et vert", "Bleu et blanc", "Noir et jaune"], a: 0 },
        { q: "Quel jour fête-t-on l'indépendance de l'Algérie ?", options: ["Le 5 juillet", "Le 1er novembre", "Le 19 mars"], a: 0 },
      ],
      c2: [
        { q: "Qui était l'Émir Abdelkader ?", options: ["Un résistant à la colonisation française", "Un roi numide", "Un explorateur"], a: 0 },
        { q: "En quelle année a commencé la Révolution algérienne ?", options: ["1954", "1962", "1830"], a: 0 },
      ],
      college: [
        { q: "Quel roi numide a unifié le royaume de Numidie ?", options: ["Massinissa", "Jugurtha", "Syphax"], a: 0 },
        { q: "Que marque le 19 mars 1962 ?", options: ["Les accords d'Évian / le cessez-le-feu", "L'indépendance officielle", "Le début de la colonisation"], a: 0 },
      ],
    },
  },
  {
    id: "geo", name: { fr: "Géographie & Wilayas", ar: "الجغرافيا والولايات", en: "Geography & Provinces" }, icon: "🌍", grad: ["#2ECC71", "#56CCF2"],
    questions: {
      c1: [
        { q: "Quelle est la capitale de l'Algérie ?", options: ["Alger", "Oran", "Constantine"], a: 0 },
        { q: "Comment s'appelle la deuxième plus grande ville d'Algérie, surnommée « El Bahia » ?", options: ["Oran", "Annaba", "Sétif"], a: 0 },
        { q: "Dans quel continent se trouve l'Algérie ?", options: ["L'Afrique", "L'Asie", "L'Europe"], a: 0 },
      ],
      c2: [
        { q: "Quel est le plus grand désert chaud du monde, dont une partie est en Algérie ?", options: ["Le Sahara", "Le Gobi", "Le Kalahari"], a: 0 },
        { q: "Quelle wilaya abrite les célèbres ruines romaines de Timgad ?", options: ["Batna", "Tlemcen", "Béjaïa"], a: 0 },
        { q: "Quelle mer borde le nord de l'Algérie ?", options: ["La Méditerranée", "La mer Rouge", "La mer Noire"], a: 0 },
      ],
      college: [
        { q: "Quelle chaîne de montagnes traverse le nord de l'Algérie ?", options: ["L'Atlas", "L'Himalaya", "Les Alpes"], a: 0 },
        { q: "Quelle wilaya du grand Sud est connue pour le plateau de l'Assekrem ?", options: ["Tamanrasset", "Ouargla", "Adrar"], a: 0 },
        { q: "Quel est le pays le plus vaste d'Afrique par sa superficie ?", options: ["L'Algérie", "L'Égypte", "Le Nigeria"], a: 0 },
      ],
    },
  },
  {
    id: "islam", name: { fr: "Éducation Islamique", ar: "التربية الإسلامية", en: "Islamic Education" }, icon: "🕌", grad: ["#2ECC71", "#1976FF"],
    questions: {
      c1: [
        { q: "Combien de prières fait-on chaque jour en Islam ?", options: ["5", "3", "7"], a: 0 },
        { q: "Quel est le mois du jeûne dans l'Islam ?", options: ["Ramadan", "Chaabane", "Chawwal"], a: 0 },
      ],
      c2: [
        { q: "Quel est le premier pilier de l'Islam ?", options: ["La Chahada (attestation de foi)", "La prière", "Le jeûne"], a: 0 },
        { q: "Vers quelle ville se tourne-t-on pour la prière ?", options: ["La Mecque", "Médine", "Jérusalem"], a: 0 },
      ],
      college: [
        { q: "Combien de piliers compte l'Islam ?", options: ["5", "4", "6"], a: 0 },
        { q: "Comment appelle-t-on le pèlerinage à la Mecque ?", options: ["Le Hajj", "L'Omra seulement", "Le Ramadan"], a: 0 },
      ],
    },
  },
  {
    id: "arabe", name: { fr: "Langue Arabe", ar: "اللغة العربية", en: "Arabic Language" }, icon: "📖", grad: ["#FF6B6B", "#FF8C42"],
    questions: {
      c1: [
        { q: "Combien de lettres compte l'alphabet arabe ?", options: ["28", "26", "30"], a: 0 },
        { q: "Comment dit-on « livre » en arabe ?", options: ["كتاب", "قلم", "باب"], a: 0 },
      ],
      c2: [
        { q: "Quel est le pluriel de « ولد » (garçon) ?", options: ["أولاد", "بنات", "رجال"], a: 0 },
        { q: "Complète : السماء ... (Le ciel est ...)", options: ["زرقاء", "أحمر", "أخضر"], a: 0 },
      ],
      college: [
        { q: "Quelle est la nature du mot « يكتب » (il écrit) ?", options: ["Un verbe au présent", "Un nom", "Un adjectif"], a: 0 },
        { q: "Quel est l'antonyme de « كبير » (grand) ?", options: ["صغير", "طويل", "جميل"], a: 0 },
      ],
    },
  },
  {
    id: "francais", name: { fr: "Langue Française", ar: "اللغة الفرنسية", en: "French Language" }, icon: "📘", grad: ["#1976FF", "#FF6B6B"],
    questions: {
      c1: [
        { q: "Quel est le pluriel de « chat » ?", options: ["Chats", "Chates", "Chatux"], a: 0 },
        { q: "Comment dit-on « ماء » en français ?", options: ["De l'eau", "Du pain", "Du lait"], a: 0 },
      ],
      c2: [
        { q: "Quel est le féminin de « acteur » ?", options: ["Actrice", "Acteure", "Actriste"], a: 0 },
        { q: "Complète : Elle ... à l'école tous les jours.", options: ["Va", "Vais", "Vont"], a: 0 },
      ],
      college: [
        { q: "Quel est le synonyme de « joyeux » ?", options: ["Heureux", "Triste", "Fatigué"], a: 0 },
        { q: "Quel temps voit-on dans « Il a mangé » ?", options: ["Le passé composé", "Le futur simple", "Le présent"], a: 0 },
      ],
    },
  },
  {
    id: "nature", name: { fr: "Nature", ar: "الطبيعة", en: "Nature" }, icon: "🌳", grad: ["#2ECC71", "#FFD93D"],
    questions: {
      c1: [
        { q: "Que produisent les abeilles ?", options: ["Du miel", "Du lait", "Du sucre"], a: 0 },
        { q: "Quel animal est surnommé le roi de la savane ?", options: ["Le lion", "Le tigre", "L'éléphant"], a: 0 },
      ],
      c2: [
        { q: "Combien de pattes a une araignée ?", options: ["8", "6", "10"], a: 0 },
        { q: "Quel arbre est typique des oasis algériennes ?", options: ["Le palmier dattier", "Le sapin", "Le bouleau"], a: 0 },
      ],
      college: [
        { q: "Quel phénomène explique la formation de la pluie ?", options: ["Le cycle de l'eau", "La photosynthèse", "La gravité seule"], a: 0 },
        { q: "Quel animal du Sahara a de grandes oreilles pour évacuer la chaleur ?", options: ["Le fennec", "Le chameau", "Le scorpion"], a: 0 },
      ],
    },
  },
  {
    id: "espace", name: { fr: "Espace", ar: "الفضاء", en: "Space" }, icon: "🚀", grad: ["#0047AB", "#56CCF2"],
    questions: {
      c1: [
        { q: "Quelle est la planète la plus proche du Soleil ?", options: ["Mercure", "Vénus", "Mars"], a: 0 },
        { q: "Combien y a-t-il de planètes dans le système solaire ?", options: ["8", "9", "7"], a: 0 },
      ],
      c2: [
        { q: "Comment s'appelle notre galaxie ?", options: ["La Voie lactée", "Andromède", "Orion"], a: 0 },
        { q: "Quelle planète est surnommée « la planète rouge » ?", options: ["Mars", "Jupiter", "Vénus"], a: 0 },
      ],
      college: [
        { q: "Quelle est l'étoile la plus proche de la Terre ?", options: ["Le Soleil", "Proxima Centauri", "Sirius"], a: 0 },
        { q: "Combien de temps la lumière du Soleil met-elle à atteindre la Terre ?", options: ["Environ 8 minutes", "Environ 8 secondes", "Environ 8 heures"], a: 0 },
      ],
    },
  },
  {
    id: "culture", name: { fr: "Culture Générale", ar: "الثقافة العامة", en: "General Knowledge" }, icon: "🌐", grad: ["#00D4FF", "#FF8C42"],
    questions: {
      c1: [
        { q: "Quel pays a pour capitale Paris ?", options: ["La France", "L'Espagne", "L'Italie"], a: 0 },
        { q: "Quel pays a pour capitale Le Caire ?", options: ["L'Égypte", "La Tunisie", "Le Maroc"], a: 0 },
      ],
      c2: [
        { q: "Quelle est la capitale du Maroc ?", options: ["Rabat", "Casablanca", "Marrakech"], a: 0 },
        { q: "Quelle est la capitale de la Tunisie ?", options: ["Tunis", "Sfax", "Sousse"], a: 0 },
      ],
      college: [
        { q: "Quelle est la capitale de la Turquie ?", options: ["Ankara", "Istanbul", "Izmir"], a: 0 },
        { q: "Quelle organisation continentale l'Algérie a-t-elle rejointe dès 1963 ?", options: ["L'Union Africaine (ex-OUA)", "L'Union Européenne", "L'ASEAN"], a: 0 },
      ],
    },
  },
];

const STORIES = [
  { id: "fennec-puits", icon: "🦊", title: "Le Petit Fennec et le Puits du Désert",
    text: "Dans les dunes dorées du Sahara, un jeune fennec trouva un puits presque à sec. Plutôt que de garder l'eau pour lui seul, il appela les autres animaux de l'oasis à venir partager. « L'eau, comme le savoir, grandit quand on la partage », lui avait appris sa mère. Ce jour-là, la caravane d'un vieux chamelier passa par là, épuisée par la chaleur. Le fennec les guida vers le puits sans hésiter. Le chamelier, reconnaissant, lui offrit une datte et un sourire. Depuis, on raconte que les fennecs généreux ne manquent jamais d'amis dans le désert." },
  { id: "yasmine-aid", icon: "🌙", title: "Yasmine et le Jour de l'Aïd",
    text: "La veille de l'Aïd, Yasmine aidait sa grand-mère à préparer des gâteaux au miel et aux amandes. « Pourquoi en faire autant ? » demanda-t-elle. Sa grand-mère sourit : « Une part pour nous, une part pour la famille, et une part pour ceux qui ont moins que nous. » Le lendemain, Yasmine porta elle-même un plateau chez une voisine âgée qui vivait seule. En voyant le sourire de la vieille dame, Yasmine comprit que la vraie joie de l'Aïd n'était pas dans les gâteaux, mais dans les cœurs que l'on réchauffe." },
  { id: "olivier-kabylie", icon: "🫒", title: "La Légende de l'Olivier de Kabylie",
    text: "Sur une colline de Kabylie poussait un olivier planté par un grand-père pour son petit-fils, Mounir. « Il ne donnera pas de fruits avant des années », grommela Mounir, impatient. « La patience est aussi une récolte », répondit le grand-père. Chaque année, Mounir arrosait l'arbre sans faute. Le jour où l'olivier donna enfin ses premières olives, Mounir comprit que certaines des plus belles choses de la vie demandent du temps, du soin, et le respect de ceux qui nous ont montré le chemin." },
  { id: "amine-vendredi", icon: "🕌", title: "Amine et la Prière du Vendredi",
    text: "Chaque vendredi, Amine accompagnait son père à la mosquée du quartier. Il aimait s'asseoir près de lui, écouter le silence avant la prière, et saluer les voisins qu'il connaissait depuis toujours. Un jour, il demanda à son père pourquoi tant de gens se rassemblaient au même endroit. « Pour se souvenir, ensemble, que nous faisons tous partie d'une même communauté », dit son père. Amine repartit ce jour-là un peu plus grand, fier de faire partie de quelque chose de plus vaste que lui." },
  { id: "marche-casbah", icon: "🏺", title: "Le Marché de la Casbah",
    text: "Au marché de la Casbah, le jeune Karim aidait son oncle épicier. Un client lui tendit un billet et repartit vite sans attendre sa monnaie. Karim aurait pu la garder, mais il courut dans la ruelle pour la lui rendre. « La confiance vaut plus que quelques pièces », lui avait toujours dit son oncle. Le client, touché, revint chaque semaine acheter chez eux, et raconta à tout le quartier l'honnêteté du jeune Karim." },
];

const T = {
  fr: {
    splashWelcome: "Bienvenue dans l'univers de la connaissance, pensé pour les enfants algériens.",
    splashCta: "Commencer l'aventure",
    onboardingQ: "Bonjour ! Comment t'appelles-tu, jeune explorateur ?",
    onboardingPlaceholder: "Ton prénom",
    onboardingColor: "Choisis ta couleur préférée",
    continueBtn: "Continuer",
    mascotChoose: (n) => `Choisis ton compagnon, ${n} !`,
    niveauInstruction: (n) => `Un parent doit choisir le niveau scolaire de ${n} (modifiable ensuite depuis l'Espace Parent)`,
    niveauCta: "C'est parti !",
    worldGreeting: (n) => `Où souhaites-tu partir aujourd'hui, ${n} ?`,
    navHome: "Accueil", navCity: "Ma Ville", navPassport: "Passeport", navStories: "Histoires",
    quizBravo: "✨ Bravo ! Bonne réponse.",
    quizWrong: (c) => `Pas grave 😊 la bonne réponse était « ${c} ».`,
    quizNext: "Suivant", quizSeeReward: "Voir ma récompense",
    rewardTitle: "Coffre ouvert !",
    rewardScore: (s, tt, k) => `${s}/${tt} bonnes réponses dans le Royaume ${k}`,
    rewardNewBuilding: "Nouveau bâtiment",
    rewardCity: "Ma ville", rewardContinue: "Continuer",
    cityTitle: "🏙️ La Cité du Savoir",
    citySub: (n, tt) => `${n}/${tt} bâtiments construits`,
    passportTitle: "📘 Passeport du Savoir",
    passportSub: (n, tt) => `${n}/${tt} royaumes explorés`,
    passportNotVisited: "Non visité",
    storiesTitle: "📖 Histoires du Savoir",
    storiesSub: "Contes inspirés de la culture et des valeurs algériennes",
    storiesBack: "Retour", storiesRead: "Lire",
    parentBack: "Retour", parentSpace: "Espace Parent",
    parentTitle: (n) => `Progrès de ${n}`,
    parentXp: "XP total", parentKingdoms: "Royaumes", parentSuccess: "Réussite",
    parentLevelLabel: "Niveau scolaire (programme algérien)",
    parentLangLabel: "Langue de l'application",
    parentProgressLabel: "Progression par matière",
    parentReset: "Réinitialiser le profil de démonstration",
    loading: "Chargement de l'univers…",
  },
  ar: {
    splashWelcome: "مرحبًا بك في عالم المعرفة، مصمم خصيصًا للأطفال الجزائريين.",
    splashCta: "ابدأ المغامرة",
    onboardingQ: "مرحبًا! ما اسمك يا مستكشف صغير؟",
    onboardingPlaceholder: "اسمك",
    onboardingColor: "اختر لونك المفضل",
    continueBtn: "متابعة",
    mascotChoose: (n) => `اختر رفيقك يا ${n}!`,
    niveauInstruction: (n) => `على أحد الوالدين اختيار المستوى الدراسي لـ ${n} (يمكن تغييره لاحقًا من فضاء الوالدين)`,
    niveauCta: "هيا بنا!",
    worldGreeting: (n) => `إلى أين تريد الذهاب اليوم يا ${n}؟`,
    navHome: "الرئيسية", navCity: "مدينتي", navPassport: "جواز السفر", navStories: "قصص",
    quizBravo: "✨ أحسنت! إجابة صحيحة.",
    quizWrong: (c) => `لا بأس 😊 الإجابة الصحيحة كانت « ${c} ».`,
    quizNext: "التالي", quizSeeReward: "شاهد مكافأتي",
    rewardTitle: "تم فتح الصندوق!",
    rewardScore: (s, tt, k) => `${s}/${tt} إجابات صحيحة في مملكة ${k}`,
    rewardNewBuilding: "مبنى جديد",
    rewardCity: "مدينتي", rewardContinue: "متابعة",
    cityTitle: "🏙️ مدينة المعرفة",
    citySub: (n, tt) => `${n}/${tt} مبانٍ مُشيّدة`,
    passportTitle: "📘 جواز سفر المعرفة",
    passportSub: (n, tt) => `${n}/${tt} ممالك تم اكتشافها`,
    passportNotVisited: "لم تتم الزيارة",
    storiesTitle: "📖 قصص المعرفة",
    storiesSub: "حكايات مستوحاة من الثقافة والقيم الجزائرية",
    storiesBack: "رجوع", storiesRead: "اقرأ",
    parentBack: "رجوع", parentSpace: "فضاء الوالدين",
    parentTitle: (n) => `تقدّم ${n}`,
    parentXp: "مجموع النقاط", parentKingdoms: "الممالك", parentSuccess: "نسبة النجاح",
    parentLevelLabel: "المستوى الدراسي (البرنامج الجزائري)",
    parentLangLabel: "لغة التطبيق",
    parentProgressLabel: "التقدم حسب المادة",
    parentReset: "إعادة تعيين الملف التجريبي",
    loading: "جارٍ تحميل العالم…",
  },
  en: {
    splashWelcome: "Welcome to the world of knowledge, made for Algerian children.",
    splashCta: "Start the adventure",
    onboardingQ: "Hello! What's your name, young explorer?",
    onboardingPlaceholder: "Your first name",
    onboardingColor: "Pick your favorite color",
    continueBtn: "Continue",
    mascotChoose: (n) => `Choose your companion, ${n}!`,
    niveauInstruction: (n) => `A parent should choose ${n}'s school level (can be changed later from the Parent Space)`,
    niveauCta: "Let's go!",
    worldGreeting: (n) => `Where do you want to go today, ${n}?`,
    navHome: "Home", navCity: "My City", navPassport: "Passport", navStories: "Stories",
    quizBravo: "✨ Well done! Correct answer.",
    quizWrong: (c) => `No worries 😊 the correct answer was "${c}".`,
    quizNext: "Next", quizSeeReward: "See my reward",
    rewardTitle: "Chest opened!",
    rewardScore: (s, tt, k) => `${s}/${tt} correct answers in the ${k} Kingdom`,
    rewardNewBuilding: "New building",
    rewardCity: "My city", rewardContinue: "Continue",
    cityTitle: "🏙️ The City of Knowledge",
    citySub: (n, tt) => `${n}/${tt} buildings built`,
    passportTitle: "📘 Knowledge Passport",
    passportSub: (n, tt) => `${n}/${tt} kingdoms explored`,
    passportNotVisited: "Not visited",
    storiesTitle: "📖 Stories of Knowledge",
    storiesSub: "Tales inspired by Algerian culture and values",
    storiesBack: "Back", storiesRead: "Read",
    parentBack: "Back", parentSpace: "Parent Space",
    parentTitle: (n) => `${n}'s progress`,
    parentXp: "Total XP", parentKingdoms: "Kingdoms", parentSuccess: "Success rate",
    parentLevelLabel: "School level (Algerian curriculum)",
    parentLangLabel: "App language",
    parentProgressLabel: "Progress by subject",
    parentReset: "Reset demo profile",
    loading: "Loading the universe…",
  },
};

const STORAGE_KEY = "nour_profile_v3";

const defaultProfile = () => ({
  name: "", mascot: MASCOTS[0].id, color: AVATAR_COLORS[0], level: "c2", lang: "fr",
  xp: 0, crystals: 0, completed: {},
});

function Stars({ count = 26 }) {
  const stars = useMemo(() => Array.from({ length: count }).map(() => ({
    left: Math.random() * 100, top: Math.random() * 100, size: 2 + Math.random() * 3,
    delay: Math.random() * 4, dur: 3 + Math.random() * 3,
  })), [count]);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((s, i) => (
        <div key={i} style={{ position: "absolute", left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, borderRadius: "9999px", background: "white", opacity: 0.8, animation: `nourTwinkle ${s.dur}s ease-in-out ${s.delay}s infinite` }} />
      ))}
    </div>
  );
}

function SkyBg({ children }) {
  return (
    <div className="relative w-full h-full overflow-hidden" style={{ background: `linear-gradient(180deg, ${COLORS.deepBlue} 0%, ${COLORS.blue} 45%, ${COLORS.sky} 100%)` }}>
      <Stars />
      {children}
    </div>
  );
}

function BigButton({ children, onClick, style = {}, className = "", disabled }) {
  return (
    <button onClick={onClick} disabled={disabled} className={`px-8 py-4 rounded-3xl font-bold text-white text-lg transition-transform active:scale-95 disabled:opacity-40 ${className}`}
      style={{ background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.turquoise})`, boxShadow: "0 8px 24px rgba(0,71,171,0.35)", ...style }}>
      {children}
    </button>
  );
}

function GlassCard({ children, className = "", style = {} }) {
  return (
    <div className={`rounded-[28px] p-5 ${className}`} style={{ background: "rgba(255,255,255,0.14)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.25)", boxShadow: "0 10px 30px rgba(0,0,0,0.15)", ...style }}>
      {children}
    </div>
  );
}

function SpeakBtn({ text, lang }) {
  return (
    <button onClick={() => speak(text, lang)} className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0" title="Écouter">
      <Volume2 size={14} color="white" />
    </button>
  );
}

function LangSwitch({ lang, setLang, dark }) {
  return (
    <div className="flex gap-1.5">
      {LANGS.map((l) => (
        <button key={l.id} onClick={() => setLang(l.id)} className="px-3 py-1.5 rounded-xl text-xs font-bold transition-colors"
          style={{ background: lang === l.id ? (dark ? COLORS.blue : "rgba(255,255,255,0.9)") : (dark ? "#F1F5F9" : "rgba(255,255,255,0.15)"), color: lang === l.id ? (dark ? "white" : COLORS.deepBlue) : (dark ? "#475569" : "rgba(255,255,255,0.8)") }}>
          {l.label}
        </button>
      ))}
    </div>
  );
}

function TopBar({ profile, onParent, t }) {
  const level = Math.floor(profile.xp / 100) + 1;
  const xpInLevel = profile.xp % 100;
  const cycle = LEVELS.find((l) => l.id === profile.level);
  return (
    <div className="flex items-center gap-3 px-4 pt-4">
      <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ background: profile.color }}>
        {MASCOTS.find((m) => m.id === profile.mascot)?.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between text-white text-xs font-semibold mb-1">
          <span className="truncate">{profile.name} · {level} · {cycle?.label[profile.lang]}</span>
          <span>{xpInLevel}/100 XP</span>
        </div>
        <div className="h-2 rounded-full bg-white/25 overflow-hidden">
          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${xpInLevel}%`, background: COLORS.reward }} />
        </div>
      </div>
      <div className="flex items-center gap-1 text-white font-bold text-sm bg-white/15 px-2.5 py-1.5 rounded-xl">
        <Gem size={16} color={COLORS.turquoise} /> {profile.crystals}
      </div>
      <button onClick={onParent} title={t("parentSpace")} className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-white shrink-0">
        <Users size={16} />
      </button>
    </div>
  );
}

function BottomNav({ screen, go, t }) {
  const items = [
    { id: "world", label: t("navHome"), icon: Home },
    { id: "city", label: t("navCity"), icon: MapPin },
    { id: "passport", label: t("navPassport"), icon: BookOpen },
    { id: "stories", label: t("navStories"), icon: Sparkles },
  ];
  return (
    <div className="px-4 pb-4">
      <GlassCard className="!p-2 flex justify-around">
        {items.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => go(id)} className="flex flex-col items-center gap-1 px-2.5 py-1.5 rounded-2xl transition-colors" style={{ background: screen === id ? "rgba(255,255,255,0.25)" : "transparent" }}>
            <Icon size={17} color="white" />
            <span className="text-[10px] text-white font-semibold">{label}</span>
          </button>
        ))}
      </GlassCard>
    </div>
  );
}

export default function NourApp() {
  const [screen, setScreen] = useState("loading");
  const [profile, setProfile] = useState(defaultProfile());
  const [lang, setLang] = useState("fr");
  const [draftName, setDraftName] = useState("");
  const [draftColor, setDraftColor] = useState(AVATAR_COLORS[0]);
  const [draftMascot, setDraftMascot] = useState(MASCOTS[0].id);
  const [draftLevel, setDraftLevel] = useState("c2");
  const [activeKingdom, setActiveKingdom] = useState(null);
  const [qIndex, setQIndex] = useState(0);
  const [qScore, setQScore] = useState(0);
  const [picked, setPicked] = useState(null);
  const [rewardInfo, setRewardInfo] = useState(null);
  const [activeStory, setActiveStory] = useState(null);

  const t = (key, ...args) => {
    const v = T[lang][key];
    return typeof v === "function" ? v(...args) : v;
  };

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get(STORAGE_KEY, false);
        if (res && res.value) {
          const p = JSON.parse(res.value);
          setProfile(p);
          setLang(p.lang || "fr");
          setScreen(p.name ? "world" : "onboarding");
        } else {
          setScreen("splash");
        }
      } catch {
        setScreen("splash");
      }
    })();
  }, []);

  const persist = async (next) => {
    setProfile(next);
    try { await window.storage.set(STORAGE_KEY, JSON.stringify(next), false); } catch {}
  };

  const activeQuestions = (kingdom, level) => kingdom.questions[level] || kingdom.questions.c2;

  const startKingdom = (kingdom) => {
    setActiveKingdom(kingdom); setQIndex(0); setQScore(0); setPicked(null); setScreen("quiz");
  };

  const answer = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    const qs = activeQuestions(activeKingdom, profile.level);
    if (idx === qs[qIndex].a) setQScore((s) => s + 1);
  };

  const nextQuestion = () => {
    const qs = activeQuestions(activeKingdom, profile.level);
    const isLast = qIndex === qs.length - 1;
    if (!isLast) { setQIndex((i) => i + 1); setPicked(null); return; }
    const finalScore = qScore + (picked === qs[qIndex].a ? 1 : 0);
    const gainedXp = finalScore * 20;
    const gainedCrystals = finalScore * 3;
    const alreadyDone = Object.keys(profile.completed).length;
    const isNewKingdom = !(activeKingdom.id in profile.completed);
    const next = { ...profile, xp: profile.xp + gainedXp, crystals: profile.crystals + gainedCrystals, completed: { ...profile.completed, [activeKingdom.id]: finalScore } };
    persist(next);
    setRewardInfo({ xp: gainedXp, crystals: gainedCrystals, score: finalScore, total: qs.length, building: isNewKingdom ? BUILDINGS[alreadyDone % BUILDINGS.length] : null, kingdom: activeKingdom });
    setScreen("reward");
  };

  const finishOnboardingName = () => { if (!draftName.trim()) return; setScreen("mascot"); };
  const finishMascot = () => setScreen("niveau");
  const finishNiveau = () => {
    const next = { ...defaultProfile(), name: draftName.trim(), color: draftColor, mascot: draftMascot, level: draftLevel, lang };
    persist(next);
    setScreen("world");
  };
  const setParentLevel = (levelId) => persist({ ...profile, level: levelId });
  const setParentLang = (l) => { setLang(l); persist({ ...profile, lang: l }); };
  const resetAll = async () => {
    setProfile(defaultProfile()); setDraftName(""); setLang("fr");
    try { await window.storage.delete(STORAGE_KEY, false); } catch {}
    setScreen("splash");
  };

  const rtl = lang === "ar";
  const Wrap = ({ children }) => (
    <div dir={rtl ? "rtl" : "ltr"} className="w-full" style={{ height: 660, maxWidth: 420, margin: "0 auto", fontFamily: rtl ? "'Segoe UI', Tahoma, sans-serif" : "inherit" }}>
      {children}
    </div>
  );

  if (screen === "loading") {
    return <div className="w-full h-full flex items-center justify-center" style={{ background: COLORS.deepBlue }}><div className="text-white text-sm font-semibold animate-pulse">…</div></div>;
  }

  if (screen === "splash") {
    return (
      <Wrap>
        <SkyBg>
          <style>{`
            @keyframes nourTwinkle { 0%,100%{opacity:.2} 50%{opacity:1} }
            @keyframes nourFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
            @keyframes nourPop { 0%{transform:scale(.6);opacity:0} 60%{transform:scale(1.08)} 100%{transform:scale(1);opacity:1} }
          `}</style>
          <div className="absolute top-4 left-0 right-0 flex justify-center">
            <LangSwitch lang={lang} setLang={setLang} />
          </div>
          <div className="w-full h-full flex flex-col items-center justify-center gap-6 px-8 text-center">
            <div className="text-7xl" style={{ animation: "nourFloat 3.5s ease-in-out infinite" }}>✨</div>
            <div>
              <h1 className="text-5xl font-black text-white tracking-tight">NOUR</h1>
              <p className="text-white/80 mt-2 text-sm">نور — Lumière du savoir</p>
            </div>
            <div className="flex items-center gap-2 max-w-[280px]">
              <p className="text-white/90 text-base">{t("splashWelcome")}</p>
              <SpeakBtn text={t("splashWelcome")} lang={lang} />
            </div>
            <BigButton onClick={() => setScreen("onboarding")}>{t("splashCta")}</BigButton>
          </div>
        </SkyBg>
      </Wrap>
    );
  }

  if (screen === "onboarding") {
    return (
      <Wrap>
        <SkyBg>
          <div className="w-full h-full flex flex-col items-center justify-center gap-6 px-8">
            <div className="text-6xl" style={{ animation: "nourFloat 3.5s ease-in-out infinite" }}>🐺</div>
            <GlassCard className="w-full text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <p className="text-white font-semibold">{t("onboardingQ")}</p>
                <SpeakBtn text={t("onboardingQ")} lang={lang} />
              </div>
              <input value={draftName} onChange={(e) => setDraftName(e.target.value)} placeholder={t("onboardingPlaceholder")}
                className="w-full rounded-2xl px-4 py-3 text-center font-semibold outline-none" style={{ background: "rgba(255,255,255,0.9)" }} />
              <p className="text-white/80 text-xs mt-4 mb-2">{t("onboardingColor")}</p>
              <div className="flex justify-center gap-2">
                {AVATAR_COLORS.map((c) => (
                  <button key={c} onClick={() => setDraftColor(c)} className="w-8 h-8 rounded-full transition-transform"
                    style={{ background: c, transform: draftColor === c ? "scale(1.25)" : "scale(1)", border: draftColor === c ? "2px solid white" : "2px solid transparent" }} />
                ))}
              </div>
            </GlassCard>
            <BigButton onClick={finishOnboardingName} disabled={!draftName.trim()}>{t("continueBtn")}</BigButton>
          </div>
        </SkyBg>
      </Wrap>
    );
  }

  if (screen === "mascot") {
    return (
      <Wrap>
        <SkyBg>
          <div className="w-full h-full flex flex-col items-center justify-center gap-5 px-6">
            <p className="text-white font-semibold text-center">{t("mascotChoose", draftName)}</p>
            <div className="grid grid-cols-3 gap-3 w-full">
              {MASCOTS.map((m) => (
                <button key={m.id} onClick={() => setDraftMascot(m.id)} className="rounded-2xl p-3 flex flex-col items-center gap-1 transition-transform"
                  style={{ background: draftMascot === m.id ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.12)", border: draftMascot === m.id ? `2px solid ${COLORS.reward}` : "2px solid transparent", transform: draftMascot === m.id ? "scale(1.06)" : "scale(1)" }}>
                  <span className="text-3xl">{m.emoji}</span>
                  <span className="text-white text-xs font-bold">{m.name[lang]}</span>
                  <span className="text-white/70 text-[10px] text-center">{m.line[lang]}</span>
                </button>
              ))}
            </div>
            <BigButton onClick={finishMascot}>{t("continueBtn")}</BigButton>
          </div>
        </SkyBg>
      </Wrap>
    );
  }

  if (screen === "niveau") {
    return (
      <Wrap>
        <SkyBg>
          <div className="w-full h-full flex flex-col items-center justify-center gap-5 px-6">
            <span className="text-5xl">🎓</span>
            <p className="text-white font-semibold text-center px-4">{t("niveauInstruction", draftName)}</p>
            <div className="flex flex-col gap-3 w-full">
              {LEVELS.map((l) => (
                <button key={l.id} onClick={() => setDraftLevel(l.id)} className="rounded-2xl px-5 py-3.5 flex items-center justify-between transition-transform"
                  style={{ background: draftLevel === l.id ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.12)", border: draftLevel === l.id ? `2px solid ${COLORS.reward}` : "2px solid transparent" }}>
                  <span className="text-white font-bold">{l.label[lang]}</span>
                  <span className="text-white/70 text-sm">{l.sub[lang]}</span>
                </button>
              ))}
            </div>
            <BigButton onClick={finishNiveau}>{t("niveauCta")}</BigButton>
          </div>
        </SkyBg>
      </Wrap>
    );
  }

  if (screen === "world") {
    const mascot = MASCOTS.find((m) => m.id === profile.mascot);
    const greeting = t("worldGreeting", profile.name);
    return (
      <Wrap>
        <SkyBg>
          <div className="w-full h-full flex flex-col">
            <TopBar profile={profile} onParent={() => setScreen("parent")} t={t} />
            <div className="px-4 pt-4">
              <GlassCard className="flex items-center gap-3">
                <span className="text-3xl">{mascot?.emoji}</span>
                <p className="text-white text-sm font-semibold flex-1">{greeting}</p>
                <SpeakBtn text={greeting} lang={lang} />
              </GlassCard>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <div className="grid grid-cols-3 gap-2.5">
                {KINGDOMS.map((k) => {
                  const done = k.id in profile.completed;
                  return (
                    <button key={k.id} onClick={() => startKingdom(k)} className="rounded-2xl p-3 flex flex-col items-center gap-1 relative overflow-hidden active:scale-95 transition-transform"
                      style={{ background: `linear-gradient(135deg, ${k.grad[0]}, ${k.grad[1]})`, boxShadow: "0 8px 20px rgba(0,0,0,0.2)" }}>
                      {done && <div className="absolute top-1.5 right-1.5 bg-white/90 rounded-full p-0.5"><Check size={10} color={COLORS.success} strokeWidth={3} /></div>}
                      <span className="text-2xl">{k.icon}</span>
                      <span className="text-white text-[10px] font-bold text-center leading-tight">{k.name[lang]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <BottomNav screen="world" go={setScreen} t={t} />
          </div>
        </SkyBg>
      </Wrap>
    );
  }

  if (screen === "quiz" && activeKingdom) {
    const qs = activeQuestions(activeKingdom, profile.level);
    const question = qs[qIndex];
    const isCorrect = picked !== null && picked === question.a;
    const isRtlContent = activeKingdom.id === "arabe";
    return (
      <Wrap>
        <SkyBg>
          <div className="w-full h-full flex flex-col px-4 pt-4">
            <div className="flex items-center gap-2 mb-4">
              <button onClick={() => setScreen("world")} className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center"><ArrowLeft size={16} color="white" /></button>
              <span className="text-2xl">{activeKingdom.icon}</span>
              <span className="text-white font-bold">{activeKingdom.name[lang]}</span>
              <span className="text-white/60 text-xs ml-auto">{LEVELS.find((l) => l.id === profile.level)?.label[lang]}</span>
            </div>
            <div className="flex gap-1.5 mb-6">
              {qs.map((_, i) => <div key={i} className="h-1.5 flex-1 rounded-full" style={{ background: i <= qIndex ? COLORS.reward : "rgba(255,255,255,0.25)" }} />)}
            </div>
            <GlassCard className="flex-1 flex flex-col">
              <p className="text-white text-lg font-bold text-center mb-6 mt-2" dir={isRtlContent ? "rtl" : "ltr"}>{question.q}</p>
              <div className="flex flex-col gap-3">
                {question.options.map((opt, i) => {
                  let bg = "rgba(255,255,255,0.9)", txt = "#0B1020";
                  if (picked !== null) {
                    if (i === question.a) { bg = COLORS.success; txt = "white"; }
                    else if (i === picked) { bg = COLORS.soft; txt = "white"; }
                    else { bg = "rgba(255,255,255,0.4)"; }
                  }
                  return (
                    <button key={i} onClick={() => answer(i)} className="rounded-2xl px-4 py-3.5 font-semibold text-left transition-all" style={{ background: bg, color: txt }} dir={isRtlContent ? "rtl" : "ltr"}>
                      {opt}
                    </button>
                  );
                })}
              </div>
              {picked !== null && (
                <div className="mt-5 rounded-2xl p-3 text-center text-sm font-semibold" style={{ background: "rgba(255,255,255,0.85)", animation: "nourPop .3s ease-out" }}>
                  {isCorrect ? <span style={{ color: COLORS.success }}>{t("quizBravo")}</span> : <span style={{ color: COLORS.motivation }}>{t("quizWrong", question.options[question.a])}</span>}
                </div>
              )}
              <div className="mt-auto pt-4">
                <BigButton onClick={nextQuestion} disabled={picked === null} className="w-full">
                  {qIndex === qs.length - 1 ? t("quizSeeReward") : t("quizNext")}
                </BigButton>
              </div>
            </GlassCard>
          </div>
        </SkyBg>
      </Wrap>
    );
  }

  if (screen === "reward" && rewardInfo) {
    return (
      <Wrap>
        <SkyBg>
          <div className="w-full h-full flex flex-col items-center justify-center gap-5 px-8 text-center">
            <div className="text-7xl" style={{ animation: "nourPop .5s ease-out" }}>🎁</div>
            <h2 className="text-white text-2xl font-black">{t("rewardTitle")}</h2>
            <p className="text-white/80 text-sm">{t("rewardScore", rewardInfo.score, rewardInfo.total, rewardInfo.kingdom.name[lang])}</p>
            <GlassCard className="w-full flex justify-around">
              <div className="flex flex-col items-center gap-1"><Star size={22} color={COLORS.reward} fill={COLORS.reward} /><span className="text-white font-bold">+{rewardInfo.xp} XP</span></div>
              <div className="flex flex-col items-center gap-1"><Gem size={22} color={COLORS.turquoise} /><span className="text-white font-bold">+{rewardInfo.crystals}</span></div>
              {rewardInfo.building && <div className="flex flex-col items-center gap-1"><span className="text-2xl">{rewardInfo.building}</span><span className="text-white font-bold text-xs">{t("rewardNewBuilding")}</span></div>}
            </GlassCard>
            <div className="flex gap-3 w-full">
              <BigButton onClick={() => setScreen("city")} className="flex-1">{t("rewardCity")}</BigButton>
              <BigButton onClick={() => setScreen("world")} className="flex-1" style={{ background: "rgba(255,255,255,0.2)" }}>{t("rewardContinue")}</BigButton>
            </div>
          </div>
        </SkyBg>
      </Wrap>
    );
  }

  if (screen === "city") {
    const unlockedCount = Object.keys(profile.completed).length;
    return (
      <Wrap>
        <SkyBg>
          <div className="w-full h-full flex flex-col">
            <TopBar profile={profile} onParent={() => setScreen("parent")} t={t} />
            <div className="px-4 pt-4"><h2 className="text-white font-bold text-lg">{t("cityTitle")}</h2><p className="text-white/70 text-xs">{t("citySub", unlockedCount, BUILDINGS.length)}</p></div>
            <div className="flex-1 px-4 py-4">
              <GlassCard className="h-full">
                <div className="grid grid-cols-3 gap-3 h-full content-start">
                  {BUILDINGS.map((b, i) => {
                    const unlocked = i < unlockedCount;
                    return <div key={i} className="aspect-square rounded-2xl flex items-center justify-center text-3xl" style={{ background: unlocked ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.08)" }}>{unlocked ? b : <Lock size={16} color="rgba(255,255,255,0.4)" />}</div>;
                  })}
                </div>
              </GlassCard>
            </div>
            <BottomNav screen="city" go={setScreen} t={t} />
          </div>
        </SkyBg>
      </Wrap>
    );
  }

  if (screen === "passport") {
    return (
      <Wrap>
        <SkyBg>
          <div className="w-full h-full flex flex-col">
            <TopBar profile={profile} onParent={() => setScreen("parent")} t={t} />
            <div className="px-4 pt-4"><h2 className="text-white font-bold text-lg">{t("passportTitle")}</h2><p className="text-white/70 text-xs">{t("passportSub", Object.keys(profile.completed).length, KINGDOMS.length)}</p></div>
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <div className="grid grid-cols-3 gap-2.5">
                {KINGDOMS.map((k) => {
                  const score = profile.completed[k.id];
                  const done = score !== undefined;
                  const qs = activeQuestions(k, profile.level);
                  return (
                    <GlassCard key={k.id} className="!p-2.5 flex flex-col items-center gap-1">
                      <span className="text-xl" style={{ opacity: done ? 1 : 0.35 }}>{k.icon}</span>
                      <span className="text-white text-[10px] font-bold text-center leading-tight">{k.name[lang]}</span>
                      {done ? <span className="text-[10px] font-bold" style={{ color: COLORS.reward }}>{score}/{qs.length} ⭐</span> : <span className="text-[9px] text-white/50">{t("passportNotVisited")}</span>}
                    </GlassCard>
                  );
                })}
              </div>
            </div>
            <BottomNav screen="passport" go={setScreen} t={t} />
          </div>
        </SkyBg>
      </Wrap>
    );
  }

  if (screen === "stories") {
    if (activeStory) {
      const s = STORIES.find((x) => x.id === activeStory);
      return (
        <Wrap>
          <SkyBg>
            <div className="w-full h-full flex flex-col px-4 pt-4">
              <div className="flex items-center gap-2 mb-4">
                <button onClick={() => setActiveStory(null)} className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center"><ArrowLeft size={16} color="white" /></button>
                <span className="text-white font-bold">{t("storiesBack")}</span>
                <div className="ml-auto"><SpeakBtn text={s.text} lang={lang} /></div>
              </div>
              <div className="flex-1 overflow-y-auto">
                <GlassCard>
                  <div className="text-5xl text-center mb-3">{s.icon}</div>
                  <h3 className="text-white font-black text-lg text-center mb-4">{s.title}</h3>
                  <p className="text-white/90 text-sm leading-relaxed">{s.text}</p>
                </GlassCard>
              </div>
            </div>
          </SkyBg>
        </Wrap>
      );
    }
    return (
      <Wrap>
        <SkyBg>
          <div className="w-full h-full flex flex-col">
            <TopBar profile={profile} onParent={() => setScreen("parent")} t={t} />
            <div className="px-4 pt-4"><h2 className="text-white font-bold text-lg">{t("storiesTitle")}</h2><p className="text-white/70 text-xs">{t("storiesSub")}</p></div>
            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
              {STORIES.map((s) => (
                <button key={s.id} onClick={() => setActiveStory(s.id)} className="text-left">
                  <GlassCard className="!p-3.5 flex items-center gap-3">
                    <span className="text-3xl">{s.icon}</span>
                    <div className="flex-1"><p className="text-white font-bold text-sm">{s.title}</p></div>
                    <ChevronRight size={16} color="white" />
                  </GlassCard>
                </button>
              ))}
              <p className="text-white/50 text-[11px] text-center mt-2 px-4">
                {lang === "fr" ? "Échantillon pilote — la bibliothèque complète (centaines d'histoires) nécessite une équipe de contenu dédiée." :
                 lang === "ar" ? "عينة تجريبية — المكتبة الكاملة (مئات القصص) تتطلب فريق محتوى مخصص." :
                 "Pilot sample — the full library (hundreds of stories) requires a dedicated content team."}
              </p>
            </div>
            <BottomNav screen="stories" go={setScreen} t={t} />
          </div>
        </SkyBg>
      </Wrap>
    );
  }

  if (screen === "parent") {
    const kingdomsDone = Object.keys(profile.completed).length;
    const totalQ = KINGDOMS.reduce((s, k) => s + activeQuestions(k, profile.level).length, 0);
    const totalCorrect = Object.values(profile.completed).reduce((s, v) => s + v, 0);
    const successRate = totalQ ? Math.round((totalCorrect / totalQ) * 100) : 0;
    return (
      <Wrap>
        <div dir={rtl ? "rtl" : "ltr"} className="w-full h-full flex flex-col" style={{ background: COLORS.bg }}>
          <div className="px-5 pt-5 flex items-center justify-between">
            <button onClick={() => setScreen("world")} className="flex items-center gap-1 text-slate-500 text-sm font-semibold"><ArrowLeft size={16} /> {t("parentBack")}</button>
            <span className="text-slate-400 text-xs font-semibold">{t("parentSpace")}</span>
          </div>
          <div className="px-5 pt-4"><h2 className="text-2xl font-black" style={{ color: COLORS.deepBlue }}>{t("parentTitle", profile.name || "—")}</h2></div>
          <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white p-3 shadow-sm text-center"><p className="text-xl font-black" style={{ color: COLORS.blue }}>{profile.xp}</p><p className="text-[11px] text-slate-500">{t("parentXp")}</p></div>
              <div className="rounded-2xl bg-white p-3 shadow-sm text-center"><p className="text-xl font-black" style={{ color: COLORS.turquoise }}>{kingdomsDone}/{KINGDOMS.length}</p><p className="text-[11px] text-slate-500">{t("parentKingdoms")}</p></div>
              <div className="rounded-2xl bg-white p-3 shadow-sm text-center"><p className="text-xl font-black" style={{ color: COLORS.success }}>{successRate}%</p><p className="text-[11px] text-slate-500">{t("parentSuccess")}</p></div>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-sm font-bold text-slate-700 mb-3">{t("parentLangLabel")}</p>
              <LangSwitch lang={lang} setLang={setParentLang} dark />
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-sm font-bold text-slate-700 mb-3">{t("parentLevelLabel")}</p>
              <div className="flex gap-2">
                {LEVELS.map((l) => (
                  <button key={l.id} onClick={() => setParentLevel(l.id)} className="flex-1 rounded-xl py-2.5 text-xs font-bold transition-colors"
                    style={{ background: profile.level === l.id ? COLORS.blue : "#F1F5F9", color: profile.level === l.id ? "white" : "#475569" }}>
                    {l.label[lang]}<br /><span className="font-normal">{l.sub[lang]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-sm font-bold text-slate-700 mb-3">{t("parentProgressLabel")}</p>
              <div className="flex flex-col gap-2.5">
                {KINGDOMS.map((k) => {
                  const score = profile.completed[k.id];
                  const qs = activeQuestions(k, profile.level);
                  const pct = score !== undefined ? Math.round((score / qs.length) * 100) : 0;
                  return (
                    <div key={k.id}>
                      <div className="flex justify-between text-xs text-slate-600 mb-1"><span>{k.icon} {k.name[lang]}</span><span>{pct}%</span></div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${k.grad[0]}, ${k.grad[1]})` }} /></div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button onClick={resetAll} className="text-xs text-slate-400 underline self-center mt-2">{t("parentReset")}</button>
          </div>
        </div>
      </Wrap>
    );
  }

  return null;
}
