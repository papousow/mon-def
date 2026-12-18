// ==================== CONDITIONS D'UTILISATION ====================
// Changer TERMS_VERSION quand le texte des conditions (index.html, #terms-modal) change : tous les comptes devront les accepter à nouveau.
const TERMS_VERSION = "2026-12-17";
// Coordonnées affichées à l'article 13 des conditions. Renseigner l'une ou l'autre (laisser vide pour ne rien afficher).
const CONTACT = { whatsapp: "+223 78 33 96 89", whatsappDigits: "22378339689", payNumber: "+223 78 33 96 89", email: "businessshopfy78@gmail.com" };

// ==================== SUGGESTIONS « VILLE » ET « LYCÉE » (inscription) ====================
// Ce ne sont que des suggestions : l'élève peut toujours écrire autre chose. Rien n'est inventé :
//  - villes : régions du Mali et chefs-lieux de cercle (Wikipédia « Cercles of Mali » / « Regions of Mali »), plus Sévaré, Markala, Fana, Kalabancoro et Ouélessébougou (cartes du Mali) ;
//  - lycées : annuaire maliatlas.com (rubrique « Lycées et collèges »), Wikipédia, expat.com et OpenStreetMap, uniquement ceux dont la ville est indiquée.
// Liste NON exhaustive : à compléter ici quand l'administration confirme un nom (v = ville du lycée).
const MALI_VILLES = [
  "Bamako", "Abéïbara", "Ansongo", "Bafoulabé", "Banamba", "Bandiagara", "Bankass", "Barouéli", "Bla", "Bougouni", "Bourem",
  "Diéma", "Diré", "Djenné", "Dioïla", "Douentza", "Fana", "Gao", "Goundam", "Gourma-Rharous", "Kadiolo", "Kalabancoro",
  "Kangaba", "Kati", "Kayes", "Kéniéba", "Kidal", "Kita", "Kolokani", "Kolondiéba", "Koro", "Koulikoro", "Koutiala",
  "Macina", "Markala", "Ménaka", "Mopti", "Nara", "Niafunké", "Niono", "Nioro du Sahel", "Ouélessébougou", "San",
  "Ségou", "Sévaré", "Sikasso", "Taoudénit", "Tessalit", "Tin-Essako", "Tombouctou", "Tominian", "Ténenkou",
  "Yanfolila", "Yélimané", "Yorosso", "Youwarou"
];
// Liste des écoles : vide pour l'instant, l'élève écrit le nom de son école (à compléter ici, v = ville).
const MALI_LYCEES = [];

// ==================== DONNÉES PÉDAGOGIQUES & BASE INITIALE MON DEF ====================

// Date du DEF (AAAA-MM-JJ) : quand elle est publiée, la renseigner ici pour activer le compte à rebours de « Mon parcours ». Vide = pas de compte à rebours.
const BAC_DATE = "";
// Pas de promotion en cours sur MON DEF (semaine d'essai de 7 jours à l'inscription). Date passée = promotion éteinte.
const PROMO_FIN = "2000-01-01T00:00:00Z";
// Bandeau d'annonces défilantes (haut de la page de connexion et de l'espace élève). Une annonce disparaît toute seule à sa date « fin » (AAAA-MM-JJTHH:MM:SSZ ; vide = sans fin).
// Pour changer ou ajouter une annonce, modifier cette liste ; pour tout retirer, mettre [].
const ANNONCES = [];

const INITIAL_ANNALES = []; // les sujets sont dans catalogue.js (PDF hébergés)

const INITIAL_EXERCISES = []; // les sujets sont dans catalogue.js (PDF hébergés)

// Comptes et paiements : MON DEF démarre vide. Les inscrits réels sont ajoutés par l"inscription (sur l"appareil de l"élève).
const INITIAL_STUDENTS = [];

const INITIAL_TRANSACTIONS = [];

// Anciens faux comptes et faux paiements de démonstration (versions précédentes) : ils sont retirés au chargement.
const DEMO_STUDENT_IDS = ["stu-1", "stu-2", "stu-3", "stu-4", "stu-5", "stu-6", "stu-7", "stu-8", "stu-9", "stu-10"];
const DEMO_TX_REFS = ["TX-MB-9041", "TX-MB-9042", "TX-MB-9043", "TX-MB-9044", "TX-MB-9045", "TX-MB-9046", "TX-MB-9047"];

// Coefficient et durée de l'épreuve par option et par matière (utilisés par le chronomètre).
// Mathématiques : relevés dans l'en-tête des épreuves récentes du DEF malien (durée en minutes).
// Pour une autre matière, l'administrateur peut saisir le coefficient en ajoutant le sujet.
// DEF : coefficients non renseignés ; l'administrateur saisit le coefficient et la durée en ajoutant le sujet.
const EXAM_SPECS = {};

// ==================== ACCÈS ADMINISTRATION ====================
// Ni l'identifiant ni le mot de passe de l'administrateur ne sont écrits ici : seules leurs empreintes
// (PBKDF2-SHA256, avec sel) le sont. Pour changer d'identifiant ou de mot de passe, demande de nouvelles empreintes.
const ADMIN_AUTH = { idSalt: "", idIter: 1, idHash: "", pwSalt: "", pwIter: 1, pwHash: "" }; // mode serveur : l'admin est un compte Supabase

// Options du DEF (le code « COMMUN » sert aux sujets valables pour les deux options)
const SERIES_LIST = [
  { code: "CLASSIQUE", name: "DEF Classique (sans arabe)" },
  { code: "FRANCO-ARABE", name: "DEF Franco-Arabe (avec l'arabe)" },
];
// Nom affiché d'une option (les codes restent ceux de la base).
function serieName(code) {
  if (code === "COMMUN") return "Les deux options";
  const x = SERIES_LIST.find(o => o.code === code);
  return x ? x.name : (code || "");
}
