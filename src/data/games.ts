export type CategoryId = 'group' | 'brain' | 'funny' | 'family' | 'challenge';

export interface Category {
  id: CategoryId;
  label: string;
  color: string; // tailwind bg class
  emoji: string;
}

export interface Game {
  id: string;
  en: string;
  ar: string;
  duration: [number, number];
  players: [number, number];
  difficulty: 'سهل' | 'متوسط' | 'صعب';
  categories: CategoryId[];
  description: string;
  rules: string[];
  playable?: boolean;
  featured?: boolean;
}

export interface ResumeEntry {
  gameId: string;
  progress: number;
}

export const CATEGORIES: Category[] = [
  { id: 'group', label: 'ألعاب جماعية', color: 'bg-neon', emoji: '👥' },
  { id: 'brain', label: 'ذكاء', color: 'bg-teal', emoji: '🧠' },
  { id: 'funny', label: 'ألعاب مضحكة', color: 'bg-volt', emoji: '😂' },
  { id: 'family', label: 'ألعاب عائلية', color: 'bg-pink-400', emoji: '🏠' },
  { id: 'challenge', label: 'تحديات', color: 'bg-sky-400', emoji: '🔥' },
];

export const GAMES: Game[] = [
  {
    id: 'mafia',
    en: 'Mafia',
    ar: 'مافيا',
    duration: [20, 40],
    players: [6, 16],
    difficulty: 'متوسط',
    categories: ['group', 'brain'],
    featured: true,
    playable: true,
    description:
      'لعبة استنتاج اجتماعي تدور بين فريقين: المافيا التي تعمل في الخفاء لتصفية سكان المدينة واحداً تلو الآخر، والمواطنين الأبرياء الذين يحاولون كشف هوية المافيا عبر النقاش والتصويت قبل فوات الأوان. الكذب، الشك، والتحالفات هي سلاحك الوحيد.',
    rules: [
      'توزيع الأدوار على اللاعبين سراً.',
      'يغلق الجميع أعينهم ويبدأ الليل.',
      'تستيقظ المافيا لتختار ضحية.',
      'يستيقظ الجميع ويبدأ النهار والنقاش والتصويت.',
    ],
  },
  {
    id: 'sherlock',
    en: 'Sherlock',
    ar: 'شرلوك',
    duration: [15, 30],
    players: [2, 6],
    difficulty: 'صعب',
    categories: ['brain', 'group'],
    featured: true,
    description:
      'حلّ الجرائم الغامضة بالاستنتاج المنطقي. تحصل على أدلة متفرقة وشهادات متناقضة، وعليك أن تربط الخيوط لتكشف الجاني قبل بقية المحققين.',
    rules: [
      'يقرأ الراوي ملف القضية على الجميع.',
      'يطرح المحققون أسئلة يجيب عنها الراوي بنعم أو لا.',
      'يجمع كل محقق أدلته سراً.',
      'أول من يكشف الجاني والدافع والأداة يفوز.',
    ],
  },
  {
    id: 'cult',
    en: 'The Cult',
    ar: 'الطائفة',
    duration: [20, 45],
    players: [5, 12],
    difficulty: 'متوسط',
    categories: ['group', 'brain'],
    featured: true,
    description:
      'طائفة سرية تنمو في الظلام وتحاول تجنيد الجميع. كل ليلة يضم زعيم الطائفة عضواً جديداً، بينما يحاول المحقق وقف انتشارها.',
    rules: [
      'يُختار زعيم الطائفة سراً.',
      'كل ليلة يجنّد الزعيم لاعباً جديداً.',
      'المحقق يفحص لاعباً واحداً كل ليلة.',
      'الطائفة تفوز إذا انضم الجميع إليها.',
    ],
  },
  {
    id: 'ludo',
    en: 'Ludo',
    ar: 'لودو',
    duration: [15, 30],
    players: [2, 4],
    difficulty: 'سهل',
    categories: ['family', 'funny'],
    featured: true,
    description:
      'اللعبة الكلاسيكية للعائلة. ارمِ النرد، حرّك قطعك حول اللوحة، اطرد خصومك وأوصل قطعك الأربع إلى البيت أولاً.',
    rules: [
      'يحتاج كل لاعب إلى رقم 6 لإخراج قطعة.',
      'تتحرك القطع بعدد نقاط النرد.',
      'الوقوف على قطعة الخصم يعيدها للبداية.',
      'أول من يوصل قطعه الأربع يفوز.',
    ],
  },
  {
    id: 'guess-number',
    en: 'Guess Number',
    ar: 'خمن الرقم',
    duration: [5, 15],
    players: [2, 8],
    difficulty: 'سهل',
    categories: ['brain', 'family'],
    featured: true,
    description:
      'رقم سري بين 1 و 100. كل تخمين يقرّبك أو يبعدك، ومن يصل إليه بأقل عدد من المحاولات يفوز.',
    rules: [
      'يختار الحكم رقماً سرياً.',
      'يخمّن اللاعبون بالدور.',
      'يجيب الحكم: أكبر أو أصغر.',
      'من يصيب الرقم يفوز بالجولة.',
    ],
  },
  {
    id: 'team-explain',
    en: 'Team Explain',
    ar: 'شرح الفريق',
    duration: [20, 40],
    players: [4, 12],
    difficulty: 'سهل',
    categories: ['group', 'funny', 'family'],
    featured: true,
    description:
      'اشرح الكلمة لفريقك بدون نطقها أو نطق الكلمات الممنوعة. سرعة بديهة وضحك مضمون.',
    rules: [
      'يُقسَّم اللاعبون إلى فريقين.',
      'يسحب لاعب بطاقة ويشرحها لفريقه.',
      'ممنوع نطق الكلمة أو الكلمات المحظورة.',
      'كل كلمة صحيحة خلال 60 ثانية = نقطة.',
    ],
  },
  {
    id: 'spy',
    en: 'Spy',
    ar: 'الجاسوس',
    duration: [10, 20],
    players: [3, 10],
    difficulty: 'متوسط',
    categories: ['group', 'brain'],
    featured: true,
    description:
      'الجميع يعرف المكان السري إلا الجاسوس. اطرحوا أسئلة ذكية لكشفه، لكن احذروا أن يخمّن المكان قبلكم.',
    rules: [
      'يرى كل لاعب المكان إلا الجاسوس.',
      'يطرح اللاعبون أسئلة على بعضهم.',
      'عند انتهاء الوقت يصوّت الجميع على الجاسوس.',
      'الجاسوس يفوز إذا خمّن المكان.',
    ],
  },
  {
    id: 'charades',
    en: 'Charades',
    ar: 'تمثيل',
    duration: [15, 30],
    players: [4, 12],
    difficulty: 'سهل',
    categories: ['funny', 'family', 'group'],
    featured: true,
    description:
      'مثّل الكلمة بجسدك فقط، بدون كلام ولا أصوات. فريقك يخمّن قبل نهاية الوقت.',
    rules: [
      'يسحب اللاعب بطاقة سرية.',
      'يمثّل الكلمة بدون كلام.',
      'يخمّن فريقه خلال 90 ثانية.',
      'الفريق الأعلى نقاطاً يفوز.',
    ],
  },
  {
    id: 'truth-or-dare',
    en: 'Truth or Dare',
    ar: 'الحقيقة أو الجرأة',
    duration: [15, 45],
    players: [2, 12],
    difficulty: 'سهل',
    categories: ['challenge', 'funny', 'group'],
    featured: true,
    description:
      'دوّر الزجاجة واختر: تعترف بالحقيقة أو تنفّذ تحدياً جريئاً. لعبة السهرات الأولى.',
    rules: [
      'يدوّر لاعب الزجاجة.',
      'من تشير إليه يختار حقيقة أو جرأة.',
      'ينفّذ التحدي أو يجيب بصدق.',
      'من يرفض يخسر نقطة.',
    ],
  },
];

export const RESUME: ResumeEntry[] = [
  { gameId: 'mafia', progress: 60 },
  { gameId: 'ludo', progress: 25 },
  { gameId: 'guess-number', progress: 80 },
  { gameId: 'sherlock', progress: 40 },
];

export const getGame = (id: string) => GAMES.find(g => g.id === id)!;
