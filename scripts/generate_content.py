# -*- coding: utf-8 -*-
import json, os

OUT = "/home/claude/nour-repo/content"
os.makedirs(OUT, exist_ok=True)

def Q(q, options, a):
    return {"q": q, "options": options, "a": a}

KINGDOMS = {}

KINGDOMS["math"] = {
    "c1": [
        Q("Combien font 3 + 4 ?", ["6", "7", "8"], 1),
        Q("Quel nombre vient après 9 ?", ["10", "11", "8"], 0),
        Q("Combien font 5 + 5 ?", ["10", "9", "11"], 0),
        Q("Quel est le plus grand nombre : 12 ou 21 ?", ["21", "12", "Ils sont égaux"], 0),
        Q("Combien font 8 - 3 ?", ["5", "6", "4"], 0),
        Q("Combien de coins a un carré ?", ["4", "3", "5"], 0),
        Q("Quel nombre vient avant 15 ?", ["14", "16", "13"], 0),
        Q("Combien font 2 + 2 + 2 ?", ["6", "4", "8"], 0),
    ],
    "c2": [
        Q("Combien font 7 × 6 ?", ["42", "36", "48"], 0),
        Q("Quelle est la moitié de 84 ?", ["42", "44", "40"], 0),
        Q("Combien font 9 × 8 ?", ["72", "63", "81"], 0),
        Q("Quel est le double de 37 ?", ["74", "73", "75"], 0),
        Q("Combien font 144 ÷ 12 ?", ["12", "14", "11"], 0),
        Q("Quel est le tiers de 90 ?", ["30", "45", "20"], 0),
        Q("Combien de côtés a un hexagone ?", ["6", "5", "7"], 0),
        Q("Combien font 15 × 4 ?", ["60", "45", "50"], 0),
    ],
    "college": [
        Q("Quel est le résultat de 15% de 200 ?", ["30", "20", "15"], 0),
        Q("Si x + 5 = 12, que vaut x ?", ["7", "6", "17"], 0),
        Q("Quel est le périmètre d'un carré de côté 6 cm ?", ["24 cm", "36 cm", "12 cm"], 0),
        Q("Combien font (-3) + 7 ?", ["4", "-4", "10"], 0),
        Q("Quelle est la racine carrée de 81 ?", ["9", "8", "7"], 0),
        Q("Si 3x = 21, que vaut x ?", ["7", "6", "8"], 0),
        Q("Quel est le résultat de 2³ ?", ["8", "6", "9"], 0),
        Q("Quelle fraction est équivalente à 1/2 ?", ["2/4", "1/3", "3/5"], 0),
    ],
}

KINGDOMS["sciences"] = {
    "c1": [
        Q("Combien de pattes a un chat ?", ["4", "2", "6"], 0),
        Q("Quel astre nous donne la lumière du jour ?", ["Le Soleil", "La Lune", "Une étoile"], 0),
        Q("Combien de sens principaux a le corps humain ?", ["5", "3", "7"], 0),
        Q("Quel organe sert à respirer ?", ["Les poumons", "Le foie", "L'estomac"], 0),
        Q("De quoi les plantes ont-elles besoin pour pousser ?", ["Eau et lumière", "Seulement de l'ombre", "Seulement du sable"], 0),
        Q("Comment appelle-t-on le petit du chat ?", ["Le chaton", "Le poussin", "Le veau"], 0),
        Q("Quelle saison vient après l'hiver ?", ["Le printemps", "L'été", "L'automne"], 0),
        Q("Combien de repas équilibrés faut-il environ par jour ?", ["3", "1", "6"], 0),
    ],
    "c2": [
        Q("Quel organe pompe le sang dans le corps ?", ["Le cœur", "Le foie", "Le poumon"], 0),
        Q("Quel est l'état de l'eau à 0°C ?", ["Solide (glace)", "Liquide", "Gazeux"], 0),
        Q("Quel est le rôle des poumons ?", ["Respirer", "Digérer", "Voir"], 0),
        Q("Combien de dents environ un adulte a-t-il ?", ["32", "20", "40"], 0),
        Q("Quel organe filtre le sang dans le corps ?", ["Les reins", "Le cœur", "L'estomac"], 0),
        Q("Quel est l'état de l'eau à 100°C ?", ["Gazeux (vapeur)", "Solide", "Liquide"], 0),
        Q("Quel muscle fait battre le cœur ?", ["Le muscle cardiaque", "Le biceps", "Le mollet"], 0),
        Q("Qu'est-ce que la digestion ?", ["Transformer les aliments en énergie", "Faire circuler le sang", "Faire respirer"], 0),
    ],
    "college": [
        Q("Quel gaz les plantes absorbent-elles pour la photosynthèse ?", ["Le dioxyde de carbone", "L'oxygène", "L'azote"], 0),
        Q("Combien d'os compte le corps humain adulte, environ ?", ["206", "150", "300"], 0),
        Q("Quelle est l'unité de mesure de la force ?", ["Le Newton", "Le Watt", "Le Joule"], 0),
        Q("Quel est le rôle des globules rouges ?", ["Transporter l'oxygène", "Combattre les infections", "Digérer"], 0),
        Q("Comment appelle-t-on le processus par lequel l'eau devient vapeur ?", ["L'évaporation", "La condensation", "La solidification"], 0),
        Q("Quelle partie de la cellule contient l'ADN ?", ["Le noyau", "La membrane", "Le cytoplasme"], 0),
        Q("Quel est le gaz le plus abondant dans l'air que nous respirons ?", ["L'azote", "L'oxygène", "Le dioxyde de carbone"], 0),
        Q("Quelle énergie provient du Soleil et est captée par les panneaux solaires ?", ["L'énergie solaire", "L'énergie éolienne", "L'énergie hydraulique"], 0),
    ],
}

KINGDOMS["histoire"] = {
    "c1": [
        Q("Quelles sont les couleurs du drapeau algérien ?", ["Rouge, blanc et vert", "Bleu et blanc", "Noir et jaune"], 0),
        Q("Quel jour fête-t-on l'indépendance de l'Algérie ?", ["Le 5 juillet", "Le 1er novembre", "Le 19 mars"], 0),
        Q("Quel symbole apparaît au centre du drapeau algérien ?", ["Le croissant et l'étoile", "Une colombe", "Un soleil"], 0),
        Q("Comment appelle-t-on la capitale de l'Algérie ?", ["Alger", "Oran", "Annaba"], 0),
        Q("Quel jour célèbre le début de la Révolution algérienne ?", ["Le 1er novembre", "Le 5 juillet", "Le 8 mai"], 0),
        Q("Comment appelle-t-on les combattants de la guerre de libération ?", ["Les moudjahidine", "Les colons", "Les explorateurs"], 0),
        Q("Quelle ville est surnommée « la ville des Ziban » ?", ["Biskra", "Tlemcen", "Skikda"], 0),
        Q("Quel monument à Alger rend hommage aux martyrs de la révolution ?", ["Le Maqam Echahid", "La Tour Eiffel", "Le Colisée"], 0),
    ],
    "c2": [
        Q("Qui était l'Émir Abdelkader ?", ["Un résistant à la colonisation française", "Un roi numide", "Un explorateur"], 0),
        Q("En quelle année a commencé la Révolution algérienne ?", ["1954", "1962", "1830"], 0),
        Q("En quelle année l'Algérie a-t-elle été colonisée par la France ?", ["1830", "1930", "1962"], 0),
        Q("Quel événement est commémoré le 8 mai 1945 ?", ["Les massacres de Sétif, Guelma et Kherrata", "L'indépendance", "La bataille d'Alger"], 0),
        Q("Quel parti a mené la guerre de libération nationale ?", ["Le Front de Libération Nationale", "Le Parti Socialiste", "L'Union Africaine"], 0),
        Q("Quelle bataille de 1957 s'est déroulée dans la capitale ?", ["La Bataille d'Alger", "La Bataille de Verdun", "La Bataille des Pyramides"], 0),
        Q("Quel roi berbère est connu pour sa résistance aux Romains ?", ["Jugurtha", "Massinissa", "Hannibal"], 0),
        Q("Quel corsaire ottoman célèbre a gouverné Alger au 16e siècle ?", ["Khair ad-Din Barberousse", "Napoléon", "Jules César"], 0),
    ],
    "college": [
        Q("Quel roi numide a unifié le royaume de Numidie ?", ["Massinissa", "Jugurtha", "Syphax"], 0),
        Q("Que marque le 19 mars 1962 ?", ["Les accords d'Évian / le cessez-le-feu", "L'indépendance officielle", "Le début de la colonisation"], 0),
        Q("Quel traité a mis fin à la guerre d'Algérie ?", ["Les accords d'Évian", "Le traité de Versailles", "Le traité de Tlemcen"], 0),
        Q("Quelle organisation a mené les négociations d'indépendance côté algérien ?", ["Le GPRA (Gouvernement provisoire)", "Le Sénat français", "L'ONU seule"], 0),
        Q("Quel penseur algérien est célèbre pour son essai « Les Damnés de la Terre » ?", ["Frantz Fanon", "Albert Camus", "Victor Hugo"], 0),
        Q("Quelle wilaya est le lieu de naissance de l'Émir Abdelkader ?", ["Mascara", "Tlemcen", "Constantine"], 0),
        Q("Quel royaume antique berbère avait pour capitale Cirta (actuelle Constantine) ?", ["La Numidie", "L'Empire romain", "L'Empire ottoman"], 0),
        Q("Quelle est la devise inscrite sur les armoiries de l'Algérie ?", ["« Par le peuple et pour le peuple »", "« Liberté, égalité, fraternité »", "« In God we trust »"], 0),
    ],
}

KINGDOMS["geo"] = {
    "c1": [
        Q("Quelle est la capitale de l'Algérie ?", ["Alger", "Oran", "Constantine"], 0),
        Q("Comment s'appelle la deuxième plus grande ville d'Algérie, surnommée « El Bahia » ?", ["Oran", "Annaba", "Sétif"], 0),
        Q("Dans quel continent se trouve l'Algérie ?", ["L'Afrique", "L'Asie", "L'Europe"], 0),
        Q("Quelle langue nationale est parlée aux côtés de l'arabe en Algérie ?", ["Le tamazight", "Le français", "L'anglais"], 0),
        Q("Quelle mer touche le nord de l'Algérie ?", ["La mer Méditerranée", "L'océan Pacifique", "L'océan Indien"], 0),
        Q("Quel est le pays voisin à l'ouest de l'Algérie ?", ["Le Maroc", "La Libye", "L'Égypte"], 0),
        Q("Quel est le pays voisin à l'est de l'Algérie ?", ["La Tunisie", "Le Maroc", "L'Espagne"], 0),
        Q("Comment appelle-t-on les habitants de l'Algérie ?", ["Les Algériens", "Les Algérois", "Les Sahariens"], 0),
    ],
    "c2": [
        Q("Quel est le plus grand désert chaud du monde, dont une partie est en Algérie ?", ["Le Sahara", "Le Gobi", "Le Kalahari"], 0),
        Q("Quelle wilaya abrite les célèbres ruines romaines de Timgad ?", ["Batna", "Tlemcen", "Béjaïa"], 0),
        Q("Quelle mer borde le nord de l'Algérie ?", ["La Méditerranée", "La mer Rouge", "La mer Noire"], 0),
        Q("Quelle wilaya est célèbre pour sa Casbah classée à l'UNESCO ?", ["Alger", "Tiaret", "Djelfa"], 0),
        Q("Quelle ville algérienne est surnommée « la ville des ponts » ?", ["Constantine", "Oran", "Annaba"], 0),
        Q("Quelle wilaya produit le plus de dattes en Algérie ?", ["Biskra", "Tizi Ouzou", "Chlef"], 0),
        Q("Quel est le plus long fleuve d'Algérie ?", ["Le Chelif", "Le Nil", "Le Niger"], 0),
        Q("Quelle région montagneuse est peuplée majoritairement de Kabyles ?", ["La Kabylie", "Le Hoggar", "Les Aurès"], 0),
    ],
    "college": [
        Q("Quelle chaîne de montagnes traverse le nord de l'Algérie ?", ["L'Atlas", "L'Himalaya", "Les Alpes"], 0),
        Q("Quelle wilaya du grand Sud est connue pour le plateau de l'Assekrem ?", ["Tamanrasset", "Ouargla", "Adrar"], 0),
        Q("Quel est le pays le plus vaste d'Afrique par sa superficie ?", ["L'Algérie", "L'Égypte", "Le Nigeria"], 0),
        Q("Quel massif du sud algérien culmine avec le mont Tahat ?", ["Le Hoggar", "L'Atlas tellien", "Les Aurès"], 0),
        Q("Quelle est la wilaya la plus vaste d'Algérie ?", ["Tamanrasset", "Adrar", "Alger"], 0),
        Q("Quel désert algérien est connu pour ses dunes du Grand Erg Oriental ?", ["Le Sahara", "Le Sahel", "Le Kalahari"], 0),
        Q("Quelle mer sépare l'Algérie de l'Europe ?", ["La Méditerranée", "La mer Rouge", "La mer Noire"], 0),
        Q("Combien de wilayas compte l'Algérie aujourd'hui, environ ?", ["58", "48", "38"], 0),
    ],
}

KINGDOMS["islam"] = {
    "c1": [
        Q("Combien de prières fait-on chaque jour en Islam ?", ["5", "3", "7"], 0),
        Q("Quel est le mois du jeûne dans l'Islam ?", ["Ramadan", "Chaabane", "Chawwal"], 0),
        Q("Quel livre saint est le livre sacré des musulmans ?", ["Le Coran", "La Torah", "L'Évangile"], 0),
        Q("Quelle formule dit-on avant de manger ?", ["Bismillah", "Alhamdulillah", "Inch'Allah"], 0),
        Q("Quel jour de la semaine est particulièrement important pour la prière collective ?", ["Le vendredi", "Le dimanche", "Le samedi"], 0),
        Q("Que signifie le mot « Ramadan » pour les musulmans ?", ["Le mois du jeûne", "Un jour férié", "Une fête"], 0),
        Q("Quelle formule dit-on pour remercier Dieu ?", ["Alhamdulillah", "Bismillah", "Assalamou alaykoum"], 0),
        Q("Comment salue-t-on poliment en Islam ?", ["Assalamou alaykoum", "Bonjour seulement", "Au revoir"], 0),
    ],
    "c2": [
        Q("Quel est le premier pilier de l'Islam ?", ["La Chahada (attestation de foi)", "La prière", "Le jeûne"], 0),
        Q("Vers quelle ville se tourne-t-on pour la prière ?", ["La Mecque", "Médine", "Jérusalem"], 0),
        Q("Quel mois précède le Ramadan dans le calendrier musulman ?", ["Chaabane", "Chawwal", "Dhou al-Hijja"], 0),
        Q("Comment appelle-t-on l'aumône obligatoire en Islam ?", ["La Zakat", "Le Hajj", "Le Sawm"], 0),
        Q("Quel repas marque la fin du jeûne quotidien pendant le Ramadan ?", ["Le ftour (iftar)", "Le suhoor", "Le déjeuner"], 0),
        Q("Quelle fête suit immédiatement la fin du mois de Ramadan ?", ["L'Aïd el-Fitr", "L'Aïd el-Adha", "Achoura"], 0),
        Q("Quelle valeur est particulièrement encouragée envers les parents en Islam ?", ["Le respect et la bonté", "L'indifférence", "La compétition"], 0),
        Q("Quel geste est recommandé avant et après un repas ?", ["Se laver les mains et remercier Dieu", "Ne rien faire de particulier", "Manger vite"], 0),
    ],
    "college": [
        Q("Combien de piliers compte l'Islam ?", ["5", "4", "6"], 0),
        Q("Comment appelle-t-on le pèlerinage à la Mecque ?", ["Le Hajj", "L'Omra seulement", "Le Ramadan"], 0),
        Q("Quel est le nom du pèlerinage annuel obligatoire à la Mecque pour qui en a les moyens ?", ["Le Hajj", "L'Omra", "Le Sawm"], 0),
        Q("Quelle est la fête liée au sacrifice, après l'Aïd el-Fitr ?", ["L'Aïd el-Adha", "Achoura", "Al-Isra wal-Mi'raj"], 0),
        Q("Quel terme désigne l'aumône obligatoire calculée sur l'épargne ?", ["La Zakat", "La Sadaqa", "Le Waqf"], 0),
        Q("Quelle qualité est mise en avant dans le principe de la Zakat ?", ["La solidarité envers les plus démunis", "L'accumulation de richesse", "La compétition"], 0),
        Q("Quel est le nom du jeûne pratiqué pendant le mois de Ramadan ?", ["Le Sawm", "Le Hajj", "La Salat"], 0),
        Q("Quelle attitude envers les voisins est encouragée dans la tradition islamique ?", ["La bienveillance et le bon voisinage", "L'indifférence", "La méfiance"], 0),
    ],
}

KINGDOMS["arabe"] = {
    "c1": [
        Q("Combien de lettres compte l'alphabet arabe ?", ["28", "26", "30"], 0),
        Q("Comment dit-on « livre » en arabe ?", ["كتاب", "قلم", "باب"], 0),
        Q("Comment dit-on « soleil » en arabe ?", ["شمس", "قمر", "نجمة"], 0),
        Q("Comment dit-on « maison » en arabe ?", ["بيت", "شجرة", "باب"], 0),
        Q("Quel est le pluriel de « قلم » (stylo) ?", ["أقلام", "أقدام", "أبواب"], 0),
        Q("Comment dit-on « merci » en arabe ?", ["شكرا", "من فضلك", "آسف"], 0),
        Q("Comment dit-on « eau » en arabe ?", ["ماء", "نار", "هواء"], 0),
        Q("Quel mot signifie « école » en arabe ?", ["مدرسة", "مكتبة", "حديقة"], 0),
    ],
    "c2": [
        Q("Quel est le pluriel de « ولد » (garçon) ?", ["أولاد", "بنات", "رجال"], 0),
        Q("Complète : السماء ... (Le ciel est ...)", ["زرقاء", "أحمر", "أخضر"], 0),
        Q("Quel est le féminin de « طالب » (étudiant) ?", ["طالبة", "طالبات", "طلاب"], 0),
        Q("Quel est l'antonyme de « ليل » (nuit) ?", ["نهار", "صباح", "مساء"], 0),
        Q("Complète : الشمس ... في الصباح (Le soleil ... le matin)", ["تشرق", "تغرب", "تنام"], 0),
        Q("Quel est le pluriel de « كتاب » (livre) ?", ["كتب", "كتابات", "كاتبون"], 0),
        Q("Quelle phrase signifie « je vais à l'école » ?", ["أذهب إلى المدرسة", "أذهب إلى البيت", "أذهب إلى الحديقة"], 0),
        Q("Quel est le contraire de « كبير » (grand) au féminin ?", ["صغيرة", "كبيرة", "طويلة"], 0),
    ],
    "college": [
        Q("Quelle est la nature du mot « يكتب » (il écrit) ?", ["Un verbe au présent", "Un nom", "Un adjectif"], 0),
        Q("Quel est l'antonyme de « كبير » (grand) ?", ["صغير", "طويل", "جميل"], 0),
        Q("Quelle est la racine du mot « كاتب » (écrivain) ?", ["ك ت ب", "ق ر أ", "ع ل م"], 0),
        Q("Quel type de phrase est « هل أنت بخير؟ » ?", ["Une phrase interrogative", "Une phrase affirmative", "Une phrase négative"], 0),
        Q("Quel est le duel (pour deux) de « كتاب » ?", ["كتابان", "كتب", "كتابات"], 0),
        Q("Quelle est la fonction du mot « اليوم » dans « أذهب اليوم إلى المدرسة » ?", ["Un complément de temps", "Un sujet", "Un verbe"], 0),
        Q("Quel est le sens du mot « الصبر » ?", ["La patience", "La colère", "La rapidité"], 0),
        Q("Quel est le pluriel brisé de « رجل » (homme) ?", ["رجال", "رجول", "أرجل"], 0),
    ],
}

KINGDOMS["francais"] = {
    "c1": [
        Q("Quel est le pluriel de « chat » ?", ["Chats", "Chates", "Chatux"], 0),
        Q("Comment dit-on « ماء » en français ?", ["De l'eau", "Du pain", "Du lait"], 0),
        Q("Quel est le contraire de « grand » ?", ["Petit", "Gros", "Rapide"], 0),
        Q("Comment appelle-t-on la maman du chat ?", ["La chatte", "La chienne", "La vache"], 0),
        Q("Complète : Le soleil ... le matin. (se lever)", ["Se lève", "Se couche", "Se cache"], 0),
        Q("Quel est le pluriel de « animal » ?", ["Animaux", "Animals", "Animales"], 0),
        Q("Quel mot rime avec « maison » ?", ["Poisson", "Table", "Chaise"], 0),
        Q("Comment dit-on « كتاب » en français ?", ["Un livre", "Un stylo", "Une porte"], 0),
    ],
    "c2": [
        Q("Quel est le féminin de « acteur » ?", ["Actrice", "Acteure", "Actriste"], 0),
        Q("Complète : Elle ... à l'école tous les jours.", ["Va", "Vais", "Vont"], 0),
        Q("Quel est le synonyme de « rapide » ?", ["Vite", "Lent", "Fort"], 0),
        Q("Complète : Nous ... à la piscine hier. (aller, passé composé)", ["Sommes allés", "Allons", "Irons"], 0),
        Q("Quel est le pluriel de « journal » ?", ["Journaux", "Journals", "Journales"], 0),
        Q("Quel est l'antonyme de « content » ?", ["Triste", "Joyeux", "Heureux"], 0),
        Q("Quel mot est un adjectif dans « une belle maison » ?", ["Belle", "Maison", "Une"], 0),
        Q("Complète : Elles ... leurs devoirs chaque soir. (faire)", ["Font", "Fais", "Fait"], 0),
    ],
    "college": [
        Q("Quel est le synonyme de « joyeux » ?", ["Heureux", "Triste", "Fatigué"], 0),
        Q("Quel temps voit-on dans « Il a mangé » ?", ["Le passé composé", "Le futur simple", "Le présent"], 0),
        Q("Quel est le temps du verbe dans « Il mangera demain » ?", ["Le futur simple", "Le passé composé", "L'imparfait"], 0),
        Q("Quelle figure de style compare deux éléments avec « comme » ?", ["La comparaison", "La métaphore", "L'hyperbole"], 0),
        Q("Quel est le complément d'objet direct dans « Elle lit un livre » ?", ["Un livre", "Elle", "Lit"], 0),
        Q("Quel est le rôle d'un adverbe dans une phrase ?", ["Modifier un verbe, un adjectif ou un autre adverbe", "Remplacer un nom", "Relier deux phrases"], 0),
        Q("Quel est le contraire de « généreux » ?", ["Avare", "Gentil", "Poli"], 0),
        Q("Quel mode verbal exprime un ordre, comme dans « Viens ici » ?", ["L'impératif", "L'indicatif", "Le conditionnel"], 0),
    ],
}

KINGDOMS["nature"] = {
    "c1": [
        Q("Que produisent les abeilles ?", ["Du miel", "Du lait", "Du sucre"], 0),
        Q("Quel animal est surnommé le roi de la savane ?", ["Le lion", "Le tigre", "L'éléphant"], 0),
        Q("Quel animal vit dans l'eau et respire avec des branchies ?", ["Le poisson", "Le chat", "L'oiseau"], 0),
        Q("Quelle partie de la plante est sous la terre ?", ["La racine", "La feuille", "La fleur"], 0),
        Q("Quel animal du désert peut rester longtemps sans boire ?", ["Le chameau", "Le poisson", "Le pingouin"], 0),
        Q("Quel oiseau ne sait pas voler mais nage très bien ?", ["Le pingouin", "L'aigle", "Le moineau"], 0),
        Q("De quoi les plantes ont-elles besoin pour fabriquer leur nourriture ?", ["La lumière du soleil", "L'obscurité", "Le froid"], 0),
        Q("Quel est le petit du mouton ?", ["L'agneau", "Le poulain", "Le chevreau"], 0),
    ],
    "c2": [
        Q("Combien de pattes a une araignée ?", ["8", "6", "10"], 0),
        Q("Quel arbre est typique des oasis algériennes ?", ["Le palmier dattier", "Le sapin", "Le bouleau"], 0),
        Q("Quel est le plus grand mammifère terrestre ?", ["L'éléphant", "Le lion", "Le cheval"], 0),
        Q("Quel animal change de couleur pour se camoufler ?", ["Le caméléon", "Le lion", "Le mouton"], 0),
        Q("Comment appelle-t-on les animaux qui mangent uniquement des plantes ?", ["Herbivores", "Carnivores", "Omnivores"], 0),
        Q("Quel insecte se transforme en papillon ?", ["La chenille", "La fourmi", "L'abeille"], 0),
        Q("Quel phénomène permet aux graines de germer ?", ["L'eau et la chaleur", "Le froid seulement", "L'obscurité totale"], 0),
        Q("Quel animal du Sahara vit en troupeaux et résiste très bien à la chaleur ?", ["Le dromadaire", "Le manchot", "L'ours polaire"], 0),
    ],
    "college": [
        Q("Quel phénomène explique la formation de la pluie ?", ["Le cycle de l'eau", "La photosynthèse", "La gravité seule"], 0),
        Q("Quel animal du Sahara a de grandes oreilles pour évacuer la chaleur ?", ["Le fennec", "Le chameau", "Le scorpion"], 0),
        Q("Quel processus permet aux plantes de transformer la lumière en énergie ?", ["La photosynthèse", "La respiration", "La digestion"], 0),
        Q("Quel est le rôle des abeilles dans un écosystème ?", ["La pollinisation des plantes", "La destruction des fleurs", "Rien de particulier"], 0),
        Q("Quel type d'écosystème trouve-t-on principalement dans le Sahara algérien ?", ["Un écosystème désertique", "Une forêt tropicale", "Une toundra"], 0),
        Q("Que décrit la chaîne : herbe → lapin → renard ?", ["Une chaîne alimentaire", "Un cycle de l'eau", "Une chaîne de montagnes"], 0),
        Q("Quel est l'impact de la déforestation sur le climat ?", ["Elle augmente le réchauffement climatique", "Elle refroidit la planète", "Elle n'a aucun effet"], 0),
        Q("Quel animal est un symbole de l'Algérie et vit dans le Grand Sud ?", ["Le fennec", "Le panda", "Le kangourou"], 0),
    ],
}

KINGDOMS["espace"] = {
    "c1": [
        Q("Quelle est la planète la plus proche du Soleil ?", ["Mercure", "Vénus", "Mars"], 0),
        Q("Combien y a-t-il de planètes dans le système solaire ?", ["8", "9", "7"], 0),
        Q("Quelle est la plus grosse planète du système solaire ?", ["Jupiter", "Mercure", "Terre"], 0),
        Q("Comment appelle-t-on l'engin qui transporte les astronautes dans l'espace ?", ["Une fusée", "Un avion", "Un bateau"], 0),
        Q("Quel astre voit-on la nuit et qui change de forme ?", ["La Lune", "Le Soleil", "Une comète"], 0),
        Q("Sur quelle planète vivons-nous ?", ["La Terre", "Mars", "Vénus"], 0),
        Q("Quel est le nom du premier homme à avoir marché sur la Lune ?", ["Neil Armstrong", "Youri Gagarine", "Albert Einstein"], 0),
        Q("Combien de temps met la Terre à faire le tour du Soleil ?", ["Un an", "Un mois", "Un jour"], 0),
    ],
    "c2": [
        Q("Comment s'appelle notre galaxie ?", ["La Voie lactée", "Andromède", "Orion"], 0),
        Q("Quelle planète est surnommée « la planète rouge » ?", ["Mars", "Jupiter", "Vénus"], 0),
        Q("Quelle planète possède de magnifiques anneaux ?", ["Saturne", "Mercure", "Terre"], 0),
        Q("Combien de temps met la Lune à tourner autour de la Terre, environ ?", ["Un mois", "Un jour", "Une semaine"], 0),
        Q("Comment appelle-t-on un objet céleste avec une traînée lumineuse ?", ["Une comète", "Une planète", "Un satellite"], 0),
        Q("Quelle agence a envoyé le premier homme dans l'espace ?", ["L'agence spatiale soviétique", "La NASA", "L'ESA"], 0),
        Q("Quelle planète est la plus proche de la Terre ?", ["Vénus", "Mars", "Mercure"], 0),
        Q("Quel phénomène cause le jour et la nuit sur Terre ?", ["La rotation de la Terre sur elle-même", "La rotation de la Lune", "La position des étoiles"], 0),
    ],
    "college": [
        Q("Quelle est l'étoile la plus proche de la Terre ?", ["Le Soleil", "Proxima Centauri", "Sirius"], 0),
        Q("Combien de temps la lumière du Soleil met-elle à atteindre la Terre ?", ["Environ 8 minutes", "Environ 8 secondes", "Environ 8 heures"], 0),
        Q("Quel est le nom de la théorie qui explique l'origine de l'Univers ?", ["Le Big Bang", "La dérive des continents", "La photosynthèse"], 0),
        Q("Quelle planète est surnommée « la jumelle de la Terre » en raison de sa taille ?", ["Vénus", "Mars", "Jupiter"], 0),
        Q("Qu'est-ce qu'un trou noir ?", ["Une région de l'espace à l'attraction gravitationnelle extrême", "Une étoile filante", "Un satellite artificiel"], 0),
        Q("Quelle est l'étoile autour de laquelle tourne notre système solaire ?", ["Le Soleil", "Sirius", "Proxima Centauri"], 0),
        Q("Quel gaz compose principalement le Soleil ?", ["L'hydrogène", "L'oxygène", "Le carbone"], 0),
        Q("Quel satellite artificiel permet le GPS et les communications ?", ["Un satellite", "Une comète", "Un astéroïde"], 0),
    ],
}

KINGDOMS["culture"] = {
    "c1": [
        Q("Quel pays a pour capitale Paris ?", ["La France", "L'Espagne", "L'Italie"], 0),
        Q("Quel pays a pour capitale Le Caire ?", ["L'Égypte", "La Tunisie", "Le Maroc"], 0),
        Q("Quel pays a pour capitale Madrid ?", ["L'Espagne", "Le Portugal", "L'Italie"], 0),
        Q("Quel pays a pour capitale Londres ?", ["Le Royaume-Uni", "La France", "L'Allemagne"], 0),
        Q("Quel pays a pour capitale Rome ?", ["L'Italie", "La Grèce", "L'Espagne"], 0),
        Q("Quelle est la monnaie utilisée en Algérie ?", ["Le dinar algérien", "L'euro", "Le dollar"], 0),
        Q("Quel sport se joue avec un ballon rond et deux équipes de 11 joueurs ?", ["Le football", "Le tennis", "Le basketball"], 0),
        Q("Quel est le plus long fleuve du monde ?", ["Le Nil", "L'Amazone", "Le Mississippi"], 0),
    ],
    "c2": [
        Q("Quelle est la capitale du Maroc ?", ["Rabat", "Casablanca", "Marrakech"], 0),
        Q("Quelle est la capitale de la Tunisie ?", ["Tunis", "Sfax", "Sousse"], 0),
        Q("Quelle est la capitale de l'Arabie Saoudite ?", ["Riyad", "Djeddah", "La Mecque"], 0),
        Q("Quelle est la capitale de l'Égypte ?", ["Le Caire", "Alexandrie", "Louxor"], 0),
        Q("Quel est le plus grand pays du monde par sa superficie ?", ["La Russie", "Le Canada", "La Chine"], 0),
        Q("Quelle est la capitale de la Libye ?", ["Tripoli", "Benghazi", "Misrata"], 0),
        Q("Quelle organisation régionale regroupe les pays du Maghreb ?", ["L'Union du Maghreb Arabe", "L'Union Africaine", "La Ligue Arabe"], 0),
        Q("Quels sont deux des pays les plus peuplés du monde ?", ["L'Inde et la Chine", "Le Brésil et le Canada", "Les États-Unis et le Mexique"], 0),
    ],
    "college": [
        Q("Quelle est la capitale de la Turquie ?", ["Ankara", "Istanbul", "Izmir"], 0),
        Q("Quelle organisation continentale l'Algérie a-t-elle rejointe dès 1963 ?", ["L'Union Africaine (ex-OUA)", "L'Union Européenne", "L'ASEAN"], 0),
        Q("Quelle organisation internationale a son siège à New York ?", ["L'ONU", "L'Union Africaine", "La Ligue Arabe"], 0),
        Q("Quelle est la capitale du Japon ?", ["Tokyo", "Kyoto", "Osaka"], 0),
        Q("Quel continent est le plus grand du monde ?", ["L'Asie", "L'Afrique", "L'Europe"], 0),
        Q("Quelle organisation regroupe des pays producteurs de pétrole, dont l'Algérie ?", ["L'OPEP", "L'OTAN", "L'Union Européenne"], 0),
        Q("Quelle est la capitale de l'Allemagne ?", ["Berlin", "Munich", "Hambourg"], 0),
        Q("Quel océan est le plus grand du monde ?", ["L'océan Pacifique", "L'océan Atlantique", "L'océan Indien"], 0),
    ],
}

count = 0
for kid, levels in KINGDOMS.items():
    for lvl, qs in levels.items():
        for i, q in enumerate(qs):
            q["id"] = f"{kid}-{lvl}-{i+1}"
            count += 1
    with open(os.path.join(OUT, f"{kid}.json"), "w", encoding="utf-8") as f:
        json.dump(levels, f, ensure_ascii=False, indent=2)

print(f"Wrote {len(KINGDOMS)} kingdom files, {count} questions total.")
