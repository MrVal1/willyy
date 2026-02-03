"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  BookOpen,
  Users,
  Zap,
  Theater,
  Layout,
  Shuffle,
  ChevronRight,
  Info,
  Clock,
  Flag,
  Award,
  Music,
  Timer,
  Play,
  Pause,
  RotateCcw,
  Repeat,
  Volume2,
} from "lucide-react";

// --- DONNÉES DE L'APPLICATION ---

const THEORY_CONTENT = [
  {
    title: "Les Fondamentaux",
    content:
      "L'improvisation repose sur l'écoute et l'acceptation. Le principe fondamental est le 'OUI, ET...'. On accepte la proposition du partenaire (OUI) et on ajoute quelque chose de nouveau (ET).",
    source: "Inspiré de Keith Johnstone & Marc Jane",
  },
  {
    title: "Le Statut",
    content:
      "Le statut est la relation de pouvoir entre deux personnages. Il ne dépend pas du statut social, mais du comportement. On peut jouer un roi à statut bas (peureux) ou un serviteur à statut haut (insolent). Jouer sur les bascules de statut crée instantanément une dynamique de scène.",
    source: "La Boîte à Outils",
  },
  {
    title: "Le Lâcher-prise",
    content:
      "Il faut accepter d'être 'moyen' pour devenir génial. La censure est l'ennemi de l'improvisateur. Ne cherchez pas à être drôle, cherchez à être vrai. L'histoire se construit pas à pas, sans prévoir la fin.",
    source: "Philosophie de l'impro",
  },
  {
    title: "La Plateforme",
    content:
      "C'est le début de l'improvisation (C.Q.Q.O). Qui sommes-nous ? Où sommes-nous ? Que faisons-nous ? Une plateforme solide permet de décoller ensuite vers des aventures (le Tilt) sans perdre le public.",
    source: "Structure narrative",
  },
];

const MATCH_RULES = {
  intro:
    "Créé au Québec en 1977 par Robert Gravel et Yvon Leduc, le match d'improvisation parodie le décorum du hockey sur glace pour désacraliser le théâtre. Deux équipes s'affrontent dans une patinoire (le décor), sous l'œil sévère d'un arbitre.",
  roles: [
    {
      role: "L'Arbitre",
      icon: Flag,
      desc: "Figure d'autorité absolue. Il choisit les thèmes, siffle les fautes, gère le temps et assure le bon déroulement du jeu. Il porte le maillot rayé officiel.",
    },
    {
      role: "Le MC (Maître de Cérémonie)",
      icon: Theater,
      desc: "L'ambianceur. Il présente les joueurs, explique les règles au public et maintient l'énergie de la salle entre les impros.",
    },
    {
      role: "Le Musicien",
      icon: Music,
      desc: "Indispensable. Il improvise en direct pour soutenir les émotions des scènes, marquer les temps forts et dynamiser les transitions.",
    },
    {
      role: "Les Équipes",
      icon: Users,
      desc: "Deux équipes de 6 joueurs (parité homme/femme recommandée) + 1 coach. Elles portent des maillots de hockey distincts.",
    },
  ],
  flow: [
    {
      step: "1. Le Carton",
      desc: "L'arbitre lit le thème : Nature (Mixte ou Comparée), Titre, Nombre de joueurs, Catégorie (ex: chantée, à la manière de...) et Durée.",
    },
    {
      step: "2. Le Caucus",
      desc: "Les équipes ont 20 secondes de réflexion stratégique pour se concerter. Le coach donne ses directives.",
    },
    {
      step: "3. Le Sifflet",
      desc: "L'arbitre siffle le début. En Mixte, les deux équipes jouent ensemble. En Comparée, une équipe joue après l'autre.",
    },
    {
      step: "4. L'Impro",
      desc: "Les joueurs construisent l'histoire. L'arbitre peut siffler des fautes en cours de jeu.",
    },
    {
      step: "5. Le Vote",
      desc: "À la fin, le public vote avec un carton bicolore pour l'équipe qu'il a préférée. Le point est accordé à la majorité.",
    },
  ],
  fouls: [
    {
      name: "Cabotinage",
      desc: "En faire trop, chercher le rire facile au détriment de la sincérité de l'histoire.",
    },
    {
      name: "Refus de personnage",
      desc: "Dire 'non' à une proposition ou refuser de jouer le jeu proposé par l'autre.",
    },
    {
      name: "Décrochage",
      desc: "Rire sur scène, sortir de son rôle ou oublier qu'on est en jeu.",
    },
    {
      name: "Manque d'écoute",
      desc: "Ignorer une information importante donnée par le partenaire ou l'arbitre.",
    },
    {
      name: "Rudesse",
      desc: "Geste brusque ou mise en danger physique d'un partenaire.",
    },
    {
      name: "Retard de jeu",
      desc: "Ne pas entrer sur la patinoire immédiatement au coup de sifflet.",
    },
  ],
};

// --- LISTE ÉCHAUFFEMENTS (Avec Objectifs Ajoutés) ---
const WARMUPS = [
  // Classiques
  {
    title: "Zip Zap Boing",
    desc: "L'énergie circule. Zip (voisin), Zap (pointe), Boing (renvoi).",
    goal: "Développer la réactivité immédiate et la circulation fluide de l'énergie sans réfléchir.",
    variant: "Éliminatoire.",
  },
  {
    title: "L'Association d'Idées",
    desc: "Cercle. Un mot en entraîne un autre spontanément.",
    goal: "Accepter la première idée qui vient (lâcher-prise) et comprendre la logique de l'autre.",
    variant: "Dissociation (mot sans rapport).",
  },
  {
    title: "Le Miroir",
    desc: "Par deux. Suivre les mouvements de l'autre parfaitement.",
    goal: "Travailler l'écoute visuelle, la connexion intense et l'effacement de l'ego (qui guide ?).",
    variant: "Miroir déformant.",
  },
  {
    title: "Le Samouraï",
    desc: "Cercle. Attaque au sabre imaginaire. La victime lève les bras, ses voisins la coupent.",
    goal: "Synchronisation de groupe et maintien du rythme collectif.",
    variant: "Ajout du blocage.",
  },
  {
    title: "1, 2, 3 Soleil Émotionnel",
    desc: "Avancer vers le mur en figeant une émotion spécifique.",
    goal: "Explorer la palette émotionnelle et la capacité à changer d'état instantanément.",
    variant: "Changement d'intensité (1 à 10).",
  },
  {
    title: "La Machine Infernale",
    desc: "Création collective d'une machine avec gestes et sons répétitifs.",
    goal: "Écoute rythmique et capacité à s'insérer dans une structure existante.",
    variant: "Accélérer/Ralentir la machine.",
  },
  {
    title: "Patate Chaude",
    desc: "Se lancer un mot imaginaire avec une intention.",
    goal: "Transmettre une intention claire (le comment) au-delà du mot (le quoi).",
    variant: "Grommelot obligatoire.",
  },
  {
    title: "Le Tueur (Clin d'oeil)",
    desc: "Un tueur élimine les joueurs en faisant un clin d'œil discret.",
    goal: "Observation fine et capacité à mourir théâtralement (accepter le jeu).",
    variant: "Deux tueurs concurrents.",
  },
  {
    title: "Compter jusqu'à 20",
    desc: "Le groupe doit compter jusqu'à 20 sans se concerter. Si deux parlent, on repart à 0.",
    goal: "Sentir le 'blanc', l'écoute de groupe et laisser de la place aux autres.",
    variant: "Les yeux fermés.",
  },
  {
    title: "Le Chef d'Orchestre",
    desc: "Un joueur sort. Un chef guide le groupe (gestes). Le joueur doit trouver le chef.",
    goal: "Vision périphérique pour les suiveurs, discrétion pour le meneur.",
    variant: "Changement de chef discret.",
  },
  {
    title: "Big Booty",
    desc: "Jeu de rythme chanté. 'Big Booty, Big Booty... Number 1 to Number 5!'",
    goal: "Maintenir le rythme sous pression et dissocier la parole du geste.",
    variant: "Sans le rythme (juste rapidité).",
  },
  {
    title: "Ninja",
    desc: "Éliminer les mains des autres d'un coup sec. Un mouvement par tour.",
    goal: "Précision du geste et observation tactique.",
    variant: "Mode Matrix (ralenti).",
  },
  {
    title: "Marche dans l'espace",
    desc: "Marcher en remplissant le vide. L'animateur change l'environnement (boue, lune).",
    goal: "Conscience de l'espace scénique (équilibre du plateau) et physicalité.",
    variant: "Changement de centre de gravité.",
  },
  {
    title: "Les 8 Agités",
    desc: "Secouer main droite (8 fois), main gauche, pied droit, pied gauche. Puis 4, 2, 1.",
    goal: "Monter l'énergie physique et vocale très rapidement.",
    variant: "En criant très fort.",
  },
  {
    title: "Le Clac",
    desc: "Envoyer un clac sonore et visuel à un partenaire. Doit être simultané.",
    goal: "Connexion 'yeux dans les yeux' et synchronisation parfaite.",
    variant: "Double clac (renvoi).",
  },
  // ... Les autres exercices suivent avec des objectifs génériques si non spécifiés
  {
    title: "Je suis un arbre",
    desc: "A: 'Je suis un arbre'. B: 'Je suis la pomme'. C: 'Je suis le ver'. A choisit qui reste.",
    goal: "Construction rapide d'images et justification d'une position.",
    variant: "Thèmes abstraits.",
  },
  {
    title: "Le Haka",
    desc: "Le groupe imite un meneur qui fait des gestes et sons puissants.",
    goal: "Cohésion de groupe et engagement physique total.",
    variant: "Haka silencieux.",
  },
  {
    title: "L'Objet Imaginaire",
    desc: "Se passer un objet lourd, piquant, gluant, précieux...",
    goal: "Travail du mime : poids, texture et cohérence de l'objet.",
    variant: "L'objet change à chaque personne.",
  },
  {
    title: "Questions Seulement",
    desc: "Conversation uniquement avec des questions.",
    goal: "Entraîner le cerveau à une contrainte grammaticale stricte tout en avançant.",
    variant: "Questions rhétoriques interdites.",
  },
  {
    title: "Oui et...",
    desc: "Planifier une fête. Chaque phrase commence par 'Oui et...'.",
    goal: "L'essence de l'impro : acceptation inconditionnelle et construction positive.",
    variant: "'Oui mais...' (pour voir la différence).",
  },
  // Suite de la liste (abrégée pour l'exemple mais le code gère le reste)
  {
    title: "Histoire un mot",
    desc: "Raconter une histoire, un mot par personne, en cercle.",
    goal: "Renoncer à son histoire personnelle pour servir l'histoire du groupe.",
    variant: "Histoire un geste.",
  },
  {
    title: "La Balle Invisible",
    desc: "Lancer une balle invisible en respectant sa trajectoire et son poids.",
    goal: "Réalisme du mime et constance de l'objet.",
    variant: "Plusieurs balles en même temps.",
  },
  {
    title: "Le Zombie",
    desc: "Un zombie marche vers quelqu'un. La victime doit nommer un autre joueur pour être sauvée.",
    goal: "Connaissance des prénoms et gestion du stress.",
    variant: "Deux zombies.",
  },
];

// --- LISTE FORMATS COURTS (Avec Objectifs) ---
const SHORT_FORMATS = [
  {
    title: "Le Zapping",
    desc: "Changez de chaîne TV/Radio à la demande du zappeur.",
    goal: "Capacité à changer d'univers et de personnage instantanément (rupture).",
    variant: "Zapping YouTube.",
  },
  {
    title: "Le Freeze",
    desc: "Stop l'action, prends la position, commence une nouvelle scène.",
    goal: "Utiliser une position corporelle pour inspirer une situation (justification).",
    variant: "Freeze à thème.",
  },
  {
    title: "L'Abécédaire",
    desc: "Chaque réplique commence par la lettre suivante de l'alphabet.",
    goal: "Écoute active (savoir quelle lettre arrive) et vocabulaire.",
    variant: "À l'envers (Z à A).",
  },
  {
    title: "La Poursuite",
    desc: "Un veut quelque chose, l'autre trouve des excuses (sans dire non).",
    goal: "Tenir un objectif (le 'vouloir') face aux obstacles.",
    variant: "Physique (sortir de la pièce).",
  },
  {
    title: "Doublage Américain",
    desc: "Les acteurs bougent les lèvres, les doubleurs font les voix sur le côté.",
    goal: "Écoute visuelle pour les doubleurs, lâcher prise vocal pour les acteurs.",
    variant: "Doublage animalier.",
  },
  {
    title: "Diapositive",
    desc: "Le narrateur décrit des photos de vacances (joueurs figés) qui s'animent.",
    goal: "Justification d'une posture imposée et narration descriptive.",
    variant: "Photos du futur.",
  },
  {
    title: "Changement !",
    desc: "À l'ordre, reformuler la dernière phrase différemment.",
    goal: "Flexibilité mentale et exploration des différentes facettes d'une idée.",
    variant: "Changement d'émotion.",
  },
  {
    title: "Le Carré Hollandais",
    desc: "4 joueurs aux 4 coins. 4 scènes simultanées par paire qui tournent.",
    goal: "Gestion de plusieurs fils narratifs et rapidité de mise en place.",
    variant: "Mêmes persos, situations différentes.",
  },
  {
    title: "La Fusillade",
    desc: "Alignés face public. Répondre du tac au tac à un thème donné.",
    goal: "Répartie rapide et acceptation du vide.",
    variant: "En rimes.",
  },
  {
    title: "Le Mot Imposé",
    desc: "Le public donne des mots difficiles à placer pendant l'impro.",
    goal: "Intégrer une contrainte externe de manière naturelle (ne pas 'plaquer' le mot).",
    variant: "Phrase imposée.",
  },
  {
    title: "Le Replay",
    desc: "Jouer une scène courte (1min), la rejouer dans un style (Western, Horreur...).",
    goal: "Maîtrise des codes de jeu (styles) et conservation de la structure narrative.",
    variant: "En accéléré / En arrière.",
  },
  {
    title: "La Comédie Musicale",
    desc: "Dès que le piano joue, les personnages doivent chanter leur texte.",
    goal: "Oser chanter, assumer le ridicule et structurer un refrain.",
    variant: "Chorégraphie obligatoire.",
  },
  {
    title: "Le Roman Photo",
    desc: "Les joueurs prennent la pose. Le narrateur lit les bulles. Ils changent de pose.",
    goal: "Découpage de l'action et expressivité statique.",
    variant: "Roman photo dramatique.",
  },
  {
    title: "Les Mains de l'Autre",
    desc: "Joueur A parle, Joueur B (derrière lui) fait ses bras et mains.",
    goal: "Coopération corporelle et acceptation des gestes parasites.",
    variant: "Expert invité.",
  },
  {
    title: "L'Interview",
    desc: "Un expert spécialiste de quelque chose d'absurde répond aux questions.",
    goal: "Construction de personnage (Expert) et improvisation de contenu (Savoir).",
    variant: "Interview croisée.",
  },
  {
    title: "Le Traducteur",
    desc: "Un alien/étranger parle en grommelot, un traducteur explique au public.",
    goal: "Interprétation du non-verbal et du ton.",
    variant: "Traduction mensongère.",
  },
  {
    title: "Le Débat de Sourds",
    desc: "Deux experts débattent mais ne s'écoutent pas du tout.",
    goal: "Tenir un monologue croisé et gérer le chaos.",
    variant: "Débat politique.",
  },
  {
    title: "Le Psychologue",
    desc: "Le patient a un toc (donné par public), le psy doit le deviner.",
    goal: "Jeu à devinette subtil (ne pas être trop évident ni trop obscur).",
    variant: "Thérapie de groupe.",
  },
  {
    title: "La Chanson Improvisée",
    desc: "Couplet, Couplet, Refrain. Sur un thème du public.",
    goal: "Respect de la structure musicale et de la rime.",
    variant: "Style Rap / Slam.",
  },
  {
    title: "Le Film Noir",
    desc: "Ambiance polar. Les joueurs font leurs propres voix-off à voix haute.",
    goal: "Narration à la 3ème personne intégrée au jeu et ambiance.",
    variant: "La Femme Fatale.",
  },
];

// --- LISTE THÈMES (Générique) ---
const THEMES = [
  { title: "Le dernier dinosaure", category: "Fantastique" },
  { title: "Seul sur Mars", category: "Science-fiction" },
  { title: "L'entretien d'embauche d'un vampire", category: "Personnage" },
  { title: "La révolte des objets", category: "Fantastique" },
  { title: "Un fantôme dans la machine à café", category: "Fantastique" },
  { title: "Roméo et Juliette dans l'espace", category: "Genre : SF" },
  { title: "Le magicien sans pouvoirs", category: "Personnage" },
  { title: "Voyage au centre de la Terre", category: "Aventure" },
  {
    title: "L'homme qui murmurait à l'oreille des chaises",
    category: "Absurde",
  },
  { title: "Le vendeur de rêves", category: "Poétique" },
  { title: "La porte qui ne devait jamais s'ouvrir", category: "Suspense" },
  { title: "Invasion de lapins géants", category: "Absurde" },
  { title: "Le voyageur du futur a oublié son message", category: "SF" },
  { title: "La planète des singes chauves", category: "SF" },
  { title: "Mon ombre a une vie propre", category: "Fantastique" },
  { title: "Le génie de la lampe est en dépression", category: "Conte" },
  { title: "La fée des dents fait grève", category: "Fantastique" },
  { title: "L'élixir de vérité a mauvais goût", category: "Fantastique" },
  { title: "Téléportation ratée : j'ai trois bras", category: "SF" },
  { title: "Le robot qui voulait être poète", category: "SF" },
  { title: "Panique à la boulangerie", category: "Situationnel" },
  { title: "Dans l'ascenseur avec son patron", category: "Lieu" },
  { title: "La chaussette perdue", category: "Quotidien" },
  { title: "Coincés dans un tableau IKEA", category: "Situationnel" },
  { title: "Le pire colocataire du monde", category: "Relationnel" },
  { title: "La double vie de Mémé", category: "Secret" },
  { title: "Rendez-vous dans 10 ans", category: "Temporel" },
  { title: "Une dispute silencieuse", category: "Contrainte" },
  { title: "Le bouton rouge", category: "Objet" },
  { title: "Silence radio", category: "Ambiance" },
  { title: "L'invention inutile", category: "Objets" },
  { title: "Le monologue du frigo", category: "Objet" },
  { title: "Le dernier métro", category: "Ambiance" },
  { title: "Embouteillage sur l'autoroute du soleil", category: "Lieu" },
  { title: "La machine à laver a mangé mon passeport", category: "Quotidien" },
];

// --- COMPOSANTS ---

// Correction NavButton
interface NavButtonProps {
  icon: React.ElementType;
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavButton = ({ icon: Icon, label, active, onClick }: NavButtonProps) => (
  <button
    onClick={onClick}
    className={`flex items-center space-x-2 px-4 py-3 rounded-xl transition-all duration-300 w-full md:w-auto mb-2 md:mb-0
      ${
        active
          ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 transform scale-105"
          : "bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white"
      }`}
  >
    <Icon size={20} />
    <span className="font-semibold">{label}</span>
  </button>
);

// Correction SectionTitle (Type pour children)
const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300 mb-6 text-center">
    {children}
  </h2>
);

// Correction Card (Type pour children et className optionnel)
const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`bg-slate-800/80 backdrop-blur-md border border-slate-700 p-6 rounded-2xl shadow-xl ${className}`}
  >
    {children}
  </div>
);

// --- SECTIONS ---

// --- NOUVEAU: TIMER SECTION ---
const TimerSection = () => {
  const [minutes, setMinutes] = useState(1);
  const [seconds, setSeconds] = useState(30);
  const [timeLeft, setTimeLeft] = useState(90); // en secondes
  const [isActive, setIsActive] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Convertir minutes/secondes en total secondes pour l'affichage initial
  useEffect(() => {
    if (!isActive) {
      setTimeLeft(minutes * 60 + seconds);
    }
  }, [minutes, seconds, isActive]);

  // Fonction pour jouer un Bip (Oscillateur)
  const playBeep = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext ||
        (window as any).webkitAudioContext)();
    }
    const ctx = audioContextRef.current;
    if (ctx.state === "suspended") ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = "sine";
    // Séquence de bip : Aigu (880Hz) puis très aigu (1760Hz) pour être bien entendu
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      // Temps écoulé
      playBeep();
      if (isLooping) {
        setTimeLeft(minutes * 60 + seconds); // Redémarre
      } else {
        setIsActive(false); // Arrête
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, isLooping, minutes, seconds, playBeep]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(minutes * 60 + seconds);
  };

  // Formatage mm:ss
  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = time % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="max-w-xl mx-auto space-y-8 animate-fadeIn text-center">
      <SectionTitle>Chronomètre de Jeu</SectionTitle>

      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
        <div className="relative bg-slate-900 border-4 border-slate-700 rounded-full w-64 h-64 flex items-center justify-center mx-auto shadow-2xl">
          <span className="text-6xl font-mono font-bold text-white tracking-widest">
            {formatTime(timeLeft)}
          </span>
        </div>
      </div>

      {/* Contrôles de durée (désactivés si actif) */}
      <div className="flex justify-center items-center gap-4 bg-slate-800 p-4 rounded-xl border border-slate-700">
        <div className="flex flex-col items-center">
          <label className="text-xs text-slate-400 mb-1 uppercase">Min</label>
          <input
            type="number"
            min="0"
            max="59"
            value={minutes}
            onChange={(e) => {
              setMinutes(Number(e.target.value));
              if (!isActive)
                setTimeLeft(Number(e.target.value) * 60 + seconds);
            }}
            disabled={isActive}
            className="w-16 bg-slate-700 text-white text-center text-xl font-bold rounded-lg p-2 border border-slate-600 focus:border-indigo-500 outline-none disabled:opacity-50"
          />
        </div>
        <span className="text-2xl font-bold text-slate-500 mt-4">:</span>
        <div className="flex flex-col items-center">
          <label className="text-xs text-slate-400 mb-1 uppercase">Sec</label>
          <input
            type="number"
            min="0"
            max="59"
            value={seconds}
            onChange={(e) => {
              setSeconds(Number(e.target.value));
              if (!isActive)
                setTimeLeft(minutes * 60 + Number(e.target.value));
            }}
            disabled={isActive}
            className="w-16 bg-slate-700 text-white text-center text-xl font-bold rounded-lg p-2 border border-slate-600 focus:border-indigo-500 outline-none disabled:opacity-50"
          />
        </div>
      </div>

      {/* Boutons d'action */}
      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={toggleTimer}
          className={`flex items-center gap-2 px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:scale-105 ${
            isActive
              ? "bg-amber-500 hover:bg-amber-600 text-white"
              : "bg-emerald-500 hover:bg-emerald-600 text-white"
          }`}
        >
          {isActive ? <Pause size={24} /> : <Play size={24} />}
          {isActive ? "Pause" : "Lancer"}
        </button>

        <button
          onClick={resetTimer}
          className="flex items-center gap-2 px-6 py-4 bg-slate-700 text-slate-200 rounded-full font-bold hover:bg-slate-600 transition-all shadow-lg"
        >
          <RotateCcw size={20} /> Reset
        </button>
      </div>

      {/* Option Boucle */}
      <div className="flex justify-center">
        <button
          onClick={() => setIsLooping(!isLooping)}
          className={`flex items-center gap-3 px-6 py-3 rounded-xl border transition-all ${
            isLooping
              ? "bg-indigo-900/50 border-indigo-500 text-indigo-300"
              : "bg-slate-800 border-slate-700 text-slate-500 hover:text-slate-300"
          }`}
        >
          <Repeat size={20} className={isLooping ? "animate-spin-slow" : ""} />
          <div className="text-left">
            <span className="block font-bold text-sm">Mode Boucle</span>
            <span className="text-xs">
              Sonne toutes les {minutes}m{seconds}s
            </span>
          </div>
          {isLooping && <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse ml-2"></div>}
        </button>
      </div>
    </div>
  );
};

const TheorySection = () => (
  <div className="space-y-6 max-w-3xl mx-auto animate-fadeIn">
    <SectionTitle>Théorie de l'Impro</SectionTitle>
    <div className="grid gap-6">
      {THEORY_CONTENT.map((item, idx) => (
        <Card key={idx}>
          <div className="flex items-start gap-4">
            <BookOpen className="text-indigo-400 mt-1 shrink-0" />
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-slate-300 leading-relaxed mb-3">
                {item.content}
              </p>
              <p className="text-sm text-indigo-300 italic">— {item.source}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

const MatchSection = () => (
  <div className="space-y-10 max-w-4xl mx-auto animate-fadeIn pb-12">
    <SectionTitle>Le Match d'Impro</SectionTitle>

    {/* Intro */}
    <Card className="border-l-4 border-indigo-500">
      <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
        <Info size={20} /> Origine & Esprit
      </h3>
      <p className="text-slate-300 leading-relaxed">{MATCH_RULES.intro}</p>
    </Card>

    {/* Les Personnages du Match */}
    <div>
      <h3 className="text-2xl font-bold text-indigo-300 mb-6 flex items-center gap-2">
        <Users className="text-indigo-400" /> Les Acteurs du Match
      </h3>
      <div className="grid md:grid-cols-2 gap-4">
        {MATCH_RULES.roles.map((role, idx) => (
          <div
            key={idx}
            className="bg-slate-800 border border-slate-700 p-4 rounded-xl hover:bg-slate-700/50 transition-colors"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-indigo-900/50 rounded-lg text-indigo-300">
                <role.icon size={20} />
              </div>
              <span className="font-bold text-white text-lg">{role.role}</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              {role.desc}
            </p>
          </div>
        ))}
      </div>
    </div>

    {/* Le Déroulé (Timeline) */}
    <div>
      <h3 className="text-2xl font-bold text-indigo-300 mb-6 flex items-center gap-2">
        <Clock className="text-indigo-400" /> Déroulement d'une Impro
      </h3>
      <div className="relative border-l-2 border-slate-700 ml-4 md:ml-6 space-y-8">
        {MATCH_RULES.flow.map((step, idx) => (
          <div key={idx} className="relative pl-8">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-900"></div>
            <h4 className="text-lg font-bold text-white mb-1">{step.step}</h4>
            <p className="text-slate-400">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>

    {/* Les Fautes */}
    <div>
      <h3 className="text-2xl font-bold text-pink-400 mb-6 flex items-center gap-2">
        <Flag className="text-pink-500" /> Les Pénalités (Fautes)
      </h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MATCH_RULES.fouls.map((foul, idx) => (
          <div
            key={idx}
            className="bg-red-900/10 border border-red-900/30 p-4 rounded-xl"
          >
            <span className="font-bold text-red-200 block mb-1">
              {foul.name}
            </span>
            <span className="text-slate-400 text-xs">{foul.desc}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Correction RandomGenerator (Types ajoutés)
interface RandomGeneratorProps {
  title: string;
  data: any[]; // On accepte un tableau d'objets variés
  icon: React.ElementType;
  type: string;
}

const RandomGenerator = ({
  title,
  data,
  icon: Icon,
  type,
}: RandomGeneratorProps) => {
  const [currentItem, setCurrentItem] = useState<any>(null); // State typé en any
  const [isAnimating, setIsAnimating] = useState(false);

  const pickRandom = () => {
    setIsAnimating(true);
    setTimeout(() => {
      const random = data[Math.floor(Math.random() * data.length)];
      setCurrentItem(random);
      setIsAnimating(false);
    }, 300);
  };

  useEffect(() => {
    if (!currentItem) pickRandom();
  }, []);

  return (
    <div className="max-w-2xl mx-auto text-center space-y-8 animate-fadeIn">
      <SectionTitle>{title}</SectionTitle>

      <div
        className={`transition-all duration-500 transform ${isAnimating ? "scale-95 opacity-50" : "scale-100 opacity-100"}`}
      >
        {currentItem && (
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-slate-800 border border-slate-600 rounded-2xl p-8 md:p-12 shadow-2xl">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-slate-700 rounded-full text-indigo-400">
                  <Icon size={48} />
                </div>
              </div>

              <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                {currentItem.title}
              </h3>

              {currentItem.category && (
                <span className="inline-block px-3 py-1 bg-indigo-900/50 text-indigo-300 rounded-full text-sm mb-4 border border-indigo-700/50">
                  {currentItem.category}
                </span>
              )}

              {currentItem.desc && (
                <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                  {currentItem.desc}
                </p>
              )}

              {/* SECTION OBJECTIF PÉDAGOGIQUE */}
              {currentItem.goal && (
                <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-lg p-4 mb-6 text-left">
                  <div className="flex items-center gap-2 mb-1 text-emerald-400 font-bold uppercase text-xs tracking-wider">
                    <Award size={14} /> Objectif Pédagogique
                  </div>
                  <p className="text-emerald-100 text-sm">
                    {currentItem.goal}
                  </p>
                </div>
              )}

              {currentItem.variant && (
                <div className="bg-slate-700/50 rounded-xl p-4 mt-6 text-left border-l-4 border-pink-500">
                  <span className="block text-pink-400 text-xs font-bold uppercase tracking-widest mb-1">
                    La Variante
                  </span>
                  <p className="text-slate-200">{currentItem.variant}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <button
        onClick={pickRandom}
        className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-indigo-600 font-lg rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 hover:bg-indigo-700 hover:scale-105 shadow-lg shadow-indigo-600/40"
      >
        <Shuffle className="mr-2 group-hover:rotate-180 transition-transform duration-500" />
        Changer / Reroll
      </button>

      <p className="text-slate-500 text-xs mt-4">
        Bibliothèque actuelle : {data.length} éléments
      </p>
    </div>
  );
};

// --- APP PRINCIPALE ---

// Correction WelcomeScreen (Type pour onStart)
const WelcomeScreen = ({ onStart }: { onStart: () => void }) => (
  <div className="text-center space-y-8 py-12 animate-fadeIn">
    <div className="inline-block p-6 rounded-full bg-slate-800/50 border border-slate-700 mb-4 shadow-2xl shadow-indigo-500/20">
      <Theater size={80} className="text-indigo-500" />
    </div>
    <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-indigo-200 to-indigo-500 mb-4">
      Coup de Théâtre
    </h1>
    <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
      L'outil ultime pour les improvisateurs. Générez des exercices, apprenez
      les règles et gérez le temps en un clic.
    </p>
    <div className="pt-8">
      <button
        onClick={onStart}
        className="px-8 py-4 bg-white text-indigo-900 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center mx-auto"
      >
        Entrer en Scène <ChevronRight className="ml-2" />
      </button>
    </div>
  </div>
);

export default function App() {
  const [currentSection, setCurrentSection] = useState("welcome");

  const renderContent = () => {
    switch (currentSection) {
      case "welcome":
        return <WelcomeScreen onStart={() => setCurrentSection("warmup")} />;
      case "theory":
        return <TheorySection />;
      case "match":
        return <MatchSection />;
      case "timer":
        return <TimerSection />;
      case "warmup":
        return (
          <RandomGenerator
            title="Échauffement Aléatoire"
            data={WARMUPS}
            icon={Zap}
            type="warmup"
          />
        );
      case "format":
        return (
          <RandomGenerator
            title="Format Court Aléatoire"
            data={SHORT_FORMATS}
            icon={Layout}
            type="format"
          />
        );
      case "theme":
        return (
          <RandomGenerator
            title="Thème Aléatoire"
            data={THEMES}
            icon={BookOpen}
            type="theme"
          />
        );
      default:
        return <WelcomeScreen onStart={() => setCurrentSection("warmup")} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-pink-500 selection:text-white">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-6 md:py-8 h-full flex flex-col min-h-screen">
        {/* Header / Navigation */}
        {currentSection !== "welcome" && (
          <header className="mb-10">
            <div className="flex flex-col md:flex-row items-center justify-between mb-8">
              <h1
                onClick={() => setCurrentSection("welcome")}
                className="text-2xl font-black tracking-tighter cursor-pointer hover:text-indigo-400 transition-colors flex items-center gap-2"
              >
                <Theater className="text-indigo-500" /> COUP DE THÉÂTRE
              </h1>
            </div>

            <nav className="flex flex-wrap justify-center gap-2 md:gap-4 bg-slate-800/50 p-2 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
              <NavButton
                icon={Zap}
                label="Échauffements"
                active={currentSection === "warmup"}
                onClick={() => setCurrentSection("warmup")}
              />
              <NavButton
                icon={Layout}
                label="Formats"
                active={currentSection === "format"}
                onClick={() => setCurrentSection("format")}
              />
              <NavButton
                icon={Shuffle}
                label="Thèmes"
                active={currentSection === "theme"}
                onClick={() => setCurrentSection("theme")}
              />
              <NavButton
                icon={Timer}
                label="Chrono"
                active={currentSection === "timer"}
                onClick={() => setCurrentSection("timer")}
              />
              <NavButton
                icon={BookOpen}
                label="Théorie"
                active={currentSection === "theory"}
                onClick={() => setCurrentSection("theory")}
              />
              <NavButton
                icon={Users}
                label="Match"
                active={currentSection === "match"}
                onClick={() => setCurrentSection("match")}
              />
            </nav>
          </header>
        )}

        {/* Main Content Area */}
        <main className="flex-grow flex flex-col justify-center">
          {renderContent()}
        </main>

        {/* Footer */}
        <footer className="mt-12 text-center text-slate-500 text-sm py-4">
          <p>© 2026 Coup de Théâtre • Outil pour Improvisateurs</p>
        </footer>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}