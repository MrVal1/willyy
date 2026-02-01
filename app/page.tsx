"use client";
import React, { useState, useEffect } from "react";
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

// --- LISTE MASSIVE D'ÉCHAUFFEMENTS (150) ---
const WARMUPS = [
  // Classiques
  {
    title: "Zip Zap Boing",
    desc: "L'énergie circule. Zip (voisin), Zap (pointe), Boing (renvoi).",
    variant: "Éliminatoire.",
  },
  {
    title: "L'Association d'Idées",
    desc: "Cercle. Un mot en entraîne un autre spontanément.",
    variant: "Dissociation (mot sans rapport).",
  },
  {
    title: "Le Miroir",
    desc: "Par deux. Suivre les mouvements de l'autre parfaitement.",
    variant: "Miroir déformant.",
  },
  {
    title: "Le Samouraï",
    desc: "Cercle. Attaque au sabre imaginaire. La victime lève les bras, ses voisins la coupent.",
    variant: "Ajout du blocage.",
  },
  {
    title: "1, 2, 3 Soleil Émotionnel",
    desc: "Avancer vers le mur en figeant une émotion spécifique.",
    variant: "Changement d'intensité (1 à 10).",
  },
  {
    title: "La Machine Infernale",
    desc: "Création collective d'une machine avec gestes et sons répétitifs.",
    variant: "Accélérer/Ralentir la machine.",
  },
  {
    title: "Patate Chaude",
    desc: "Se lancer un mot imaginaire avec une intention.",
    variant: "Grommelot obligatoire.",
  },
  {
    title: "Le Tueur (Clin d'oeil)",
    desc: "Un tueur élimine les joueurs en faisant un clin d'œil discret.",
    variant: "Deux tueurs concurrents.",
  },
  {
    title: "Compter jusqu'à 20",
    desc: "Le groupe doit compter jusqu'à 20 sans se concerter. Si deux parlent, on repart à 0.",
    variant: "Les yeux fermés.",
  },
  {
    title: "Le Chef d'Orchestre",
    desc: "Un joueur sort. Un chef guide le groupe (gestes). Le joueur doit trouver le chef.",
    variant: "Changement de chef discret.",
  },

  // Énergie & Corps
  {
    title: "Big Booty",
    desc: "Jeu de rythme chanté. 'Big Booty, Big Booty... Number 1 to Number 5!'",
    variant: "Sans le rythme (juste rapidité).",
  },
  {
    title: "Ninja",
    desc: "Éliminer les mains des autres d'un coup sec. Un mouvement par tour.",
    variant: "Mode Matrix (ralenti).",
  },
  {
    title: "Marche dans l'espace",
    desc: "Marcher en remplissant le vide. L'animateur change l'environnement (boue, lune).",
    variant: "Changement de centre de gravité.",
  },
  {
    title: "Les 8 Agités",
    desc: "Secouer main droite (8 fois), main gauche, pied droit, pied gauche. Puis 4, 2, 1.",
    variant: "En criant très fort.",
  },
  {
    title: "Le Clac",
    desc: "Envoyer un clac sonore et visuel à un partenaire. Doit être simultané.",
    variant: "Double clac (renvoi).",
  },
  {
    title: "Je suis un arbre",
    desc: "A: 'Je suis un arbre'. B: 'Je suis la pomme'. C: 'Je suis le ver'. A choisit qui reste.",
    variant: "Thèmes abstraits.",
  },
  {
    title: "Le Haka",
    desc: "Le groupe imite un meneur qui fait des gestes et sons puissants.",
    variant: "Haka silencieux.",
  },
  {
    title: "L'Objet Imaginaire",
    desc: "Se passer un objet lourd, piquant, gluant, précieux...",
    variant: "L'objet change à chaque personne.",
  },
  {
    title: "Questions Seulement",
    desc: "Conversation uniquement avec des questions.",
    variant: "Questions rhétoriques interdites.",
  },
  {
    title: "Oui et...",
    desc: "Planifier une fête. Chaque phrase commence par 'Oui et...'.",
    variant: "'Oui mais...' (pour voir la différence).",
  },

  // Narratifs
  {
    title: "Histoire un mot",
    desc: "Raconter une histoire, un mot par personne, en cercle.",
    variant: "Histoire un geste.",
  },
  {
    title: "La Balle Invisible",
    desc: "Lancer une balle invisible en respectant sa trajectoire et son poids.",
    variant: "Plusieurs balles en même temps.",
  },
  {
    title: "Le Zombie",
    desc: "Un zombie marche vers quelqu'un. La victime doit nommer un autre joueur pour être sauvée.",
    variant: "Deux zombies.",
  },
  {
    title: "Les Prénoms Balles",
    desc: "Dire son prénom en lançant. Puis dire le prénom du receveur.",
    variant: "Inverser les prénoms.",
  },
  {
    title: "Le Regard qui tue",
    desc: "Cercle. On baisse la tête. 1,2,3 on lève. Si croisement de regard -> mort (cri).",
    variant: "Mort théâtrale exagérée.",
  },
  {
    title: "Le Musée (Statues)",
    desc: "Un joueur place les autres comme des statues d'argile.",
    variant: "Les statues changent quand le gardien ne regarde pas.",
  },
  {
    title: "Le Guide Aveugle",
    desc: "Par deux. L'un ferme les yeux, l'autre le guide par le bout du doigt.",
    variant: "Guidage par le son uniquement.",
  },
  {
    title: "Le Marionnettiste",
    desc: "Un joueur est la marionnette, l'autre tire les fils imaginaires.",
    variant: "Marionnette à fils géants.",
  },
  {
    title: "Conversation Grommelot",
    desc: "Discuter intensément mais sans utiliser de mots réels.",
    variant: "Avec des accents régionaux.",
  },
  {
    title: "Slow Motion Fight",
    desc: "Combat de scène au ralenti. Sécurité avant tout.",
    variant: "Ajout de bruitages buccaux.",
  },

  // Espace & Groupe
  {
    title: "Le Switch",
    desc: "4 coins. Les joueurs doivent changer de place sans que le milieu ne prenne une place.",
    variant: "En marchant comme des animaux.",
  },
  {
    title: "Le Cercle de Massage",
    desc: "En file indienne circulaire. On simule la pluie, la grêle sur le dos du voisin.",
    variant: "Lavage de voiture.",
  },
  {
    title: "Passe le Cri",
    desc: "A hurle sur B. B reçoit, transforme le cri et hurle sur C.",
    variant: "Passe le rire.",
  },
  {
    title: "Les Voyelles",
    desc: "Chanter une conversation en n'utilisant que les voyelles.",
    variant: "Que les consonnes.",
  },
  {
    title: "Chat et Souris",
    desc: "Classique. Le chat doit toucher la souris. Le groupe protège la souris.",
    variant: "Chats multiples.",
  },
  {
    title: "Le Chef de Rayon",
    desc: "A vend un produit imaginaire. B et C miment le produit derrière.",
    variant: "Téléachat.",
  },
  {
    title: "Le Conteur à 3 têtes",
    desc: "3 joueurs, une seule voix. Ils parlent en même temps ou alternent très vite.",
    variant: "Chanté.",
  },
  {
    title: "Le Focus",
    desc: "Un joueur entre, prend le focus. Un autre entre, vole le focus. Le premier doit le reprendre.",
    variant: "Focus bas (ignorer).",
  },
  {
    title: "La Toile d'Araignée",
    desc: "Avec une pelote de laine, tisser des liens en se disant des compliments.",
    variant: "Rappel des liens en rembobinant.",
  },
  {
    title: "Le Mur",
    desc: "Traverser un mur imaginaire de différentes façons.",
    variant: "Le mur devient liquide/feu.",
  },

  // Nouveaux Ajouts (Lot 1)
  {
    title: "Tir à la Corde",
    desc: "Deux équipes tirent sur une corde imaginaire. Le mime doit être synchronisé.",
    variant: "Corde élastique.",
  },
  {
    title: "Le Miroir à 4",
    desc: "En losange. Le leader change selon la direction du regard.",
    variant: "Miroir vocal.",
  },
  {
    title: "Le Son qui Grandit",
    desc: "Un son part tout petit et devient énorme en faisant le tour du cercle.",
    variant: "Le geste qui grandit.",
  },
  {
    title: "Bombe et Bouclier",
    desc: "Choisir secrètement une 'bombe' (joueur A) et un 'bouclier' (joueur B). Rester caché derrière B.",
    variant: "Tout le monde est une bombe.",
  },
  {
    title: "Les Niveaux",
    desc: "Se déplacer en occupant niveau bas, moyen et haut. Équilibrer l'espace.",
    variant: "Figé au signal.",
  },
  {
    title: "Le Métronome",
    desc: "Parler sur un rythme imposé (lent, rapide, saccadé).",
    variant: "Marcher sur le rythme.",
  },
  {
    title: "La Photo de Famille",
    desc: "Le groupe a 10s pour former une photo sur un thème (Mariage, Guerre...).",
    variant: "Photo ratée.",
  },
  {
    title: "Le 'Je t'aime'",
    desc: "Dire 'Je t'aime chéri(e), fais-moi un sourire'. L'autre ne doit pas rire.",
    variant: "Version colère.",
  },
  {
    title: "Alphabet Corporel",
    desc: "Écrire son prénom avec son corps dans l'espace.",
    variant: "Écrire avec les fesses.",
  },
  {
    title: "L'Écho",
    desc: "A fait un son, tout le groupe le répète instantanément.",
    variant: "Écho déformé.",
  },

  // Nouveaux Ajouts (Lot 2 - Focus Voix)
  {
    title: "La Chorale Spontanée",
    desc: "Un joueur lance une note, les autres harmonisent dessus.",
    variant: "Chef d'orchestre.",
  },
  {
    title: "La Phrase Unanime",
    desc: "Le groupe essaie de dire une phrase simple (ex: 'Il fait beau') exactement en même temps.",
    variant: "Les yeux fermés.",
  },
  {
    title: "Le Rap du Prénom",
    desc: "Cercle. Rythme 'Boom Boom Clap'. Chacun fait rimer son prénom.",
    variant: "Sans bégayer.",
  },
  {
    title: "Ping Pong Vocal",
    desc: "Lancer un son sec à quelqu'un qui le renvoie instantanément.",
    variant: "Le son change de hauteur.",
  },
  {
    title: "La Radio",
    desc: "Plusieurs joueurs font des bruits de fond d'une station (grésillements, jingles).",
    variant: "Changement de station.",
  },
  {
    title: "L'Alphabet Sportif",
    desc: "Dire l'alphabet en faisant un mouvement de sport pour chaque lettre.",
    variant: "Sport d'équipe.",
  },
  {
    title: "Le Démonstrateur",
    desc: "Vendre un objet invisible en parlant très vite.",
    variant: "Langue étrangère.",
  },
  {
    title: "Les Sirènes",
    desc: "Faire des sirènes (grave -> aigu -> grave) avec le corps qui suit.",
    variant: "Sirènes cassées.",
  },
  {
    title: "Mots Interdits",
    desc: "Conversation sans dire 'Euh', 'Donc', 'Alors'.",
    variant: "Élimination directe.",
  },
  {
    title: "La Patate Chaude Sonore",
    desc: "Se passer un son brûlant.",
    variant: "Le son devient lourd.",
  },

  // Nouveaux Ajouts (Lot 3 - Focus Corps)
  {
    title: "Les Pantins",
    desc: "Corps tout mou, relâché. On coupe les fils : effondrement au sol.",
    variant: "Une seule partie du corps active.",
  },
  {
    title: "La Marche des Émotions",
    desc: "Marcher neutre, puis triste, joyeux, orgueilleux, amoureux...",
    variant: "Mélange (Jambes tristes, Bras joyeux).",
  },
  {
    title: "Les Animaux",
    desc: "Se déplacer comme un ours, une grue, un serpent...",
    variant: "Évolution (Bébé -> Adulte -> Vieux).",
  },
  {
    title: "Le Plan Incliné",
    desc: "Imaginer que le sol penche à 45 degrés.",
    variant: "Gravité zéro.",
  },
  {
    title: "Collés-Serrés",
    desc: "Se déplacer en gardant toujours un point de contact avec un partenaire.",
    variant: "Contact tête contre tête.",
  },
  {
    title: "Le Sculpteur Aveugle",
    desc: "Toucher le visage d'un partenaire (avec respect) et reproduire l'expression.",
    variant: "Sculpture du corps.",
  },
  {
    title: "L'Ombre",
    desc: "Suivre quelqu'un sans qu'il nous voie (dans son dos).",
    variant: "L'ombre devient autonome.",
  },
  {
    title: "Les Zombies Rapides",
    desc: "Comme des zombies mais qui courent.",
    variant: "Zombies intelligents.",
  },
  {
    title: "Le Champ de Mines",
    desc: "Traverser la pièce les yeux bandés guidé par la voix d'un autre.",
    variant: "Guidé par des claps.",
  },
  {
    title: "La Pâte à Modeler",
    desc: "Se laisser manipuler physiquement sans résistance.",
    variant: "Résistance élastique.",
  },

  // Nouveaux Ajouts (Lot 4 - Focus Mental)
  {
    title: "Jaune !",
    desc: "Dire des mots. Si le mot a un 'J', dire 'Jaune' à la place.",
    variant: "Plusieurs lettres interdites.",
  },
  {
    title: "Catégories",
    desc: "Rythme. Citer des éléments d'une catégorie (Fruits, Capitales...).",
    variant: "Sans répéter.",
  },
  {
    title: "Le Mentaliste",
    desc: "Deviner à qui pense le groupe en posant des questions fermées.",
    variant: "Questions ouvertes.",
  },
  {
    title: "Mots Composés",
    desc: "A dit 'Porte', B dit 'Manteau', C dit 'Neige' (Portemanteau, Manteau-neige...).",
    variant: "Rapide.",
  },
  {
    title: "L'Intrus",
    desc: "3 joueurs font une action identique, 1 joueur fait un truc légèrement différent.",
    variant: "Le public devine.",
  },
  {
    title: "Le Mime en Chaîne",
    desc: "A mime à B, B mime à C... C devine.",
    variant: "Avec un détail qui change.",
  },
  {
    title: "Ni Oui Ni Non",
    desc: "Conversation rapide sans les mots interdits.",
    variant: "Ni Noir Ni Blanc.",
  },
  {
    title: "Le Scénariste Fou",
    desc: "Inventer des titres de films absurdes à la chaîne.",
    variant: "Avec le pitch.",
  },
  {
    title: "Association Gestuelle",
    desc: "Faire un geste, le voisin fait un geste associé.",
    variant: "Geste opposé.",
  },
  {
    title: "Le Maître du Temps",
    desc: "Marcher. 'Passé' (reculer), 'Futur' (accélérer), 'Présent' (stop).",
    variant: "Ralenti.",
  },

  // Nouveaux Ajouts (Lot 5 - Focus Confiance/Groupe)
  {
    title: "Le Cercle de Confiance",
    desc: "Au centre, yeux fermés, se laisser tomber et être rattrapé par le groupe.",
    variant: "Le Pendule.",
  },
  {
    title: "Le Nœud Humain",
    desc: "Se donner les mains au hasard et démêler le nœud sans se lâcher.",
    variant: "En silence.",
  },
  {
    title: "La Traversée",
    desc: "Porter un joueur d'un bout à l'autre de la pièce au dessus des têtes.",
    variant: "En chantant.",
  },
  {
    title: "Le Rocher",
    desc: "Un joueur est recroquevillé (rocher), on essaie de l'ouvrir doucement.",
    variant: "Le rocher résiste.",
  },
  {
    title: "La Voiture",
    desc: "4 joueurs forment une voiture (bruitages, mouvements) et se déplacent.",
    variant: "La voiture tombe en panne.",
  },
  {
    title: "Les Siamois",
    desc: "Par deux, hanches collées, marcher comme une seule personne.",
    variant: "Par trois.",
  },
  {
    title: "Le Troupeau",
    desc: "Se déplacer en groupe compact sans toucher les autres, comme des poissons.",
    variant: "Changement de direction sec.",
  },
  {
    title: "La Vague",
    desc: "Cercle. Lancer une vague d'énergie (mouvement + son) qui ondule.",
    variant: "La vague se brise.",
  },
  {
    title: "Le Regard Soutenu",
    desc: "Regarder un partenaire dans les yeux pendant 1 minute sans rire.",
    variant: "En se rapprochant.",
  },
  {
    title: "L'Ascenseur",
    desc: "Simuler un ascenseur bondé. Réagir aux arrêts et entrées.",
    variant: "Ascenseur fou.",
  },

  // Complément pour 100+
  {
    title: "Le Chef Indien",
    desc: "Marcher en ligne, suivre le chef. Le dernier passe devant et devient chef.",
    variant: "Chef tyrannique.",
  },
  {
    title: "Les Statues Grecques",
    desc: "Créer des poses héroïques ou mythologiques.",
    variant: "Statues qui s'effritent.",
  },
  {
    title: "Le Lancer de Couteaux",
    desc: "Lancer des couteaux imaginaires sur une cible humaine (qui esquive).",
    variant: "Yeux bandés.",
  },
  {
    title: "La Bombe à Retardement",
    desc: "Se passer un objet qui tic-tac de plus en plus vite.",
    variant: "Explosion finale.",
  },
  {
    title: "Le Vampire",
    desc: "Se protéger le cou. Un vampire rôde.",
    variant: "Chasseur de vampires.",
  },
  {
    title: "Les Fourmis",
    desc: "Travailler ensemble pour déplacer un objet imaginaire géant.",
    variant: "Objet fragile.",
  },
  {
    title: "Le Ventilateur",
    desc: "Un joueur tourne au centre, les autres sont soufflés par le vent.",
    variant: "Ventouse.",
  },
  {
    title: "La Photo Gâchée",
    desc: "Faire une belle pose, un joueur vient tout gâcher (grimace).",
    variant: "Photobomb.",
  },
  {
    title: "Les Marionnettes à Doigts",
    desc: "Faire un combat de pouces épique.",
    variant: "Avec bruitages.",
  },
  {
    title: "Le Duel de Regard",
    desc: "Avancer l'un vers l'autre. Le premier qui cligne a perdu.",
    variant: "En grimaçant.",
  },
  {
    title: "La Course au Ralenti",
    desc: "Faire un 100m le plus lentement possible mais avec l'intensité du sprint.",
    variant: "Photo finish.",
  },
  {
    title: "Le Tennis Sonore",
    desc: "Match de tennis uniquement avec les bruits (frappe, rebond, effort).",
    variant: "Ping Pong.",
  },
  {
    title: "La Chorégraphie",
    desc: "Créer une danse simple de 4 mouvements en boucle.",
    variant: "Accélérer.",
  },
  {
    title: "Le Chef de Gang",
    desc: "Marcher cool, claquer des doigts. Le groupe suit en rythme.",
    variant: "West Side Story.",
  },
  {
    title: "Les Robots",
    desc: "Mouvements saccadés et bruits mécaniques.",
    variant: "Panne de batterie.",
  },
  {
    title: "La Pêche",
    desc: "Un pêcheur, un poisson. La lutte au bout de la ligne.",
    variant: "Le poisson gagne.",
  },
  {
    title: "Le Magnétisme",
    desc: "Attiré ou repoussé par une partie du corps de l'autre.",
    variant: "Aimants multiples.",
  },
  {
    title: "La Plante qui Pousse",
    desc: "Partir d'une graine en boule et grandir vers le soleil.",
    variant: "Plante carnivore.",
  },
  {
    title: "Le Feu de Camp",
    desc: "Raconter une histoire effrayante mot à mot.",
    variant: "Bruitages de forêt.",
  },
  {
    title: "La Ola",
    desc: "Faire une Ola de stade, avec intensité sonore.",
    variant: "Ola silencieuse.",
  },
  {
    title: "Le DJ",
    desc: "Un joueur mixe, les autres dansent selon le style (Techno, Valse...).",
    variant: "Scratch.",
  },
  {
    title: "Les Ninjas Aveugles",
    desc: "Yeux fermés, essayer de toucher les autres avec une frite en mousse.",
    variant: "Au son.",
  },
  {
    title: "Le Sol est de la Lave",
    desc: "Se déplacer sans toucher le sol (sur des chaises/tapis).",
    variant: "Coopératif.",
  },
  {
    title: "La Tempête",
    desc: "Le groupe simule une tempête (vent, pluie, tonnerre) crescendo.",
    variant: "Calme plat.",
  },
  {
    title: "Les Mousquetaires",
    desc: "Un pour tous, tous pour un ! Gestuelle synchronisée.",
    variant: "Duel.",
  },
  {
    title: "Le Paintball",
    desc: "Tir et impact de balles de peinture imaginaires.",
    variant: "Matrix.",
  },
  {
    title: "La Bataille de Boules de Neige",
    desc: "Faire des boules, viser, esquiver.",
    variant: "Neige collante.",
  },
  {
    title: "Les Sumos",
    desc: "Marcher lourdement, se pousser avec le ventre (imaginaire).",
    variant: "Salutation rituelle.",
  },
  {
    title: "Le Funambule",
    desc: "Marcher sur un fil imaginaire très haut.",
    variant: "Grand vent.",
  },
  {
    title: "La Pyramide Humaine",
    desc: "Construire une structure stable (attention sécurité).",
    variant: "Pyramide mouvante.",
  },
  {
    title: "Le Labyrinthe",
    desc: "Se déplacer dans un dédale imaginaire.",
    variant: "Minotaure.",
  },
  {
    title: "Les Ombres Chinoises",
    desc: "Projeter des formes sur un mur blanc.",
    variant: "Raconter une histoire.",
  },
  {
    title: "Le Fakir",
    desc: "Marcher sur des braises ou des clous (Aïe !).",
    variant: "Charmeur de serpent.",
  },
  {
    title: "La Fanfare",
    desc: "Chacun mime et bruite un instrument en marchant.",
    variant: "Fausse note.",
  },
  {
    title: "Les Astronautes",
    desc: "Gravité lunaire, gestes lents.",
    variant: "Alien.",
  },
  {
    title: "Le Cow-boy",
    desc: "Dégainer plus vite que son ombre.",
    variant: "Duel de regards.",
  },
  {
    title: "La Formule 1",
    desc: "Changer les pneus d'une voiture imaginaire en 3 secondes.",
    variant: "Pilote.",
  },
  {
    title: "Les Voisins",
    desc: "Se dire bonjour de loin, par la fenêtre.",
    variant: "Voisins fâchés.",
  },
  {
    title: "Le Marché",
    desc: "Crier pour vendre ses produits.",
    variant: "Marchandage.",
  },
  {
    title: "La Manifestation",
    desc: "Scander des slogans absurdes en marchant.",
    variant: "Police.",
  },
  {
    title: "Les Paparazzis",
    desc: "Flashs et questions incessantes sur une star.",
    variant: "Star timide.",
  },
  {
    title: "La Reine d'Angleterre",
    desc: "Saluer la foule avec distinction.",
    variant: "Carrosse.",
  },
  {
    title: "Les Zombies Lents",
    desc: "Trainer la patte, râler.",
    variant: "Thriller.",
  },
  {
    title: "Le Dentiste",
    desc: "Ouvrir grand la bouche, faire 'Aaaah'.",
    variant: "Fraise.",
  },
  {
    title: "La Douche Écossaise",
    desc: "Réagir au chaud/froid commandé par l'animateur.",
    variant: "Savon dans les yeux.",
  },
  {
    title: "Le Moustique",
    desc: "Un joueur fait le bruit, les autres essaient de l'écraser.",
    variant: "Moustique ninja.",
  },
  {
    title: "La Brocante",
    desc: "Mimer des objets bizarres sur un étalage.",
    variant: "Négociation.",
  },
  {
    title: "Les Pigeons",
    desc: "Marcher la tête en avant, roucouler.",
    variant: "Envol.",
  },
  {
    title: "Le Casting de Cris",
    desc: "Faire son plus beau cri d'horreur.",
    variant: "Cri de joie.",
  },
  {
    title: "Les Top Models",
    desc: "Défilé de mode, poses exagérées.",
    variant: "Talon cassé.",
  },
];

// --- LISTE MASSIVE DE FORMATS COURTS (150) ---
const SHORT_FORMATS = [
  // Classiques & Contraintes Verbales
  {
    title: "Le Zapping",
    desc: "Changez de chaîne TV/Radio à la demande du zappeur.",
    variant: "Zapping YouTube.",
  },
  {
    title: "Le Freeze",
    desc: "Stop l'action, prends la position, commence une nouvelle scène.",
    variant: "Freeze à thème.",
  },
  {
    title: "L'Abécédaire",
    desc: "Chaque réplique commence par la lettre suivante de l'alphabet.",
    variant: "À l'envers (Z à A).",
  },
  {
    title: "La Poursuite",
    desc: "Un veut quelque chose, l'autre trouve des excuses (sans dire non).",
    variant: "Physique (sortir de la pièce).",
  },
  {
    title: "Doublage Américain",
    desc: "Les acteurs bougent les lèvres, les doubleurs font les voix sur le côté.",
    variant: "Doublage animalier.",
  },
  {
    title: "Diapositive",
    desc: "Le narrateur décrit des photos de vacances (joueurs figés) qui s'animent.",
    variant: "Photos du futur.",
  },
  {
    title: "Changement !",
    desc: "À l'ordre, reformuler la dernière phrase différemment.",
    variant: "Changement d'émotion.",
  },
  {
    title: "Le Carré Hollandais",
    desc: "4 joueurs aux 4 coins. 4 scènes simultanées par paire qui tournent.",
    variant: "Mêmes persos, situations différentes.",
  },
  {
    title: "La Fusillade",
    desc: "Alignés face public. Répondre du tac au tac à un thème donné.",
    variant: "En rimes.",
  },
  {
    title: "Le Mot Imposé",
    desc: "Le public donne des mots difficiles à placer pendant l'impro.",
    variant: "Phrase imposée.",
  },
  {
    title: "Le Replay",
    desc: "Jouer une scène courte (1min), la rejouer dans un style (Western, Horreur...).",
    variant: "En accéléré / En arrière.",
  },
  {
    title: "La Comédie Musicale",
    desc: "Dès que le piano joue, les personnages doivent chanter leur texte.",
    variant: "Chorégraphie obligatoire.",
  },
  {
    title: "Le Roman Photo",
    desc: "Les joueurs prennent la pose. Le narrateur lit les bulles. Ils changent de pose.",
    variant: "Roman photo dramatique.",
  },
  {
    title: "Les Mains de l'Autre",
    desc: "Joueur A parle, Joueur B (derrière lui) fait ses bras et mains.",
    variant: "Expert invité.",
  },
  {
    title: "L'Interview",
    desc: "Un expert spécialiste de quelque chose d'absurde répond aux questions.",
    variant: "Interview croisée.",
  },
  {
    title: "Le Traducteur",
    desc: "Un alien/étranger parle en grommelot, un traducteur explique au public.",
    variant: "Traduction mensongère.",
  },
  {
    title: "Le Débat de Sourds",
    desc: "Deux experts débattent mais ne s'écoutent pas du tout.",
    variant: "Débat politique.",
  },
  {
    title: "Le Psychologue",
    desc: "Le patient a un toc (donné par public), le psy doit le deviner.",
    variant: "Thérapie de groupe.",
  },
  {
    title: "La Chanson Improvisée",
    desc: "Couplet, Couplet, Refrain. Sur un thème du public.",
    variant: "Style Rap / Slam.",
  },
  {
    title: "Le Film Noir",
    desc: "Ambiance polar. Les joueurs font leurs propres voix-off à voix haute.",
    variant: "La Femme Fatale.",
  },
  {
    title: "Le Conteur",
    desc: "Un narrateur raconte l'histoire, les mimes l'illustrent en direct.",
    variant: "Le narrateur ment.",
  },
  {
    title: "Le DVD",
    desc: "Impro avec options : 'Commentaire du réalisateur', 'Scène coupée', 'Langue étrangère'.",
    variant: "Bonus caché.",
  },
  {
    title: "La Lettre",
    desc: "Deux joueurs lisent/écrivent des lettres. Ils jouent ce qui est écrit.",
    variant: "Emails ou SMS.",
  },
  {
    title: "Téléphone Arabe Mimé",
    desc: "4 joueurs dos au public. 1 mime une action au 2, qui la mime au 3...",
    variant: "Avec du son.",
  },
  {
    title: "Le Dubbing",
    desc: "Un film passe à la télé (muet), les improvisateurs font les dialogues.",
    variant: "Bruitages seulement.",
  },
  {
    title: "La Scène à 3 Têtes",
    desc: "3 joueurs collés forment un monstre qui parle un mot chacun son tour.",
    variant: "Chanson à 3 têtes.",
  },
  {
    title: "Le Marionnettiste Humain",
    desc: "Un joueur déplace physiquement les membres de son partenaire inerte.",
    variant: "Deux marionnettes.",
  },
  {
    title: "Sans Paroles",
    desc: "Une scène purement visuelle et émotionnelle. Interdiction de parler.",
    variant: "Musique de fond imposée.",
  },
  {
    title: "Onomatopées",
    desc: "Les personnages ne communiquent que par sons (Bip, Paf, Miam).",
    variant: "Langage animal.",
  },
  {
    title: "Première et Dernière",
    desc: "On impose la première phrase et la toute dernière de la scène.",
    variant: "Phrases tirées d'un livre.",
  },
  {
    title: "Les Coulisses",
    desc: "On voit la scène officielle, puis ce qui se dit en coulisses juste après.",
    variant: "Avant / Après.",
  },
  {
    title: "Le Flashback",
    desc: "Dès que quelqu'un dit 'Ça me rappelle...', on joue le souvenir.",
    variant: "Flashforward (Futur).",
  },
  {
    title: "Double Poursuite",
    desc: "A veut séduire B, B veut tuer C, C veut voler A.",
    variant: "Tous veulent le même objet.",
  },
  {
    title: "Le Tribunal",
    desc: "Un accusé (coupable d'un truc absurde), un avocat, un procureur.",
    variant: "Plaidoirie en rimes.",
  },
  {
    title: "Le Confessionnal",
    desc: "Comme à la TV réalite. L'action s'arrête, un joueur parle à la caméra.",
    variant: "Secret Story.",
  },
  {
    title: "La Pub",
    desc: "Inventer une publicité pour un objet du quotidien ou imaginaire.",
    variant: "Avant / Après.",
  },
  {
    title: "Le Jukebox",
    desc: "Le public crie un style de musique, la scène change d'ambiance.",
    variant: "Danse obligatoire.",
  },
  {
    title: "Le Casting",
    desc: "Un réalisateur fait passer des auditions. Le même acteur revient avec des persos différents.",
    variant: "Casting raté.",
  },
  {
    title: "Les Si...",
    desc: "On refait la scène mais 'Et si c'était des chiens ?', 'Et s'ils étaient ivres ?'.",
    variant: "Multivers.",
  },
  {
    title: "Machine à Écrire",
    desc: "Un auteur tape l'histoire en la disant, les joueurs la jouent. Il peut effacer/réécrire.",
    variant: "L'auteur est sadique.",
  },
  {
    title: "Le Zoom",
    desc: "On joue une scène. 'Zoom !' : on focus sur un détail (ex: la montre) qui devient le décor.",
    variant: "Dezoom.",
  },
  {
    title: "Split Screen",
    desc: "Deux lieux distincts sur scène (ex: Cuisine / Bureau). Les dialogues se répondent.",
    variant: "Conversation téléphonique.",
  },
  {
    title: "L'Objet Détourné",
    desc: "Utiliser un objet (ex: chaise) pour tout sauf une chaise (tondeuse, bouclier...).",
    variant: "Passer l'objet.",
  },
  {
    title: "La Rime",
    desc: "Tous les dialogues doivent rimer (AABB ou ABAB).",
    variant: "Alexandrins (12 syllabes).",
  },
  {
    title: "Le Mot Interdit",
    desc: "Une scène où une lettre ou un mot courant (ex: 'Le') est interdit.",
    variant: "Ni Oui Ni Non.",
  },
  {
    title: "Émotion Imposée",
    desc: "Le public ou l'arbitre crie une émotion que le personnage doit adopter subitement.",
    variant: "Émotion contraire.",
  },
  {
    title: "Les Statuts",
    desc: "Chaque joueur tire un statut (1 Roi - 10 Paillasson) et le joue.",
    variant: "Inversion des statuts.",
  },
  {
    title: "Plan Séquence",
    desc: "Une scène sans ellipse temporelle, en temps réel.",
    variant: "Caméra subjective.",
  },
  {
    title: "Mort Subite",
    desc: "Au premier rire ou erreur, le joueur sort et est remplacé.",
    variant: "Le survivant gagne.",
  },
  {
    title: "Le Dernier Mot",
    desc: "La scène doit se terminer absolument quand un joueur prononce le mot prédéfini.",
    variant: "Mot secret.",
  },

  // Nouveaux Ajouts (Lot 1)
  {
    title: "Le Narrateur Muet",
    desc: "Un narrateur mime l'histoire, les autres la jouent en parlant.",
    variant: "Narrateur aveugle.",
  },
  {
    title: "Le Switch de Personnage",
    desc: "Au clap, les joueurs échangent leurs personnages instantanément.",
    variant: "Switch d'accent.",
  },
  {
    title: "La Chanson de Geste",
    desc: "Une histoire mimée sur une musique épique.",
    variant: "Chanson de geste médiévale.",
  },
  {
    title: "Le Journal Télévisé",
    desc: "Présentateur, Envoyé spécial, Météo. Thème absurde.",
    variant: "JT en grommelot.",
  },
  {
    title: "Les Animaux de Compagnie",
    desc: "Les maîtres parlent, les animaux (joueurs) pensent tout haut.",
    variant: "Animaux rebelles.",
  },
  {
    title: "Le Double",
    desc: "Chaque personnage a une ombre qui dit ce qu'il pense vraiment.",
    variant: "Conscience (Ange/Démon).",
  },
  {
    title: "La Machine à Voyager dans le Temps",
    desc: "Même scène à la Préhistoire, Futur, Moyen-Âge.",
    variant: "Même scène à 5 ans, 20 ans, 80 ans.",
  },
  {
    title: "Le Traducteur Universel",
    desc: "A parle à B (langue étrangère), C traduit n'importe quoi.",
    variant: "Traduction simultanée.",
  },
  {
    title: "Le Souffleur",
    desc: "Les acteurs ne connaissent pas leur texte, le public souffle les répliques.",
    variant: "Souffleur ivre.",
  },
  {
    title: "Le Décor Vivant",
    desc: "Les joueurs font les meubles et objets de la scène.",
    variant: "Objets dotés de parole.",
  },
  {
    title: "Le Cadavre Exquis",
    desc: "A commence une histoire, sort. B continue sans savoir, sort. C finit.",
    variant: "Histoire à rebours.",
  },
  {
    title: "Les Voix dans la Tête",
    desc: "Un personnage agit, les autres autour font ses pensées contradictoires.",
    variant: "Voix paranoïaques.",
  },
  {
    title: "Le Super-Héros",
    desc: "Un héros avec un pouvoir nul (ex: transformer l'eau en eau tiède).",
    variant: "Le méchant ridicule.",
  },
  {
    title: "La Mort Mélo",
    desc: "Une scène banale qui doit finir par une mort tragique et longue.",
    variant: "Opéra.",
  },
  {
    title: "Le Sourd et l'Aveugle",
    desc: "Un personnage ne voit pas, l'autre n'entend pas. Quiproquo.",
    variant: "Muet.",
  },
  {
    title: "La Scène Assise",
    desc: "Interdiction de se lever. Tout passe par le visage et la voix.",
    variant: "Scène couchée.",
  },
  {
    title: "Le Vide-Poche",
    desc: "Les joueurs vident leurs poches réelles et doivent utiliser les objets.",
    variant: "Objets du public.",
  },
  {
    title: "La Conférence de Presse",
    desc: "Une personnalité annonce un truc horrible avec le sourire.",
    variant: "Scandale.",
  },
  {
    title: "Le Duel de Compliments",
    desc: "Une dispute violente mais uniquement avec des compliments.",
    variant: "Insultes polies.",
  },
  {
    title: "Le Fantôme",
    desc: "Un personnage est mort mais interagit sans être vu.",
    variant: "Poltergeist.",
  },

  // Nouveaux Ajouts (Lot 2)
  {
    title: "Le Copier-Coller",
    desc: "Un joueur imite parfaitement les gestes de l'autre avec un délai.",
    variant: "Effet miroir.",
  },
  {
    title: "Le Mime Radio",
    desc: "Une scène de radio très visuelle (paradoxe).",
    variant: "Bruitages buccaux.",
  },
  {
    title: "Le Scénario Catastrophe",
    desc: "Tout se passe bien, puis un événement mineur détruit tout.",
    variant: "Fin du monde.",
  },
  {
    title: "La Comédie Romantique",
    desc: "Tous les clichés du genre (coup de foudre, course aéroport).",
    variant: "Version horreur.",
  },
  {
    title: "Le Télénovela",
    desc: "Surjeu, regards caméras, trahisons, musique dramatique.",
    variant: "En espagnol grommelot.",
  },
  {
    title: "Le Film d'Action",
    desc: "Roulades, pistolets, explosions au ralenti.",
    variant: "Budget zéro.",
  },
  {
    title: "Le Documentaire Animalier",
    desc: "Commentaires sur les humains comme s'ils étaient des animaux.",
    variant: "Voix off type National Geo.",
  },
  {
    title: "Le Western Spaghetti",
    desc: "Regards intenses, harmonicas, duels.",
    variant: "Sans pistolets.",
  },
  {
    title: "Le Film Muet",
    desc: "Musique piano, gestes saccadés, panneaux de texte (pancartes).",
    variant: "Charlie Chaplin.",
  },
  {
    title: "La Science-Fiction",
    desc: "Robots, lasers, téléportation.",
    variant: "Tech qui bug.",
  },
  {
    title: "Le Conte de Fées",
    desc: "Il était une fois... mais version moderne/trash.",
    variant: "Personnages inversés.",
  },
  {
    title: "Le Huis Clos",
    desc: "Coincés dans un ascenseur/cave. Tension monte.",
    variant: "La faim.",
  },
  {
    title: "L'Enterrement",
    desc: "Oraison funèbre d'un inconnu ou d'un objet.",
    variant: "Le mort se réveille.",
  },
  {
    title: "Le Dîner de Famille",
    desc: "Règlements de comptes autour de la dinde.",
    variant: "Secret de famille.",
  },
  {
    title: "La Première Rencontre",
    desc: "Speed dating ou Tinder IRL.",
    variant: "Catastrophe.",
  },
  {
    title: "Le Braquage",
    desc: "Préparation d'un plan complexe qui foire.",
    variant: "Braquage de bonbons.",
  },
  {
    title: "L'Hôpital",
    desc: "Urgence, bip-bip, 'On le perd !'.",
    variant: "Docteur incompétent.",
  },
  {
    title: "Le Tribunal Divin",
    desc: "Dieu juge une âme à l'entrée du paradis.",
    variant: "Enfer administratif.",
  },
  {
    title: "La Vente aux Enchères",
    desc: "Vendre un objet sans valeur à prix d'or.",
    variant: "Vendre un joueur.",
  },
  {
    title: "Le Talk Show",
    desc: "Invité star, présentateur excité, public chauffé.",
    variant: "Scandale en direct.",
  },

  // Nouveaux Ajouts (Lot 3 - Expérimental)
  {
    title: "Le Silence Lourd",
    desc: "Une scène où tout passe par les non-dits et les regards.",
    variant: "Musique de tension.",
  },
  {
    title: "Le Monologue Intérieur",
    desc: "On entend les pensées des personnages en voix off (micro).",
    variant: "Pensées opposées aux paroles.",
  },
  {
    title: "Le Flash Info",
    desc: "Breaking News en plein milieu d'une scène de vie.",
    variant: "Envoyé spécial sur place.",
  },
  {
    title: "La Réunion de Crise",
    desc: "Gérer un problème absurde (plus de café) comme une guerre.",
    variant: "À la Maison Blanche.",
  },
  {
    title: "Le Tuto YouTube",
    desc: "Tutoriel beauté/bricolage qui tourne mal.",
    variant: "Unboxing.",
  },
  {
    title: "Le Jeu Vidéo",
    desc: "Mouvements de PNJ, bugs de collision, quêtes.",
    variant: "Lag.",
  },
  {
    title: "La Sitcom",
    desc: "Rires enregistrés (faits par les autres) après chaque phrase.",
    variant: "Sitcom pas drôle.",
  },
  {
    title: "Le Slam",
    desc: "Déclamer son texte avec rythme et poésie.",
    variant: "Bataille de rap.",
  },
  {
    title: "Le Karaoké",
    desc: "Chanter sa réplique sur un tube connu.",
    variant: "Chanson triste sur musique joyeuse.",
  },
  {
    title: "La Marionnette Géante",
    desc: "3 joueurs font un seul corps géant.",
    variant: "Monstre.",
  },
  {
    title: "Le Rembobinage",
    desc: "Jouer la scène, puis la rejouer à l'envers (gestes et sons).",
    variant: "Accéléré.",
  },
  {
    title: "La Boucle Temporelle",
    desc: "La même scène recommence mais change un peu à chaque fois.",
    variant: "Un jour sans fin.",
  },
  {
    title: "Les Émoticones",
    desc: "Le visage doit toujours exprimer un émoji imposé.",
    variant: "Changement d'émoji.",
  },
  {
    title: "Le Narrateur Méchant",
    desc: "Le narrateur impose des malheurs aux personnages.",
    variant: "Narrateur bienveillant.",
  },
  {
    title: "Le Split Brain",
    desc: "Un joueur fait la parole, l'autre fait les gestes (bras).",
    variant: "À 4 mains.",
  },
  {
    title: "Le Dubbing Live",
    desc: "Regarder une vidéo (vrai écran) et faire les voix.",
    variant: "Détournement.",
  },
  {
    title: "L'Oracle",
    desc: "Répondre aux questions du public par mot unique chacun son tour.",
    variant: "Prophétie.",
  },
  {
    title: "Le Chœur Grec",
    desc: "Un chœur commente l'action tragique.",
    variant: "Chœur moqueur.",
  },
  {
    title: "La Comédie de Boulevard",
    desc: "Amants dans le placard, portes qui claquent.",
    variant: "Quiproquo.",
  },
  {
    title: "Le Film d'Horreur",
    desc: "La victime tombe toujours, le tueur marche lentement.",
    variant: "Scream.",
  },

  // Complément pour 150
  {
    title: "Le Stand-up",
    desc: "Improviser un sketch face public.",
    variant: "Bide volontaire.",
  },
  { title: "La Poésie", desc: "Tout en rimes riches.", variant: "Haïku." },
  {
    title: "Le Mime Suivi",
    desc: "Mimer une action, le suivant la continue.",
    variant: "Transformation.",
  },
  {
    title: "Le Quiz",
    desc: "Questions réponses absurdes.",
    variant: "Burger Quiz.",
  },
  {
    title: "La Recette de Cuisine",
    desc: "Préparer un plat imaginaire.",
    variant: "Ingrédients vivants.",
  },
  {
    title: "Le Cours de Sport",
    desc: "Coach tyrannique, élèves épuisés.",
    variant: "Yoga.",
  },
  {
    title: "La Messe",
    desc: "Prêche solennel sur un sujet trivial.",
    variant: "Gospel.",
  },
  {
    title: "Le Conseil de Guerre",
    desc: "Carte, bâton, stratégie.",
    variant: "Armée de bras cassés.",
  },
  {
    title: "La Rupture",
    desc: "C'est pas toi, c'est moi.",
    variant: "Rupture joyeuse.",
  },
  {
    title: "L'Accouchement",
    desc: "Respire, pousse !",
    variant: "C'est un objet.",
  },
  {
    title: "Le Cambriolage",
    desc: "Ne pas faire de bruit.",
    variant: "Alarme.",
  },
  {
    title: "La Demande en Mariage",
    desc: "Genou à terre, bague.",
    variant: "Refus.",
  },
  {
    title: "Le Duel",
    desc: "Épée, pistolet, regard.",
    variant: "Pierre feuille ciseaux.",
  },
  { title: "L'Exorcisme", desc: "Sors de ce corps !", variant: "Démon sympa." },
  {
    title: "La Voyante",
    desc: "Boule de cristal, cartes.",
    variant: "Mauvaise nouvelle.",
  },
  {
    title: "Le Barman",
    desc: "Écoute les problèmes, essuie les verres.",
    variant: "Cocktail poison.",
  },
  { title: "La Bibliothèque", desc: "Chut !", variant: "Livre magique." },
  { title: "Le Camping", desc: "Tente, feu, moustiques.", variant: "Ours." },
  { title: "La Croisière", desc: "Titanic, capitaine.", variant: "Iceberg." },
  { title: "L'Île Déserte", desc: "SOS, coco.", variant: "Cannibales." },
  { title: "La Manifestation", desc: "Pancartes, slogans.", variant: "CRS." },
  { title: "Le Métro", desc: "Serrés, odeurs.", variant: "Panne." },
  { title: "Le Musée", desc: "Œuvres d'art, guide.", variant: "Vol." },
  { title: "Le Parc", desc: "Banc, pigeons.", variant: "Statue." },
  { title: "La Plage", desc: "Sable, crème, requin.", variant: "Tsunami." },
  {
    title: "Le Restaurant",
    desc: "Menu, serveur, cafard.",
    variant: "Intoxication.",
  },
  { title: "Le Supermarché", desc: "Caddie, promo.", variant: "Micro." },
  { title: "Le Train", desc: "Contrôleur, valise.", variant: "Crime." },
  { title: "Le Zoo", desc: "Animaux, cage.", variant: "Évasion." },
];

// --- LISTE MASSIVE DE THÈMES (150) ---
const THEMES = [
  // Fantastique & SF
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

  // Quotidien & Situationnel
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
  {
    title: "Panne de courant en plein film d'horreur",
    category: "Situationnel",
  },
  { title: "Le chat a commandé une pizza", category: "Absurde" },
  { title: "Coincé dans les toilettes du train", category: "Lieu" },
  {
    title: "J'ai gagné au loto mais j'ai perdu le ticket",
    category: "Dramatique",
  },
  { title: "Le voisin joue de la batterie à 3h du matin", category: "Conflit" },

  // Relations & Émotions
  { title: "Ce n'est pas ce que tu crois", category: "Phrase de départ" },
  { title: "Une demande en mariage ratée", category: "Relationnel" },
  { title: "Un secret de famille trop lourd", category: "Dramatique" },
  { title: "La première fois que j'ai vu la mer", category: "Poétique" },
  { title: "Amour, Gloire et Pâté de campagne", category: "Soap Opera" },
  { title: "Rien ne sert de courir", category: "Proverbe" },
  { title: "Tout est bien qui finit bien... ou pas", category: "Fin ouverte" },
  { title: "Je t'aime, moi non plus", category: "Relationnel" },
  { title: "Tu es adopté(e)", category: "Révélation" },
  {
    title: "C'est toi qui as mangé le dernier cookie ?",
    category: "Conflit mineur",
  },
  { title: "Retrouvailles après 20 ans", category: "Émotion" },
  { title: "L'adieu sur le quai de la gare", category: "Dramatique" },
  { title: "Mon jumeau maléfique", category: "Relationnel" },
  { title: "Le dîner de cons", category: "Comédie" },
  { title: "Trahison à la machine à café", category: "Bureau" },
  { title: "Coup de foudre à la déchetterie", category: "Lieu insolite" },
  { title: "Rupture par SMS", category: "Moderne" },
  { title: "Le mariage de mon meilleur ennemi", category: "Relationnel" },
  { title: "Pardon, je t'ai confondu avec Brad Pitt", category: "Quiproquo" },
  { title: "Je suis ton père (mais c'est pas vrai)", category: "Star Wars" },

  // Genres & Styles
  { title: "Duel au soleil", category: "Genre : Western" },
  { title: "Meurtre dans le train de nuit", category: "Genre : Policier" },
  { title: "Un café, l'addition et un meurtre", category: "Policier" },
  {
    title: "Opération : Sauver le soldat Ryan (mais en discount)",
    category: "Parodie",
  },
  { title: "Le restaurant où l'on mange les serveurs", category: "Horreur" },
  { title: "Pourquoi j'ai mangé mon père", category: "Littéraire" },
  { title: "La fin du monde est pour mardi", category: "Apocalypse" },
  { title: "L'agent secret très discret (trop)", category: "Comédie" },
  { title: "Le tribunal des animaux", category: "Fable" },
  { title: "Chérie, j'ai rétréci les gosses", category: "Cinéma" },
  { title: "Braquage à la petite cuillère", category: "Action" },
  { title: "La valise diplomatique", category: "Espionnage" },
  { title: "Le complot des coiffeurs", category: "Absurde" },
  { title: "Le roi est nu", category: "Conte" },
  { title: "L'ascension de l'Everest en tongs", category: "Exploit" },
  { title: "Zombies vs Plantes Vertes", category: "Action" },
  { title: "Sherlock Holmes et le mystère du slip perdu", category: "Enquête" },
  { title: "Dracula chez le dentiste", category: "Horreur/Comédie" },
  { title: "Indiana Jones et la télécommande maudite", category: "Aventure" },
  { title: "Godzilla a peur des souris", category: "Kaiju" },

  // Nouveaux Ajouts (Lot 1 - Absurde & Créatif)
  { title: "Il pleut des vaches", category: "Météo" },
  { title: "La dictature des bébés", category: "Dystopie" },
  { title: "Le poisson qui ne savait pas nager", category: "Personnage" },
  { title: "Ma main droite veut me tuer", category: "Horreur" },
  { title: "L'homme invisible est nu", category: "Situationnel" },
  { title: "La guerre des boutons de chemise", category: "Conflit" },
  { title: "Le suicide du grille-pain", category: "Objet" },
  { title: "J'ai épousé une extra-terrestre", category: "SF" },
  { title: "Le trésor est dans la couche du bébé", category: "Aventure" },
  { title: "La réunion des méchants anonymes", category: "Personnage" },
  { title: "Le Père Noël est une ordure", category: "Noël" },
  {
    title: "Un éléphant dans un magasin de porcelaine",
    category: "Expression",
  },
  { title: "La petite souris a fait faillite", category: "Conte" },
  { title: "Le loup-garou végétarien", category: "Personnage" },
  { title: "La princesse sauve le dragon", category: "Conte inversé" },
  {
    title: "Le silence est d'or, la parole est d'argent",
    category: "Proverbe",
  },
  { title: "Qui vole un œuf vole un bœuf", category: "Proverbe" },
  { title: "Pierre qui roule n'amasse pas mousse", category: "Proverbe" },
  { title: "La vérité sort de la bouche des enfants", category: "Proverbe" },
  { title: "Mieux vaut tard que jamais", category: "Proverbe" },

  // Nouveaux Ajouts (Lot 2 - Lieux & Ambiances)
  { title: "Coincé dans une cheminée", category: "Lieu" },
  { title: "Perdu dans le désert sans eau", category: "Survie" },
  { title: "Au sommet de la Tour Eiffel", category: "Lieu" },
  { title: "Dans les égouts de Paris", category: "Lieu" },
  { title: "Sous le lit", category: "Lieu" },
  { title: "Dans un sous-marin en panne", category: "Huis clos" },
  { title: "Au guichet de la poste à 17h59", category: "Tension" },
  { title: "Dans un champ de mines", category: "Danger" },
  { title: "Sur un radeau de fortune", category: "Survie" },
  { title: "Dans un magasin de jouets la nuit", category: "Ambiance" },
  { title: "Au confessionnal", category: "Lieu" },
  { title: "Dans la loge de la star", category: "Lieu" },
  { title: "Au milieu d'un match de foot", category: "Lieu" },
  { title: "Dans une maison hantée (pour de vrai)", category: "Lieu" },
  { title: "Sur le toit du monde", category: "Lieu" },
  { title: "Dans le ventre de la baleine", category: "Conte" },
  { title: "Au pôle Nord en maillot de bain", category: "Lieu" },
  { title: "Dans la salle d'attente du Paradis", category: "Lieu" },
  { title: "Au fond de la classe près du radiateur", category: "Lieu" },
  { title: "Dans un placard à balais", category: "Huis clos" },

  // Nouveaux Ajouts (Lot 3 - Phrases de départ)
  { title: "Pourquoi tu as un couteau ?", category: "Départ" },
  { title: "Je crois qu'on est suivis", category: "Départ" },
  { title: "Ne touche pas à ce bouton !", category: "Départ" },
  { title: "C'est un garçon ou une fille ?", category: "Départ" },
  { title: "Il faut qu'on parle", category: "Départ" },
  { title: "Où as-tu caché le corps ?", category: "Départ" },
  { title: "C'est mon anniversaire aujourd'hui", category: "Départ" },
  { title: "Tu as quelque chose entre les dents", category: "Départ" },
  { title: "Je démissionne", category: "Départ" },
  { title: "Veux-tu m'épouser ?", category: "Départ" },
  { title: "Regarde ce que j'ai trouvé !", category: "Départ" },
  { title: "Ça sent le brûlé, non ?", category: "Départ" },
  { title: "Je suis enceinte de ton frère", category: "Départ" },
  { title: "Tu as oublié ton pantalon", category: "Départ" },
  { title: "C'est la police, ouvrez !", category: "Départ" },
  { title: "Je vois des gens morts", category: "Départ" },
  { title: "Houston, on a un problème", category: "Départ" },
  { title: "Je suis ton pire cauchemar", category: "Départ" },
  { title: "Il n'en restera qu'un", category: "Départ" },
  { title: "Bienvenue à Jurassic Park", category: "Départ" },

  // Complément pour 150
  {
    title: "La vengeance est un plat qui se mange froid",
    category: "Proverbe",
  },
  { title: "L'habit ne fait pas le moine", category: "Proverbe" },
  { title: "Chassez le naturel, il revient au galop", category: "Proverbe" },
  {
    title: "Quand le chat n'est pas là, les souris dansent",
    category: "Proverbe",
  },
  { title: "Les murs ont des oreilles", category: "Proverbe" },
  { title: "Tel père, tel fils", category: "Proverbe" },
  { title: "Un tiens vaut mieux que deux tu l'auras", category: "Proverbe" },
  { title: "Cœur de pierre", category: "Expression" },
  { title: "Avoir la tête dans les nuages", category: "Expression" },
  { title: "Tomber dans les pommes", category: "Expression" },
  { title: "Poser un lapin", category: "Expression" },
  { title: "Raconter des salades", category: "Expression" },
  { title: "Avoir le cafard", category: "Expression" },
  { title: "Être dans de beaux draps", category: "Expression" },
  { title: "Se mettre le doigt dans l'œil", category: "Expression" },
  { title: "Avoir un chat dans la gorge", category: "Expression" },
  { title: "Donner sa langue au chat", category: "Expression" },
  { title: "Faire l'autruche", category: "Expression" },
  { title: "Monter sur ses grands chevaux", category: "Expression" },
  { title: "Casser les pieds", category: "Expression" },
  { title: "Avoir la main verte", category: "Expression" },
  { title: "Filer à l'anglaise", category: "Expression" },
  { title: "Pleuvoir des cordes", category: "Expression" },
  { title: "Être fleur bleue", category: "Expression" },
  { title: "Rire jaune", category: "Expression" },
  { title: "Voir la vie en rose", category: "Expression" },
  { title: "Avoir une faim de loup", category: "Expression" },
  { title: "Dormir comme un loir", category: "Expression" },
  { title: "Être muet comme une carpe", category: "Expression" },
  { title: "Avoir une mémoire d'éléphant", category: "Expression" },
];

// --- COMPOSANTS ---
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
                <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                  {currentItem.desc}
                </p>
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
      les règles et lancez des thèmes en un clic.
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
      `}</style>
    </div>
  );
}
