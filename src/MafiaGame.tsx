/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Skull, 
  Shield, 
  Search, 
  User, 
  Moon, 
  Sun, 
  MessageSquare, 
  Vote, 
  Eye, 
  Lock, 
  Heart, 
  Zap, 
  Plus, 
  Minus, 
  Check, 
  ArrowRight,
  Info,
  UserPlus,
  Settings as SettingsIcon,
  X,
  Globe,
  ChevronLeft,
  AlertCircle
} from 'lucide-react';

// --- Types ---

type Language = 'ar' | 'fr' | 'es' | 'en' | 'tr';

type RoleSide = 'MAFIA' | 'CITIZEN';

interface Role {
  id: string;
  name: Record<Language, string> | string;
  side: RoleSide;
  description: Record<Language, string> | string;
  ability?: string;
  icon: React.ReactNode;
  maxCount: number;
}

interface Player {
  id: string;
  name: string;
  icon: string;
  role?: Role;
  isAlive: boolean;
  hasActed?: boolean;
}

type GamePhase = 
  | 'MAIN_MENU' 
  | 'INSTRUCTIONS'
  | 'SETTINGS'
  | 'PLAYER_SETUP' 
  | 'ROLE_SELECTION' 
  | 'ROLE_DISTRIBUTION' 
  | 'NIGHT_TRANSITION' 
  | 'NIGHT_ACTION' 
  | 'DAY_ANNOUNCEMENT' 
  | 'DAY_DISCUSSION'
  | 'DAY_VOTING' 
  | 'GAME_OVER';

// --- Translations ---

const TRANSLATIONS: Record<Language, any> = {
  ar: {
    title: "الطاكسي الحمرة 🚕",
    subtitle: "لعبة المافيا المغربية فحي كولوش. شكون غادي يصفيها لخرين؟",
    start: "بدا اللعب دابا",
    instructions: "كيفاش نلعب؟",
    settings: "الإعدادات",
    version: "v1.4.0 • الطاكسي الحمرة",
    developedBy: "من تطوير الخاص • حي كولوش 2026",
    back: "رجوع",
    languages: "اللغات",
    playerSetup: "شكون اللي حاضر فالدرب؟",
    addPlayer: "زيد لاعب آخر",
    minPlayers: "خاص يكونو 4 داللاعبين على الأقل باش تبدا القربالة",
    nextRoles: "تم، دوز للأدوار",
    roleSelection: "توزيع الأدوار",
    playersCount: "لاعب",
    startGame: "بدا اللعبة دابا",
    passTo: "عطي التليفون لـ",
    clickToSee: "كليكي باش تشوف دورك",
    hideRole: "صافي، خبي الدور",
    nightTransition: "الليل طاح على كولوش",
    nightSubtitle: "الكل ساد عليه بابو... المافيا دابا خدامة فالمخبي.",
    startNight: "بدا الليل",
    nightActionOf: "دور ديال",
    morningTitle: "طلع الصباح فالحي",
    discussVote: "ناقشو دابا",
    discussionTitle: "وقت النقاش",
    discussionSubtitle: "اتفقو على شكون غادي تخرجو قبل ما يسالي الوقت.",
    endDiscussion: "سالينا النقاش، دوز للتصويت",
    passToVote: "دور ديال التصويت لـ",
    iAmVoter: "أنا هو {name}",
    voteFor: "{name}، على من غادي تصوت؟",
    noVote: "امتناع عن التصويت",
    judgmentTime: "وقت الحساب",
    votingSubtitle: "شكون بان ليكم فيه الشك؟",
    citizenWin: "الأهالي ربحو! الحي تنقى.",
    mafiaWin: "المافيا سيطرات! كولوش مشى فيها.",
    playAgain: "لعب مرة أخرى",
    save: "حفظ التغييرات",
    news: "أخبار الدرب",
    actionFeedback: {
      KILL: "صفييتها لـ {name} هاد الليلة! 🔪 تهنينا منو.",
      HEAL: "عاونتي {name} باش ما يوقع ليه والو. 💊 بطل!",
      INVESTIGATE: "{name} راه {side}! 🔍 رد بالك منو.",
      BLOCK: "سديتي على {name} هاد الليلة. 🔒 ما غادي يدير والو.",
      INSPECT: "{name} هو {role}! 👁️ كشفنا اللعبة.",
      DIVINE: "{name} هو {role}! 🔮 المستقبل باين."
    },
    sides: {
      MAFIA: "مافيا 🔪",
      CITIZEN: "من الأهالي 🏘️"
    }
  },
  en: {
    title: "The Red Taxi",
    subtitle: "Moroccan Mafia game in Hay Koulouch. Who will survive?",
    start: "Start Game",
    instructions: "Instructions",
    settings: "Settings",
    version: "v1.3.0 • The Red Taxi",
    developedBy: "Developed by El Khass • Hay Koulouch 2026",
    back: "Back",
    languages: "Languages",
    playerSetup: "Who is playing?",
    addPlayer: "Add Player",
    minPlayers: "At least 4 players required",
    nextRoles: "Done, choose roles",
    roleSelection: "Role Selection",
    playersCount: "Players",
    startGame: "Start Game Now",
    passTo: "Pass the phone to",
    clickToSee: "Click to see your role",
    hideRole: "Okay, hide role",
    nightTransition: "Night has fallen",
    nightSubtitle: "Everyone is behind closed doors... The Mafia is active.",
    startNight: "Start Night",
    nightActionOf: "Turn of",
    morningTitle: "Morning has come",
    discussVote: "Discuss and Vote",
    judgmentTime: "Judgment Time",
    votingSubtitle: "Who do you suspect?",
    citizenWin: "Citizens Won!",
    mafiaWin: "Mafia Controlled!",
    playAgain: "Play Again",
    save: "Save Changes",
    news: "Neighborhood News",
    actionFeedback: {
      KILL: "You eliminated {name} tonight! 🔪",
      HEAL: "You protected {name} from harm. 💊",
      INVESTIGATE: "{name} is {side}! 🔍",
      BLOCK: "You blocked {name} tonight. 🔒",
      INSPECT: "{name} is {role}! 👁️",
      DIVINE: "{name} is {role}! 🔮"
    },
    sides: {
      MAFIA: "Mafia 🔪",
      CITIZEN: "Citizen 🏘️"
    }
  },
  fr: {
    title: "Le Taxi Rouge",
    subtitle: "Jeu de Mafia marocaine à Hay Koulouch. Qui survivra ?",
    start: "Commencer",
    instructions: "Instructions",
    settings: "Paramètres",
    version: "v1.3.0 • Le Taxi Rouge",
    developedBy: "Développé par El Khass • Hay Koulouch 2026",
    back: "Retour",
    languages: "Langues",
    playerSetup: "Qui joue ?",
    addPlayer: "Ajouter un joueur",
    minPlayers: "Au moins 4 joueurs requis",
    nextRoles: "Terminé, choisir les rôles",
    roleSelection: "Sélection des rôles",
    playersCount: "Joueurs",
    startGame: "Commencer maintenant",
    passTo: "Passez le téléphone à",
    clickToSee: "Cliquez pour voir votre rôle",
    hideRole: "D'accord, cachez le rôle",
    nightTransition: "La nuit est tombée",
    nightSubtitle: "Tout le monde est enfermé... La Mafia est active.",
    startNight: "Commencer la nuit",
    nightActionOf: "Tour de",
    morningTitle: "Le matin est arrivé",
    discussVote: "Discuter et voter",
    judgmentTime: "L'heure du jugement",
    votingSubtitle: "Qui soupçonnez-vous ?",
    citizenWin: "Les citoyens ont gagné !",
    mafiaWin: "La Mafia a pris le contrôle !",
    playAgain: "Rejouer",
    save: "Enregistrer les modifications",
    news: "Nouvelles du quartier",
    actionFeedback: {
      KILL: "Vous avez éliminé {name} ce soir ! 🔪",
      HEAL: "Vous avez protégé {name}. 💊",
      INVESTIGATE: "{name} est {side} ! 🔍",
      BLOCK: "Vous avez bloqué {name} ce soir. 🔒",
      INSPECT: "{name} est {role} ! 👁️",
      DIVINE: "{name} est {role} ! 🔮"
    },
    sides: {
      MAFIA: "Mafia 🔪",
      CITIZEN: "Citoyen 🏘️"
    }
  },
  es: {
    title: "El Taxi Rojo",
    subtitle: "Juego de Mafia marroquí en Hay Koulouch. ¿Quién sobrevivirá?",
    start: "Empezar",
    instructions: "Instrucciones",
    settings: "Ajustes",
    version: "v1.3.0 • El Taxi Rojo",
    developedBy: "Desarrollado por El Khass • Hay Koulouch 2026",
    back: "Atrás",
    languages: "Idiomas",
    playerSetup: "¿Quién juega?",
    addPlayer: "Añadir jugador",
    minPlayers: "Se requieren al menos 4 jugadores",
    nextRoles: "Hecho, elegir roles",
    roleSelection: "Selección de roles",
    playersCount: "Jugadores",
    startGame: "Empezar ahora",
    passTo: "Pasa el teléfono a",
    clickToSee: "Haz clic para ver tu rol",
    hideRole: "Vale, ocultar rol",
    nightTransition: "Ha caído la noche",
    nightSubtitle: "Todos están a puerta cerrada... La Mafia está activa.",
    startNight: "Empezar noche",
    nightActionOf: "Turno de",
    morningTitle: "Ha llegado la mañana",
    discussVote: "Discutir y votar",
    judgmentTime: "Hora del juicio",
    votingSubtitle: "¿De quién sospechas?",
    citizenWin: "¡Los ciudadanos ganaron!",
    mafiaWin: "¡La Mafia controló!",
    playAgain: "Jugar de nuevo",
    save: "Guardar cambios",
    news: "Noticias del barrio",
    actionFeedback: {
      KILL: "¡Eliminaste a {name} esta noche! 🔪",
      HEAL: "Protegiste a {name}. 💊",
      INVESTIGATE: "¡{name} es {side}! 🔍",
      BLOCK: "Bloqueaste a {name} esta noche. 🔒",
      INSPECT: "¡{name} es {role}! 👁️",
      DIVINE: "¡{name} es {role}! 🔮"
    },
    sides: {
      MAFIA: "Mafia 🔪",
      CITIZEN: "Ciudadano 🏘️"
    }
  },
  tr: {
    title: "Kırmızı Taksi",
    subtitle: "Hay Koulouch'ta Fas Mafya oyunu. Kim hayatta kalacak?",
    start: "Oyuna Başla",
    instructions: "Talimatlar",
    settings: "Ayarlar",
    version: "v1.3.0 • Kırmızı Taksi",
    developedBy: "El Khass tarafından geliştirildi • Hay Koulouch 2026",
    back: "Geri",
    languages: "Diller",
    playerSetup: "Kimler oynuyor?",
    addPlayer: "Oyuncu Ekle",
    minPlayers: "En az 4 oyuncu gerekli",
    nextRoles: "Tamam, rolleri seç",
    roleSelection: "Rol Seçimi",
    playersCount: "Oyuncular",
    startGame: "Şimdi Başla",
    passTo: "Telefonu şuna ver:",
    clickToSee: "Rolünü görmek için tıkla",
    hideRole: "Tamam, rolü gizle",
    nightTransition: "Gece çöktü",
    nightSubtitle: "Herkes kapalı kapılar ardında... Mafya aktif.",
    startNight: "Geceyi Başlat",
    nightActionOf: "Sıra şunda:",
    morningTitle: "Sabah oldu",
    discussVote: "Tartış ve Oy Ver",
    judgmentTime: "Hesap Vakti",
    votingSubtitle: "Kimden şüpheleniyorsun?",
    citizenWin: "Vatandaşlar Kazandı!",
    mafiaWin: "Mafya Kontrolü Ele Geçirdi!",
    playAgain: "Tekrar Oyna",
    save: "Değişiklikleri Kaydet",
    news: "Mahalle Haberleri",
    actionFeedback: {
      KILL: "Bu gece {name} kişisini eledin! 🔪",
      HEAL: "{name} kişisini korudun. 💊",
      INVESTIGATE: "{name} bir {side}! 🔍",
      BLOCK: "Bu gece {name} kişisini engelledin. 🔒",
      INSPECT: "{name} bir {role}! 👁️",
      DIVINE: "{name} bir {role}! 🔮"
    },
    sides: {
      MAFIA: "Mafya 🔪",
      CITIZEN: "Vatandaş 🏘️"
    }
  }
};

// --- Constants ---

const FIXED_BACKGROUND = 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=2070';

const SOUNDS = {
  click: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  night: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  kill: 'https://assets.mixkit.co/active_storage/sfx/2580/2580-preview.mp3',
  win: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
  vote: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'
};

const playSound = (soundKey: keyof typeof SOUNDS) => {
  try {
    const audio = new Audio(SOUNDS[soundKey]);
    audio.volume = soundKey === 'night' ? 0.2 : 0.4;
    audio.play().catch(() => {});
  } catch (e) { console.error(e); }
};

const AVAILABLE_ICONS = ['🦁', '🦅', '🐪', '🐎', '🕌', '🍵', '🚕', '🌶️', '🏺', '🧿'];

const ALL_ROLES: Role[] = [
  { 
    id: 'saffar', 
    name: { ar: 'الصفار', en: 'The Saffar', fr: 'Le Saffar', es: 'El Saffar', tr: 'Saffar' }, 
    side: 'MAFIA', 
    description: { 
      ar: 'القاتل: كل ليلة كينفذ القتل.', 
      en: 'The Killer: Executes a kill every night.', 
      fr: 'Le Tueur : Exécute un meurtre chaque nuit.',
      es: 'El Asesino: Ejecuta un asesinato cada noche.',
      tr: 'Katil: Her gece birini öldürür.'
    }, 
    ability: 'KILL', 
    icon: <Skull className="w-5 h-5" />, 
    maxCount: 3 
  },
  { 
    id: 'zaim', 
    name: { ar: 'الزعيم السي أحمد', en: 'Boss Si Ahmed', fr: 'Chef Si Ahmed', es: 'Jefe Si Ahmed', tr: 'Patron Si Ahmed' }, 
    side: 'MAFIA', 
    description: { 
      ar: 'زعيم المافيا: كايشوف هوية واحد كل ليلة.', 
      en: 'Mafia Boss: Sees someone\'s identity every night.',
      fr: 'Chef de la Mafia : Voit l\'identité de quelqu\'un chaque nuit.',
      es: 'Jefe de la Mafia: Ve la identidad de alguien cada noche.',
      tr: 'Mafya Babası: Her gece birinin kimliğini görür.'
    }, 
    ability: 'INSPECT', 
    icon: <Zap className="w-5 h-5" />, 
    maxCount: 1 
  },
  { 
    id: 'moghriya', 
    name: { ar: 'المغرية', en: 'The Temptress', fr: 'La Tentatrice', es: 'La Tentadora', tr: 'Cazibeli Kadın' }, 
    side: 'MAFIA', 
    description: { 
      ar: 'كتسد على واحد باش ما يستعملش قدرتو.', 
      en: 'The Blocker: Blocks someone from using their ability.',
      fr: 'La Bloqueuse : Empêche quelqu\'un d\'utiliser sa capacité.',
      es: 'La Bloqueadora: Evita que alguien use su habilidad.',
      tr: 'Engelleyici: Birinin yeteneğini kullanmasını engeller.'
    }, 
    ability: 'BLOCK', 
    icon: <Lock className="w-5 h-5" />, 
    maxCount: 1 
  },
  { 
    id: 'mqaddem', 
    name: { ar: 'المقدم الصادق', en: 'The Investigator', fr: 'L\'Enquêteur', es: 'El Investigador', tr: 'Müfettiş' }, 
    side: 'CITIZEN', 
    description: { 
      ar: 'محقق: كيتأكد من هوية واحد (مافيا/أهالي).', 
      en: 'Investigator: Checks if someone is Mafia or Citizen.',
      fr: 'Enquêteur : Vérifie si quelqu\'un est Mafia ou Citoyen.',
      es: 'Investigador: Comprueba si alguien es Mafia o Ciudadano.',
      tr: 'Müfettiş: Birinin Mafya mı yokسا Vatandaş mı olduğunu kontrol eder.'
    }, 
    ability: 'INVESTIGATE', 
    icon: <Search className="w-5 h-5" />, 
    maxCount: 1 
  },
  { 
    id: 'khadouj', 
    name: { ar: 'لالة خدوج', en: 'Dr. Khadouj', fr: 'Dr. Khadouj', es: 'Dra. Khadouj', tr: 'Dr. Khadouj' }, 
    side: 'CITIZEN', 
    description: { 
      ar: 'طبيبة: كتحمي واحد من القتل.', 
      en: 'Doctor: Protects someone from being killed.',
      fr: 'Docteur : Protège quelqu\'un d\'être tué.',
      es: 'Doctor: Protege a alguien de ser asesinado.',
      tr: 'Doktor: Birini öldürülmekten korur.'
    }, 
    ability: 'HEAL', 
    icon: <Heart className="w-5 h-5" />, 
    maxCount: 1 
  },
  { 
    id: 'maliya', 
    name: { ar: 'المالية', en: 'The Fortune Teller', fr: 'La Voyante', es: 'La Vidente', tr: 'Falcı' }, 
    side: 'CITIZEN', 
    description: { 
      ar: 'عرافة: كاتعرف نوع الدور بالضبط.', 
      en: 'Fortune Teller: Knows the exact role of someone.',
      fr: 'Voyante : Connaît le rôle exact de quelqu\'un.',
      es: 'Vidente: Conoce el papel exacto de alguien.',
      tr: 'Falcı: Birinin tam rolünü bilir.'
    }, 
    ability: 'DIVINE', 
    icon: <Eye className="w-5 h-5" />, 
    maxCount: 1 
  },
  { 
    id: 'sheikh', 
    name: { ar: 'الشيخ الطيب', en: 'The Wise Sheikh', fr: 'Le Sage Cheikh', es: 'El Sabio Jeque', tr: 'Bilge Şeyh' }, 
    side: 'CITIZEN', 
    description: { 
      ar: 'حكيم: مرة وحدة ينقذ واحد من الطرد.', 
      en: 'Wise Man: Can save someone from eviction once.',
      fr: 'Le Sage : Peut sauver quelqu\'un de l\'expulsion une fois.',
      es: 'El Sabio: Puede salvar a alguien de la expulsión una vez.',
      tr: 'Bilge Adam: Birini bir kez kovulmaktan kurtarabilir.'
    }, 
    ability: 'SAVE', 
    icon: <Shield className="w-5 h-5" />, 
    maxCount: 1 
  },
  { 
    id: 'citizen', 
    name: { ar: 'أهالي عادي', en: 'Ordinary Citizen', fr: 'Citoyen Ordinaire', es: 'Ciudadano Ordinario', tr: 'Sıradan Vatandaş' }, 
    side: 'CITIZEN', 
    description: { 
      ar: 'أهالي عادي: كيحاول يلقى المافيا.', 
      en: 'Ordinary Citizen: Tries to find the Mafia.',
      fr: 'Citoyen Ordinaire : Essaie de trouver la Mafia.',
      es: 'Ciudadano Ordinario: Intenta encontrar a la Mafia.',
      tr: 'Sıradan Vatandaş: Mafyayı bulmaya çalışır.'
    }, 
    icon: <User className="w-5 h-5" />, 
    maxCount: 10 
  },
];

// --- Components ---

interface MafiaGameProps {
  onExit?: () => void;
  initialDiscussionTime?: number;
}

export default function App({ onExit, initialDiscussionTime }: MafiaGameProps = {}) {
  const [lang, setLang] = useState<Language>('ar');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [phase, setPhase] = useState<GamePhase>('MAIN_MENU');
  const [players, setPlayers] = useState<Player[]>([]);
  const [selectedRoles, setSelectedRoles] = useState<Record<string, number>>({
    saffar: 1,
    mqaddem: 1,
    khadouj: 1,
    citizen: 3
  });
  
  // Settings
  const [discussionTime, setDiscussionTime] = useState(initialDiscussionTime ?? 60);

  // Game State
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [showRole, setShowRole] = useState(false);
  const [isWaitingForPlayer, setIsWaitingForPlayer] = useState(true);
  const [nightActions, setNightActions] = useState<{
    killTarget?: string;
    healTarget?: string;
    investigateTarget?: string;
    blockTarget?: string;
  }>({});
  const [logs, setLogs] = useState<string[]>([]);
  const [winner, setWinner] = useState<RoleSide | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [timer, setTimer] = useState(0);
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [votingPlayerIndex, setVotingPlayerIndex] = useState(0);

  const t = TRANSLATIONS[lang];

  // Timer Logic
  useEffect(() => {
    let interval: any;
    if (phase === 'DAY_DISCUSSION' && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else if (phase === 'DAY_DISCUSSION' && timer === 0) {
      setPhase('DAY_VOTING');
      setVotingPlayerIndex(0);
      setIsWaitingForPlayer(true);
    }
    return () => clearInterval(interval);
  }, [phase, timer]);

  // --- Logic ---

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const addPlayer = () => {
    const id = Math.random().toString(36).substr(2, 9);
    setPlayers([...players, { id, name: `${lang === 'ar' ? 'لاعب' : 'Player'} ${players.length + 1}`, icon: AVAILABLE_ICONS[players.length % AVAILABLE_ICONS.length], isAlive: true }]);
  };

  const removePlayer = (id: string) => {
    setPlayers(players.filter(p => p.id !== id));
  };

  const updatePlayerName = (id: string, name: string) => {
    setPlayers(players.map(p => p.id === id ? { ...p, name } : p));
  };

  const updatePlayerIcon = (id: string, icon: string) => {
    setPlayers(players.map(p => p.id === id ? { ...p, icon } : p));
  };

  const updateRoleCount = (roleId: string, delta: number) => {
    setSelectedRoles(prev => {
      const current = prev[roleId] || 0;
      const role = ALL_ROLES.find(r => r.id === roleId);
      if (!role) return prev;
      const next = Math.max(0, Math.min(role.maxCount, current + delta));
      return { ...prev, [roleId]: next };
    });
  };

  const totalSelectedRoles = (Object.values(selectedRoles) as number[]).reduce((a, b) => a + b, 0);

  const startGame = () => {
    playSound('click');
    // Assign roles randomly
    const rolePool: Role[] = [];
    (Object.entries(selectedRoles) as [string, number][]).forEach(([roleId, count]) => {
      const role = ALL_ROLES.find(r => r.id === roleId);
      if (role) {
        for (let i = 0; i < count; i++) rolePool.push(role);
      }
    });

    // Shuffle role pool
    const shuffledPool = [...rolePool].sort(() => Math.random() - 0.5);
    
    const newPlayers = players.map((p, i) => ({
      ...p,
      role: shuffledPool[i] || ALL_ROLES.find(r => r.id === 'citizen'),
    }));

    setPlayers(newPlayers);
    setCurrentPlayerIndex(0);
    setShowRole(false);
    setPhase('ROLE_DISTRIBUTION');
  };

  const nextRoleDistribution = () => {
    if (currentPlayerIndex < players.length - 1) {
      setCurrentPlayerIndex(prev => prev + 1);
      setShowRole(false);
    } else {
      setPhase('NIGHT_TRANSITION');
      setCurrentPlayerIndex(0);
    }
  };

  const startNight = () => {
    playSound('night');
    setPhase('NIGHT_ACTION');
    setNightActions({});
    setActionFeedback(null);
    setIsWaitingForPlayer(true);
    
    // Start with first alive player (even if no ability, to maintain secrecy)
    let firstIndex = 0;
    while (firstIndex < players.length && !players[firstIndex].isAlive) {
      firstIndex++;
    }

    if (firstIndex < players.length) {
      setCurrentPlayerIndex(firstIndex);
    } else {
      resolveNight();
    }
  };

  const handleNightAction = (targetId: string) => {
    playSound('click');
    const player = players[currentPlayerIndex];
    const target = players.find(p => p.id === targetId);
    if (!target) return;

    const ability = player.role?.ability;
    let feedback = "";
    
    if (ability === 'KILL') {
      setNightActions(prev => ({ ...prev, killTarget: targetId }));
      feedback = t.actionFeedback.KILL.replace('{name}', target.name);
    }
    if (ability === 'HEAL') {
      setNightActions(prev => ({ ...prev, healTarget: targetId }));
      feedback = t.actionFeedback.HEAL.replace('{name}', target.name);
    }
    if (ability === 'INVESTIGATE') {
      feedback = t.actionFeedback.INVESTIGATE
        .replace('{name}', target.name)
        .replace('{side}', t.sides[target.role?.side || 'CITIZEN']);
    }
    if (ability === 'BLOCK') {
      setNightActions(prev => ({ ...prev, blockTarget: targetId }));
      feedback = t.actionFeedback.BLOCK.replace('{name}', target.name);
    }
    if (ability === 'INSPECT') {
      const roleName = typeof target.role?.name === 'string' ? target.role.name : target.role?.name[lang];
      feedback = t.actionFeedback.INSPECT
        .replace('{name}', target.name)
        .replace('{role}', roleName || '');
    }
    if (ability === 'DIVINE') {
      const roleName = typeof target.role?.name === 'string' ? target.role.name : target.role?.name[lang];
      feedback = t.actionFeedback.DIVINE
        .replace('{name}', target.name)
        .replace('{role}', roleName || '');
    }
    if (ability === 'SAVE') {
      feedback = lang === 'ar' ? `حفظتي ${target.name} من الطرد الجاي!` : `Saved ${target.name} from next eviction!`;
    }

    setActionFeedback(feedback || "تمت العملية بنجاح!");
  };

  const nextNightPlayer = () => {
    setActionFeedback(null);
    setIsWaitingForPlayer(true);
    let nextIndex = currentPlayerIndex + 1;
    while (nextIndex < players.length && !players[nextIndex].isAlive) {
      nextIndex++;
    }

    if (nextIndex < players.length) {
      setCurrentPlayerIndex(nextIndex);
    } else {
      resolveNight();
    }
  };

  const [isKillingFX, setIsKillingFX] = useState(false);

  const resolveNight = () => {
    const { killTarget, healTarget } = nightActions;
    let killedId: string | null = null;

    if (killTarget && killTarget !== healTarget) {
      killedId = killTarget;
      playSound('kill');
      setIsKillingFX(true);
      setTimeout(() => setIsKillingFX(false), 1000);
    }

    const newPlayers = players.map(p => p.id === killedId ? { ...p, isAlive: false } : p);
    const killedPlayer = players.find(p => p.id === killedId);
    
    setLogs([
      killedPlayer 
        ? `فهاد الليلة، حي كولوش فاق على خبر حزين... ${killedPlayer.name} لقاوه مقتول!` 
        : "هاد الليلة دازت بسلام، حتى واحد ما تقتل.",
      ...logs
    ]);
    
    setPlayers(newPlayers);
    setPhase('DAY_ANNOUNCEMENT');
    checkGameOver(newPlayers);
  };

  const handleDayVote = (targetId: string) => {
    const newVotes = { ...votes, [targetId]: (votes[targetId] || 0) + 1 };
    setVotes(newVotes);
    
    let nextIndex = votingPlayerIndex + 1;
    while (nextIndex < players.length && !players[nextIndex].isAlive) {
      nextIndex++;
    }

    if (nextIndex < players.length) {
      setVotingPlayerIndex(nextIndex);
      setIsWaitingForPlayer(true);
    } else {
      // Resolve voting
      let maxVotes = 0;
      let evictedId: string | null = null;
      let tie = false;

      (Object.entries(newVotes) as [string, number][]).forEach(([id, count]) => {
        if (count > maxVotes) {
          maxVotes = count;
          evictedId = id;
          tie = false;
        } else if (count === maxVotes) {
          tie = true;
        }
      });

      if (evictedId && !tie) {
        const evicted = players.find(p => p.id === evictedId);
        const roleName = typeof evicted?.role?.name === 'string' ? evicted?.role?.name : evicted?.role?.name[lang];
        setLogs([`طرد ${evicted?.name} (${roleName})`, ...logs]);
        const updatedPlayers = players.map(p => p.id === evictedId ? { ...p, isAlive: false } : p);
        
        playSound('kill');
        setIsKillingFX(true);
        setTimeout(() => setIsKillingFX(false), 1000);
        setPlayers(updatedPlayers);

        // Immediate win if a mafia member is evicted
        if (evicted?.role?.side === 'MAFIA') {
          setWinner('CITIZEN');
          setPhase('GAME_OVER');
          playSound('win');
          return;
        }

        checkGameOver(updatedPlayers);
        if (phase !== 'GAME_OVER') setPhase('NIGHT_TRANSITION');
      } else {
        setLogs(["تعادل فالتصويت، حتى واحد ما خرج.", ...logs]);
        setPhase('NIGHT_TRANSITION');
      }
      setVotes({});
    }
  };

  const checkGameOver = (currentPlayers: Player[]) => {
    const alive = currentPlayers.filter(p => p.isAlive);
    const mafia = alive.filter(p => p.role?.side === 'MAFIA');
    const citizens = alive.filter(p => p.role?.side === 'CITIZEN');

    if (mafia.length === 0) {
      setWinner('CITIZEN');
      setPhase('GAME_OVER');
      playSound('win');
    } else if (mafia.length >= citizens.length) {
      setWinner('MAFIA');
      setPhase('GAME_OVER');
      playSound('win');
    }
  };

  // --- Render Helpers ---

  const currentNightPlayer = players[currentPlayerIndex];

  return (
    <div className={`min-h-screen transition-colors duration-500 font-sans selection:bg-emerald-500/30 overflow-x-hidden relative
      ${theme === 'dark' ? 'bg-[#0a0a0a] text-white' : 'bg-[#f5f5f0] text-stone-900'}`}>
      
      {/* Background with better visibility */}
      <div 
        className={`fixed inset-0 pointer-events-none bg-cover bg-center transition-opacity duration-1000 ${theme === 'dark' ? 'opacity-70' : 'opacity-60'}`}
        style={{ 
          backgroundImage: `url('${FIXED_BACKGROUND}')`,
          backgroundColor: theme === 'dark' ? '#0a0a0a' : '#f5f5f0'
        }}
      >
      </div>
      
      {/* Dynamic Overlay for better readability */}
      <div className={`fixed inset-0 pointer-events-none transition-all duration-500
        ${theme === 'dark' 
          ? 'bg-gradient-to-b from-black/80 via-black/40 to-black/90' 
          : 'bg-gradient-to-b from-white/80 via-white/40 to-white/90'}`}></div>
      
      {/* Vignette effect */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]"></div>
      
      {/* Visual FX Layers */}
      <AnimatePresence>
        {isKillingFX && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-red-600/40 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {phase.includes('NIGHT') && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[5] bg-indigo-900/10 backdrop-blur-[1px] pointer-events-none"
        />
      )}

      <motion.main 
        animate={isKillingFX ? { x: [-10, 10, -5, 5, 0], y: [-5, 5, -2, 2, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="relative max-w-xl mx-auto p-6 min-h-screen flex flex-col z-10"
      >
        
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            {onExit && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onExit}
                aria-label="exit"
                className="p-2 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-colors shadow-lg backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </motion.button>
            )}
            <div className="text-[10px] font-mono uppercase tracking-widest opacity-60 font-bold">{t.version}</div>
          </div>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme} 
            className="p-2 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-colors shadow-lg backdrop-blur-md"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </motion.button>
        </div>

        <AnimatePresence mode="wait">
          
          {/* Main Menu */}
          {phase === 'MAIN_MENU' && (
            <motion.div key="menu" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 bg-red-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-red-600/40 rotate-6 mb-8 border-2 border-white/20">
                <Skull className="text-white w-12 h-12" />
              </div>
              <h1 className="text-5xl font-black tracking-tighter italic uppercase mb-4 drop-shadow-lg">{t.title}</h1>
              <p className="text-sm opacity-80 mb-12 max-w-xs font-medium">{t.subtitle}</p>
              
              <div className="space-y-4 w-full">
                <motion.button 
                  onClick={() => {
                    playSound('click');
                    setPhase('PLAYER_SETUP');
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-5 bg-red-600 hover:bg-red-500 text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-red-600/30 transition-all flex items-center justify-center gap-3 border-b-4 border-red-800"
                >
                  <ArrowRight className="w-5 h-5" />
                  {t.start}
                </motion.button>

                <motion.button 
                  onClick={() => {
                    playSound('click');
                    setPhase('INSTRUCTIONS');
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-white/10 hover:bg-white/20 text-current font-bold uppercase tracking-widest rounded-2xl transition-all backdrop-blur-md border border-white/10"
                >
                  {t.instructions}
                </motion.button>

                <motion.button 
                  onClick={() => {
                    playSound('click');
                    setPhase('SETTINGS');
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-white/10 hover:bg-white/20 text-current font-bold uppercase tracking-widest rounded-2xl transition-all backdrop-blur-md border border-white/10"
                >
                  {t.settings}
                </motion.button>
                
                <div className="pt-12 text-[10px] uppercase tracking-[0.3em] opacity-50 font-black">
                  {t.developedBy}
                </div>
              </div>
            </motion.div>
          )}

          {/* Instructions */}
          {phase === 'INSTRUCTIONS' && (
            <motion.div key="instr" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1 flex flex-col">
              <div className="flex items-center gap-4 mb-8">
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    playSound('click');
                    setPhase('MAIN_MENU');
                  }} 
                  className="p-2 rounded-xl bg-white/10 border border-white/10"
                >
                  <ChevronLeft className="w-6 h-6" />
                </motion.button>
                <h2 className="text-3xl font-black italic uppercase">{t.instructions}</h2>
              </div>
              
              <div className="flex-1 space-y-6 overflow-y-auto pr-2 custom-scrollbar text-sm leading-relaxed opacity-90">
                <section className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md">
                  <h3 className="font-black mb-3 text-emerald-400 uppercase tracking-wider">{lang === 'ar' ? 'كيفاش تلعب؟' : 'How to play?'}</h3>
                  <p>{lang === 'ar' ? 'هاد اللعبة كتلعب بـ "مرر الهاتف". كل واحد كياخد التليفون فاش كيجي دورو.' : 'This game is played by "passing the phone". Everyone takes the phone when it is their turn.'}</p>
                </section>
                <section className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md">
                  <h3 className="font-black mb-3 text-red-400 uppercase tracking-wider">{lang === 'ar' ? 'الليل' : 'Night'}</h3>
                  <p>{lang === 'ar' ? 'المافيا كتختار شكون تقتل. الأدوار الخاصة (طبيب، محقق...) كيستعملو قدراتهم.' : 'The Mafia chooses who to kill. Special roles (Doctor, Investigator...) use their abilities.'}</p>
                </section>
                <section className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md">
                  <h3 className="font-black mb-3 text-orange-400 uppercase tracking-wider">{lang === 'ar' ? 'النهار' : 'Day'}</h3>
                  <p>{lang === 'ar' ? 'الكل كيتجمع وكيتناقش شكون بان ليه فيه الشك. فالاخير كتصوتو على واحد يخرج من الحي.' : 'Everyone gathers and discusses who they suspect. Finally, you vote for someone to be evicted from the neighborhood.'}</p>
                </section>
              </div>
            </motion.div>
          )}

          {/* Settings */}
          {phase === 'SETTINGS' && (
            <motion.div key="settings" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1 flex flex-col">
              <div className="flex items-center gap-4 mb-8">
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    playSound('click');
                    setPhase('MAIN_MENU');
                  }} 
                  className="p-2 rounded-xl bg-white/10 border border-white/10"
                >
                  <ChevronLeft className="w-6 h-6" />
                </motion.button>
                <h2 className="text-3xl font-black italic uppercase">{t.settings}</h2>
              </div>

              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest opacity-50">
                    <Globe className="w-4 h-4" />
                    {t.languages}
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      { id: 'ar', name: 'العربية (الدارجة المغربية)' },
                      { id: 'en', name: 'English' },
                      { id: 'fr', name: 'Français' },
                      { id: 'es', name: 'Español' },
                      { id: 'tr', name: 'Türkçe' }
                    ].map(l => (
                      <motion.button 
                        key={l.id}
                        whileHover={{ scale: 1.02, x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          playSound('click');
                          setLang(l.id as Language);
                        }}
                        className={`w-full py-4 px-6 rounded-2xl font-bold flex justify-between items-center transition-all
                          ${lang === l.id ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' : 'bg-white/5 border border-white/10 opacity-60'}`}
                      >
                        {l.name}
                        {lang === l.id && <Check className="w-5 h-5" />}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest opacity-50">
                    <Zap className="w-4 h-4" />
                    {lang === 'ar' ? 'مؤقت النقاش (ثواني)' : 'Discussion Timer (seconds)'}
                  </div>
                  <div className="flex items-center gap-4">
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => {
                        playSound('click');
                        setDiscussionTime(Math.max(10, discussionTime - 10));
                      }} 
                      className="p-3 bg-white/5 rounded-xl"
                    >
                      <Minus />
                    </motion.button>
                    <div className="flex-1 text-center font-black text-2xl">{discussionTime}s</div>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => {
                        playSound('click');
                        setDiscussionTime(discussionTime + 10);
                      }} 
                      className="p-3 bg-white/5 rounded-xl"
                    >
                      <Plus />
                    </motion.button>
                  </div>
                </div>

                <div className="pt-4"></div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    playSound('click');
                    setPhase('MAIN_MENU');
                  }}
                  className="w-full py-5 bg-emerald-600 text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-emerald-600/20 flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  {t.save}
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Player Setup */}
          {phase === 'PLAYER_SETUP' && (
            <motion.div key="setup" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1 flex flex-col">
              <h2 className="text-3xl font-black italic uppercase mb-6">شكون اللي حاضر؟</h2>
              
              <div className="flex-1 space-y-3 overflow-y-auto max-h-[60vh] pr-2 custom-scrollbar">
                {players.map((p, i) => (
                  <div key={p.id} className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-2xl">
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => {
                        playSound('click');
                        const nextIcon = AVAILABLE_ICONS[(AVAILABLE_ICONS.indexOf(p.icon) + 1) % AVAILABLE_ICONS.length];
                        updatePlayerIcon(p.id, nextIcon);
                      }}
                      className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-2xl"
                    >
                      {p.icon}
                    </motion.button>
                    <input 
                      value={p.name}
                      onChange={(e) => updatePlayerName(p.id, e.target.value)}
                      className="flex-1 bg-transparent border-none focus:ring-0 font-bold placeholder:opacity-20"
                      placeholder={lang === 'ar' ? 'سمية اللاعب...' : 'Player name...'}
                    />
                    <motion.button 
                      whileHover={{ scale: 1.2, color: '#ef4444' }}
                      whileTap={{ scale: 0.8 }}
                      onClick={() => {
                        playSound('click');
                        removePlayer(p.id);
                      }} 
                      className="p-2 text-red-500/50 hover:text-red-500"
                    >
                      <X className="w-5 h-5" />
                    </motion.button>
                  </div>
                ))}
                
                {players.length < 13 && (
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      playSound('click');
                      addPlayer();
                    }}
                    className="w-full py-4 border-2 border-dashed border-white/10 rounded-2xl flex items-center justify-center gap-2 opacity-50 hover:opacity-100 transition-opacity"
                  >
                    <UserPlus className="w-5 h-5" />
                    زيد لاعب آخر
                  </motion.button>
                )}
              </div>

              <div className="mt-8 space-y-4">
                <div className="text-center text-xs opacity-40">خاص يكونو 4 داللاعبين على الأقل</div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={players.length < 4}
                  onClick={() => {
                    playSound('click');
                    setPhase('ROLE_SELECTION');
                  }}
                  className="w-full py-5 bg-white text-black font-black uppercase tracking-widest rounded-2xl disabled:opacity-20 transition-all border-b-4 border-stone-300"
                >
                  تم، دوز للأدوار
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Role Selection */}
          {phase === 'ROLE_SELECTION' && (
            <motion.div key="roles" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-1 flex flex-col">
              <div className="flex justify-between items-end mb-6">
                <h2 className="text-3xl font-black italic uppercase">توزيع الأدوار</h2>
                <div className={`text-xs font-bold ${totalSelectedRoles === players.length ? 'text-emerald-500' : 'text-red-500'}`}>
                  {totalSelectedRoles} / {players.length} لاعب
                </div>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto max-h-[60vh] pr-2 custom-scrollbar">
                {ALL_ROLES.map(role => (
                  <div key={role.id} className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${role.side === 'MAFIA' ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                      {role.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-sm">{typeof role.name === 'string' ? role.name : role.name[lang]}</div>
                      <div className="text-[10px] opacity-60 font-black uppercase tracking-tighter">{role.side === 'MAFIA' ? t.sides.MAFIA : t.sides.CITIZEN}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                          playSound('click');
                          updateRoleCount(role.id, -1);
                        }} 
                        className="p-1 bg-white/5 rounded-lg hover:bg-white/10"
                      >
                        <Minus className="w-4 h-4" />
                      </motion.button>
                      <span className="w-4 text-center font-bold">{selectedRoles[role.id] || 0}</span>
                      <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                          playSound('click');
                          updateRoleCount(role.id, 1);
                        }} 
                        className="p-1 bg-white/5 rounded-lg hover:bg-white/10"
                      >
                        <Plus className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={totalSelectedRoles !== players.length}
                  onClick={startGame}
                  className="w-full py-5 bg-emerald-600 text-white font-black uppercase tracking-widest rounded-2xl disabled:opacity-20 transition-all border-b-4 border-emerald-800"
                >
                  بدا اللعبة دابا
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Role Distribution */}
          {phase === 'ROLE_DISTRIBUTION' && (
            <motion.div key="dist" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col items-center justify-center text-center">
              <h2 className="text-sm uppercase tracking-widest opacity-40 mb-8">عطي التليفون لـ</h2>
              <div className="text-5xl font-black italic uppercase mb-12">{players[currentPlayerIndex].name}</div>
              
              {!showRole ? (
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    playSound('click');
                    setShowRole(true);
                  }}
                  className="w-full py-12 bg-white/5 border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center gap-4 hover:bg-white/10 transition-colors"
                >
                  <Eye className="w-12 h-12 opacity-20" />
                  <span className="font-bold">كليكي باش تشوف دورك</span>
                </motion.button>
              ) : (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full p-8 bg-white/5 border border-white/20 rounded-3xl">
                  <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center ${players[currentPlayerIndex].role?.side === 'MAFIA' ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                    {players[currentPlayerIndex].role?.icon}
                  </div>
                  <h3 className="text-3xl font-black italic uppercase mb-2">{typeof players[currentPlayerIndex].role?.name === 'string' ? players[currentPlayerIndex].role?.name : players[currentPlayerIndex].role?.name[lang]}</h3>
                  <p className="text-sm opacity-80 mb-8 font-medium leading-relaxed">{typeof players[currentPlayerIndex].role?.description === 'string' ? players[currentPlayerIndex].role?.description : players[currentPlayerIndex].role?.description[lang]}</p>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      playSound('click');
                      nextRoleDistribution();
                    }}
                    className="w-full py-4 bg-white text-black font-bold rounded-xl"
                  >
                    صافي، خبي الدور
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Night Transition */}
          {phase === 'NIGHT_TRANSITION' && (
            <motion.div key="night-trans" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-32 h-32 bg-indigo-600/20 text-indigo-400 rounded-full flex items-center justify-center mb-8 border border-indigo-500/30 animate-pulse">
                <Moon className="w-16 h-16" />
              </div>
              <h2 className="text-4xl font-black italic uppercase mb-4">الليل طاح</h2>
              <p className="text-sm opacity-60 mb-12">الكل ساد عليه بابو... المافيا دابا خدامة.</p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startNight}
                className="px-12 py-5 bg-indigo-600 text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-indigo-600/20"
              >
                بدا الليل
              </motion.button>
            </motion.div>
          )}

          {/* Night Action */}
          {phase === 'NIGHT_ACTION' && (
            <motion.div key="night-action" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col">
              {isWaitingForPlayer ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                  <h2 className="text-sm uppercase tracking-widest opacity-40 mb-8">عطي التليفون لـ</h2>
                  <div className="text-5xl font-black italic uppercase mb-12">{currentNightPlayer.name}</div>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      playSound('click');
                      setIsWaitingForPlayer(false);
                    }}
                    className="w-full py-8 bg-indigo-600 text-white font-black uppercase tracking-widest rounded-3xl shadow-xl shadow-indigo-600/20"
                  >
                    أنا هو {currentNightPlayer.name}
                  </motion.button>
                </div>
              ) : (
                <>
                  <div className="text-center mb-8">
                    <h2 className="text-sm uppercase tracking-widest opacity-40 mb-2">دور ديال</h2>
                    <div className="text-3xl font-black italic uppercase drop-shadow-md">{currentNightPlayer.name}</div>
                    <div className="text-xs text-indigo-400 font-black mt-1 uppercase tracking-widest">({typeof currentNightPlayer.role?.name === 'string' ? currentNightPlayer.role?.name : currentNightPlayer.role?.name[lang]})</div>
                  </div>

                  <div className="p-6 bg-indigo-500/10 border border-indigo-500/20 rounded-3xl text-center mb-8 backdrop-blur-md">
                    <p className="text-sm leading-relaxed font-medium opacity-90">{typeof currentNightPlayer.role?.description === 'string' ? currentNightPlayer.role?.description : currentNightPlayer.role?.description[lang]}</p>
                  </div>

                  {actionFeedback ? (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex-1 flex flex-col items-center justify-center text-center space-y-8">
                      <div className="p-8 bg-emerald-500/10 border border-emerald-500/30 rounded-3xl w-full backdrop-blur-md">
                        <p className="text-xl font-black italic text-emerald-400">{actionFeedback}</p>
                      </div>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          playSound('click');
                          nextNightPlayer();
                        }}
                        className="w-full py-5 bg-white text-black font-black uppercase tracking-widest rounded-2xl shadow-xl"
                      >
                        {t.hideRole}
                      </motion.button>
                    </motion.div>
                  ) : (
                    <div className="flex-1 flex flex-col">
                      {currentNightPlayer.role?.ability ? (
                        <div className="space-y-3 overflow-y-auto max-h-[40vh] pr-2 custom-scrollbar">
                          {players.filter(p => p.isAlive && p.id !== currentNightPlayer.id).map(p => (
                            <motion.button 
                              key={p.id}
                              whileHover={{ x: 10, backgroundColor: 'rgba(255,255,255,0.1)' }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => handleNightAction(p.id)}
                              className="w-full flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl transition-colors backdrop-blur-sm group"
                            >
                              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform">{p.icon}</div>
                              <div className="font-black uppercase tracking-tight">{p.name}</div>
                            </motion.button>
                          ))}
                        </div>
                      ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8">
                          <p className="opacity-60 italic">ما عندك حتى قدرة هاد الليلة، غير تفرج...</p>
                          <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {
                              playSound('click');
                              nextNightPlayer();
                            }}
                            className="w-full py-5 bg-white text-black font-black uppercase tracking-widest rounded-2xl shadow-xl"
                          >
                            صافي، دوز
                          </motion.button>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </motion.div>
          )}

          {/* Day Announcement */}
          {phase === 'DAY_ANNOUNCEMENT' && (
            <motion.div key="day-ann" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-32 h-32 bg-orange-500/20 text-orange-400 rounded-full flex items-center justify-center mb-8 border border-orange-500/30">
                <Sun className="w-16 h-16" />
              </div>
              <h2 className="text-4xl font-black italic uppercase mb-8">{t.morningTitle}</h2>
              <div className="p-8 bg-white/5 border border-white/10 rounded-3xl mb-12 w-full backdrop-blur-md">
                <p className="text-lg leading-relaxed italic font-bold">"{logs[0]}"</p>
              </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  playSound('click');
                  setPhase('DAY_DISCUSSION');
                  setTimer(discussionTime);
                }}
                className="w-full py-5 bg-orange-600 text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-orange-600/30"
              >
                {t.discussVote}
              </motion.button>
            </motion.div>
          )}

          {/* Day Discussion */}
          {phase === 'DAY_DISCUSSION' && (
            <motion.div key="day-disc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-28 h-28 rounded-full border-4 border-orange-500/20 flex items-center justify-center mb-8 relative">
                <div className="text-4xl font-black italic text-orange-500">{timer}</div>
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle 
                    cx="56" cy="56" r="52" 
                    fill="none" stroke="currentColor" strokeWidth="4"
                    className="text-orange-500"
                    strokeDasharray={327}
                    strokeDashoffset={327 - (327 * timer) / discussionTime}
                    style={{ transition: 'stroke-dashoffset 1s linear' }}
                  />
                </svg>
              </div>
              <h2 className="text-3xl font-black italic uppercase mb-4">ناقشو دابا</h2>
              <p className="text-sm opacity-60 mb-12">اتفقو على شكون غادي تخرجو قبل ما يسالي الوقت.</p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  playSound('click');
                  setPhase('DAY_VOTING');
                  setVotingPlayerIndex(0);
                  setIsWaitingForPlayer(true);
                }}
                className="w-full py-5 bg-white/10 border border-white/20 text-white font-black uppercase tracking-widest rounded-2xl shadow-xl"
              >
                سالينا النقاش، دوز للتصويت
              </motion.button>
            </motion.div>
          )}

          {/* Day Voting */}
          {phase === 'DAY_VOTING' && (
            <motion.div key="day-vote" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col">
              {isWaitingForPlayer ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                  <h2 className="text-sm uppercase tracking-widest opacity-40 mb-8">دور ديال التصويت لـ</h2>
                  <div className="text-5xl font-black italic uppercase mb-12">{players[votingPlayerIndex].name}</div>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      playSound('click');
                      setIsWaitingForPlayer(false);
                    }}
                    className="w-full py-8 bg-orange-600 text-white font-black uppercase tracking-widest rounded-3xl shadow-xl shadow-orange-600/20"
                  >
                    أنا هو {players[votingPlayerIndex].name}
                  </motion.button>
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-black italic uppercase mb-6 text-center">وقت الحساب</h2>
                  <p className="text-center text-sm opacity-40 mb-8">{players[votingPlayerIndex].name}، على من غادي تصوت؟</p>

                  <div className="flex-1 space-y-3 overflow-y-auto max-h-[60vh] pr-2 custom-scrollbar">
                    {players.filter(p => p.isAlive && p.id !== players[votingPlayerIndex].id).map(p => (
                      <motion.button 
                        key={p.id}
                        whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.1)' }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          playSound('vote');
                          handleDayVote(p.id);
                        }}
                        className="w-full flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl transition-colors"
                      >
                        <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-xl">{p.icon}</div>
                        <div className="font-bold flex-1 text-left">{p.name}</div>
                        <Vote className="w-5 h-5 opacity-20" />
                      </motion.button>
                    ))}
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        playSound('click');
                        handleDayVote('none');
                      }}
                      className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl italic opacity-60"
                    >
                      امتناع عن التصويت
                    </motion.button>
                  </div>
                </>
              )}
            </motion.div>
          )}

           {/* Game Over */}
           {phase === 'GAME_OVER' && (
             <motion.div 
               key="over" 
               initial={{ scale: 0.9, opacity: 0 }} 
               animate={{ scale: 1, opacity: 1 }} 
               className="flex-1 flex flex-col items-center justify-center text-center py-12"
             >
               <motion.div 
                 animate={{ rotate: [12, -12, 12], scale: [1, 1.1, 1] }}
                 transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                 className={`w-32 h-32 rounded-3xl flex items-center justify-center mb-8 shadow-2xl
                   ${winner === 'CITIZEN' ? 'bg-emerald-500 shadow-emerald-500/40' : 'bg-red-600 shadow-red-600/40'}`}
               >
                 {winner === 'CITIZEN' ? <Check className="w-16 h-16 text-white" /> : <Skull className="w-16 h-16 text-white" />}
               </motion.div>
               
               <motion.h2 
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 0.2 }}
                 className="text-5xl font-black italic uppercase mb-4"
               >
                 {winner === 'CITIZEN' ? 'الأهالي ربحو!' : 'المافيا سيطرات!'}
               </motion.h2>

               <motion.p 
                 initial={{ y: 20, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ delay: 0.4 }}
                 className="text-lg font-bold opacity-80 mb-12 max-w-xs leading-tight"
               >
                 {winner === 'CITIZEN' 
                   ? 'حي كولوش رجع ليه الأمان. المافيا تصفات والعدالة خدات مجراها.' 
                   : 'حي كولوش ولا تحت رحمة المافيا. الظلام غادي يطول هاد المرة.'}
               </motion.p>
               
               <motion.button 
                 onClick={() => window.location.reload()}
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 className="w-full py-6 bg-white text-black font-black uppercase tracking-widest rounded-2xl shadow-2xl hover:bg-stone-100 transition-colors"
               >
                 لعب مرة أخرى
               </motion.button>
             </motion.div>
           )}

        </AnimatePresence>

        {/* Footer Logs (Only during game) */}
        {['DAY_ANNOUNCEMENT', 'DAY_VOTING', 'NIGHT_TRANSITION'].includes(phase) && (
          <footer className="mt-8 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2 mb-3 text-[10px] uppercase tracking-widest font-black opacity-50">
              <MessageSquare className="w-3 h-3" />
              {t.news}
            </div>
            <div className="space-y-2 max-h-24 overflow-y-auto pr-2 custom-scrollbar">
              {logs.map((log, i) => (
                <p key={i} className={`text-[10px] leading-relaxed font-bold ${i === 0 ? 'opacity-100' : 'opacity-40'}`}>
                  {log}
                </p>
              ))}
            </div>
          </footer>
        )}

      </motion.main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}
