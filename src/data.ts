export interface MusicGenre {
  id: string;
  name: string;
  englishTag: string;
  description: string;
  icon: string;
}

export interface Instrument {
  id: string;
  name: string;
  englishTag: string;
  description: string;
  icon: string;
}

export interface Mood {
  id: string;
  name: string;
  englishTag: string;
  description: string;
  icon: string;
}

export interface VocalType {
  id: string;
  name: string;
  englishTag: string;
  description: string;
  icon: string;
}

export interface TempoSetting {
  id: string;
  name: string;
  englishTag: string;
  description: string;
}

export interface SongStructure {
  id: string;
  name: string;
  englishTag: string;
  description: string;
}

export interface PredefinedInspiration {
  category: 'songs' | 'acapella' | 'soundtrack' | 'ads';
  title: string;
  genre: string;
  instruments: string;
  mood: string;
  tempo: string;
  story: string;
  samplePrompt: string;
  lyricsSnippet: string;
}

export const GENRES: MusicGenre[] = [
  { id: 'tarab', name: 'طرب كلاسيكي', englishTag: 'classical arabic tarab', description: 'مقامات شرقية كلاسيكية دافئة مع آلات حية', icon: '🎻' },
  { id: 'shaabi', name: 'شعبي مصري / مهرجانات', englishTag: 'egyptian shaabi, electro mahraganat, heavy darbuka', description: 'إيقاع سريع صاخب، طبول إلكترونية ومكس شعبي قوي', icon: '🎛️' },
  { id: 'khaleeji', name: 'خليجي / شيلات', englishTag: 'khaleeji pop, traditional gulf rhythm, heavy clap percussion', description: 'إيقاعات خليجية مميزة مع دفوف وتصفيق رصين', icon: '🥁' },
  { id: 'rap', name: 'راب / تراب عربي', englishTag: 'arabic trap, drill beat, heavy 808 bass, dark synth', description: 'موسيقى راب حديثة بإيقاعات تراب قوية وباس ممتد', icon: '🎤' },
  { id: 'cinematic', name: 'موسيقى تصويرية', englishTag: 'epic cinematic orchestra, dramatic film score, arabic fusion', description: 'أوركسترا ضخمة مع دمج آلات شرقية للمشاهد الحماسية', icon: '🎬' },
  { id: 'acapella', name: 'أكابيلا (أصوات بشرية فقط)', englishTag: 'strictly pure acapella, vocal harmony, vocal soundscapes, multi-layered background choir, finger snaps, beatboxing, hums, strictly no instruments, no music, vocal-only', description: 'أصوات بشرية نقية وتناغمات كورال دافئة بدون أي آلات موسيقية نهائياً', icon: '🗣️' },
  { id: 'pop', name: 'بوب عربي حديث', englishTag: 'modern arabic pop, synthpop, upbeat dance beat', description: 'نمط معاصر، إيقاعات راقصة وسهلة الحفظ', icon: '✨' },
  { id: 'lofi', name: 'لو-فاي هادئ', englishTag: 'lofi hip hop, dusty beats, cozy arabic oud chords, warm vinyl hiss', description: 'أجواء مريحة وهادئة مع نغمات عود عتيقة للاسترخاء', icon: '☕' },
];

export const INSTRUMENTS: Instrument[] = [
  { id: 'oud', name: 'العود العربي', englishTag: 'arabic oud', description: 'سلطان الآلات الشرقية بنغماته الدافئة الشجية', icon: '🎸' },
  { id: 'qanun', name: 'القانون الشرقي', englishTag: 'traditional oriental qanun', description: 'آلة وترية غنية تغطي مساحات نغمية واسعة ومبهرة', icon: '📐' },
  { id: 'nay', name: 'الناي الشجي', englishTag: 'arabic nay, breathy traditional flute', description: 'آلة نفخ خشبية ذات طابع روحي وجداني وعميق', icon: '🪵' },
  { id: 'violins', name: 'الكمنجات الشرقية', englishTag: 'arabic violin ensemble, passionate strings', description: 'مجموعة كمنجات تعزف بروح ربع التون الشرقي الأصيل', icon: '🎻' },
  { id: 'darbuka', name: 'الدربكة والإيقاع', englishTag: 'darbuka, heavy oriental percussion, darbakah riq', description: 'ضبط الإيقاعات الحية والدقات المتقاطعة الساخنة', icon: '🪘' },
  { id: 'synth', name: 'السنثسيزر الحديث', englishTag: 'modern electronic synthesizer, cyberpunk retro lead synth', description: 'أصوات إلكترونية معاصرة وتأثيرات المستقبل المدهشة', icon: '🎹' },
  { id: 'guitar', name: 'الجيتار الكهربائي', englishTag: 'electric guitar with delay, ambient rock lead guitar', description: 'عزف وترى بنمط غربي مدمج أو مكس روك حديث', icon: '🎸' },
  { id: 'piano', name: 'البيانو الدافئ', englishTag: 'warm acoustic piano, melancholic soft piano chords', description: 'نغمات كلاسيكية دافئة لبناء أساس هارموني رائع ومؤثر', icon: '🎹' },
  { id: 'rababa', name: 'الربابة التراثية', englishTag: 'traditional rababa, ancient bedouin string instrument', description: 'آلة وترية شعبية تراثية ذات صوت بدوي شجي ومميز', icon: '🎻' },
  { id: 'mizmar', name: 'المزمار البلدي', englishTag: 'egyptian traditional mizmar, loud high-pitched reed', description: 'آلة نفخ حماسية صاخبة ومحبوبة في الفلكلور الشعبي', icon: '🎺' },
  { id: 'buzuq', name: 'البزق الموسيقي', englishTag: 'bright metallic buzuku, arabic buzuq', description: 'آلة وترية من عائلة العود تتميز برنين معدني ساطع وجميل', icon: '🎸' },
  { id: 'kawala', name: 'الكولا الروحانية', englishTag: 'kawala flute, spiritual breathy woodwind', description: 'آلة نفخ شرقية دافئة وروحانية تتميز ببحتها الرائعة', icon: '🪵' },
  { id: 'daf_riqq', name: 'الدف والمظهر والرق', englishTag: 'daf drum, oriental frame drum, traditional riqq tambourine', description: 'إيقاعات كلاسيكية تمنح الطابع الطربي والوقار الموسيقي', icon: '🥁' },
  { id: 'saxophone', name: 'الساكسفون الشجي', englishTag: 'expressive brass saxophone, deep jazzy wind instrument', description: 'نغمات نحاسية دافئة تناسب الجاز الطربي والموسيقى الهادئة', icon: '🎷' },
  { id: 'cello', name: 'التشيللو الحزين', englishTag: 'deep melancholic solo cello, orchestral string', description: 'آلة وترية ضخمة تمنح عمقاً درامياً وحزناً غامراً للمقطوعة', icon: '🎻' },
  { id: 'flamenco_guitar', name: 'جيتار الفلامنكو', englishTag: 'acoustic flamenco guitar, fast nylon-string Spanish plucks', description: 'إثارة إسبانية دافئة بروح فلامنكو كلاسيكية مبدعة', icon: '🎸' },
  { id: 'bass_guitar', name: 'الباص جيتار الثقيل', englishTag: 'heavy deep electric bass guitar, fat basslines', description: 'تأسيس ثقيل للترددات المنخفضة وضبط هارموني متين', icon: '🎸' },
  { id: 'drums', name: 'الدرامز الحي', englishTag: 'crisp acoustic studio drum kit, punchy rock drums', description: 'إيقاعات درامز قوية تمنح الأغنية طاقة الروك أو الميتال الحية', icon: '🥁' },
  { id: 'accordion', name: 'الأكورديون الشرقي', englishTag: 'quarter-tone oriental accordion, traditional bellows', description: 'آلة مميزة بنغمات ربع التون المناسبة للأغاني الشعبية والطربية', icon: '🎹' },
  { id: 'ambient_pads', name: 'مؤثرات الفضاء / أمبيينت', englishTag: 'celestial ambient pads, dreamy atmospheric cosmic synths', description: 'أرضيات صوتية سابحة وتأثيرات سينمائية تملأ الفراغ اللحني بجمال هادئ', icon: '🌌' },
];

export const MOODS: Mood[] = [
  { id: 'sad', name: 'حزين ومؤثر', englishTag: 'melancholic, emotional, dramatic, dark, nostalgic', description: 'أجواء عاطفية مليئة بالشجن والذكريات والمقام الحزين', icon: '😢' },
  { id: 'epic', name: 'حماسي وملحمي', englishTag: 'epic, energetic, powerful, triumphal, heroic, high energy', description: 'إيقاع قوي يدعو للنهوض والحماس والتحدي', icon: '⚡' },
  { id: 'romantic', name: 'رومانسي دافئ', englishTag: 'romantic, warm, intimate, sweet, soothing, love ballad', description: 'أجواء دافئة تعبر عن الحب والود والانسجام', icon: '💖' },
  { id: 'mysterious', name: 'غامض وعميق', englishTag: 'mysterious, ambient, atmospheric, deep, dark, exotic', description: 'أصوات ممتدة وتأثيرات تثير الفضول والترقب', icon: '🔮' },
  { id: 'happy', name: 'مبهج وسعيد', englishTag: 'happy, uplifting, cheerful, bright, optimistic, festive', description: 'إيقاعات حية سريعة تنشر الفرح والرقص والإيجابية', icon: '☀️' },
];

export const VOCAL_TYPES: VocalType[] = [
  { id: 'male_warm', name: 'صوت رجالي دافئ', englishTag: 'warm male vocal, expressive emotional voice', description: 'صوت رخيم ذو بحة قوية ومؤثرة في الأغاني الدرامية والكلاسيكية', icon: '👨' },
  { id: 'female_sweet', name: 'صوت نسائي عذب', englishTag: 'sweet female vocal, silky smooth voice, high pitch', description: 'أداء نسائي رقيق يتميز بالعذوبة والمساحة الصوتية الواسعة', icon: '👩' },
  { id: 'choir', name: 'كورال جماعي', englishTag: 'arabic group choir, background vocal harmony', description: 'تناغم مجموعة أصوات تمنح العمل بعداً ملحمياً أو تراثياً', icon: '👥' },
  { id: 'none', name: 'موسيقى آلية فقط', englishTag: 'instrumental only, no vocals, solo instruments', description: 'معزوفة آلية خالية تماماً من الأصوات البشرية لتناسب الموسيقى التصويرية', icon: '🎵' },
  { id: 'duet', name: 'دويتو (ثنائي)', englishTag: 'expressive male and female duet, vocal conversation', description: 'حوار غنائي رائع يجمع بين صوت رجالي ونسائي بتناغم تام', icon: '💑' },
];

export const TEMPOS: TempoSetting[] = [
  { id: 'slow', name: 'بطيء هادئ (Adagio)', englishTag: '75 bpm, slow tempo, relaxed, ballad', description: 'مثالي للرثاء، الأغاني الحزينة الشجية، والتأمل' },
  { id: 'medium', name: 'متوسط معتدل (Andante)', englishTag: '110 bpm, midtempo, steady groove, moderate pace', description: 'يناسب الأغاني الكلاسيكية، الطرب المعتدل والبوب' },
  { id: 'fast', name: 'سريع حماسي (Allegro)', englishTag: '140 bpm, fast tempo, high energy, upbeat, rhythmic', description: 'للمهرجانات، الراب الحماسي، والشيلات الحية' },
];

export const STRUCTURES: SongStructure[] = [
  { id: 'standard', name: 'ستاندرد (مقدمة - مقطع - لازمة - خاتمة)', englishTag: '[Intro] [Verse 1] [Chorus] [Verse 2] [Chorus] [Outro]', description: 'الهيكل الأكثر انتشاراً للأغاني العربية والعالمية لضمان تماسك اللحن' },
  { id: 'continuous', name: 'متواصل (بدون فواصل آلات)', englishTag: 'continuous progression, dynamic build-up', description: 'يتدفق اللحن بشكل مستمر، ممتاز للأكابيلا أو القصائد الشعرية' },
  { id: 'experimental', name: 'تجريبي حر (هيكل غير خطي)', englishTag: 'experimental structure, sudden genre shifts, avant-garde', description: 'مفاجآت لحنية وتغييرات سريعة في الإيقاع والآلات لتوليد فكرة فريدة' },
];

export const PREDEFINED_INSPIRATIONS: PredefinedInspiration[] = [
  // --- SONGS (قسم الأغاني) ---
  {
    category: 'songs',
    title: "سايبربانك بغداد (Baghdad Cyberpunk 2099)",
    genre: "Arabic Synthwave, Cyberpunk, Heavy Retro Drums",
    instruments: "traditional arabic oud, analog synthesizers, futuristic lead synth, darbuka electronic mix",
    mood: "exotic futuristic, high energy, dark melancholic, retro",
    tempo: "125 bpm, fast upbeat rhythm",
    story: "تخيل شوارع بغداد في المستقبل البعيد لعام 2099، حيث تمتزج أضواء النيون مع صوت العود الشرقي الكلاسيكي الذي يتم تشويهه بفلاتر السنثسيزر الحديثة ليروي قصة حضارة عريقة تقف في بوابة المستقبل.",
    samplePrompt: "Baghdad Cyberpunk, dark retro synthwave fusion with arabic oud, heavy electronic darbuka, futuristic dramatic synths, neon city vibes, dramatic cinematic mood, 125 bpm, high quality production",
    lyricsSnippet: "على موج الأثير ونور النيون الحزين..\nأدور بقلبي عن الشوق الدفين..\nبين السكك والمدى والزحام..\nأعزف لحوني صدى للياسمين.."
  },
  {
    category: 'songs',
    title: "رحيل الأندلس الشجي (Andalusian Nostalgia)",
    genre: "Arabic Flamenco Fusion, Classical Spanish Guitar, Epical Ballad",
    instruments: "acoustic spanish guitar, arabian qanun, soft solo violin, organic darbuka, handclaps",
    mood: "highly melancholic, passionate, nostalgic, historical depth",
    tempo: "85 bpm, slow romantic ballad",
    story: "رحلة موسيقية مستوحاة من حدائق غرناطة وقصور الحمراء. تمتزج خطوط القانون الحريرية مع لهيب ريشة الجيتار الإسباني الفلامنكو ليصنعا حواراً شجياً يحكي قصة حنين لا ينتهي للزمن الجميل.",
    samplePrompt: "Andalusian flamenco fusion, traditional arabic qanun, spanish guitar, emotional solo violin, soft organic percussion, slow nostalgic tempo, historical melancholic beauty, studio master",
    lyricsSnippet: "غرناطةُ تروي بدمع السحاب..\nحديث الليالي ومرَّ العذاب..\nوجيتارُ يبكي بذاك الفناء..\nيردّدُ لحناً وراء السراب.."
  },
  {
    category: 'songs',
    title: "مهرجانات الفضاء العميق (Deep Space Mahraganat)",
    genre: "Egyptian Mahraganat, Electro-Trap Fusion, Psychedelic Synth",
    instruments: "heavy electronic darbuka, sub-bass 808, cosmic synth effects, autotuned lead vocal",
    mood: "extremely energetic, party, psychedelic, crazy futuristic",
    tempo: "145 bpm, very fast rhythmic mahraganat beat",
    story: "تحدي مجنون لدمج أقوى الإيقاعات الشعبية المصرية (المهرجانات) مع مؤثرات الفضاء السايكدلية والباس الثقيل الخاص بالتراب الأمريكي. النتيجة هي حفلة زفاف شعبية لكن في مجرة أخرى!",
    samplePrompt: "electro egyptian mahraganat, heavy electronic darbuka, 808 sub-bass, space cosmic synthesizer, fast energetic trap beat, autotuned vocal effects, hype party atmosphere, 145 bpm",
    lyricsSnippet: "[Intro]\nيا راكب المكوك من شبرا للمريخ..\nهنسمع الأكوان ونكتب التاريخ..\nدربكتنا واصلة لآخر الفضاء..\nاصحى معايا وصحصح المزاريق!"
  },
  {
    category: 'songs',
    title: "لو-فاي مقهى الطرب (Lo-Fi Oud Coffee Shop)",
    genre: "Cozy Lo-fi Hip Hop, Arabic Chillhop, Nostalgic Vinyl Beats",
    instruments: "cozy acoustic oud, vinyl hiss, dusty jazzy drum loop, electric piano chords, smooth bass",
    mood: "peaceful, ultra relaxed, cozy, vintage, studying, nostalgic",
    tempo: "80 bpm, slow relaxed chillhop",
    story: "تصور نفسك تجلس في مقهى شرقي قديم وقت الغروب، والمطر يضرب النوافذ بلطف، بينما تنبعث نغمات عود شرقي أصيل ممزوجة بضربات درامز دافئة وفينيل عتيق (حسيس الفونوغراف القديم) يساعدك على التركيز والاسترخاء.",
    samplePrompt: "cozy lofi hip hop, traditional acoustic oud, dusty jazz drum beat, vintage vinyl static, electric rhodes piano, relaxing arabian chillhop, sunset mood, slow warm baseline, study instrumental",
    lyricsSnippet: "(معزوفة آلية هادئة بلمسات العود الدافئة ودقات الفينيل القديم)"
  },
  {
    category: 'songs',
    title: "ريترو بوب خليجي (Retro Khaleeji Pop)",
    genre: "80s Synthpop, Khaleeji percussion, nostalgic brass, heavy snare",
    instruments: "vintage Juno-106 synth, khaleeji clapping, frame drums (daf), metallic buzuq, funky bassline",
    mood: "happy, bright, nostalgic, extremely catchy",
    tempo: "112 bpm, moderate pace",
    story: "دمج بين أنغام البوب الغربي في الثمانينات وتصفيق وإيقاع المرواس الخليجي السريع، مع رنة البزق المعدنية الدافئة التي تمنح الأغنية طابعاً راقصاً ومألوفاً في آنٍ واحد.",
    samplePrompt: "80s retro synthpop blended with khaleeji pop, traditional gulf frame drum, heavy handclaps, nostalgic analog synthesizer, funky bass, brass section, bright catchy melody, 112 bpm",
    lyricsSnippet: "يا بوزلف ضاع عمري معاك..\nليلة أسامر في الهوى ذكراك..\nتضحك عيوني لو يمر طيفك..\nوالقلب ما يطلب أبد سواك.."
  },
  {
    category: 'songs',
    title: "دريل طربي حزين (Sad Tarab Drill)",
    genre: "Arabic Trap Drill, Emotional Violins, Heavy 808 slides, Ney flute",
    instruments: "drill hi-hats, sliding sub-808, weeping arabic nay, passionate cello, emotional male vocal",
    mood: "dark, melancholic, nostalgic, aggressive but soulful",
    tempo: "140 bpm, fast tempo",
    story: "صراع فني بين غضب إيقاع الدريل البريطاني الحديث (Sliding 808) وحزن المقامات الشرقية ونحيب آلة الناي، ليصنع نمطاً ملائماً لقصائد الفراق القوية.",
    samplePrompt: "cinematic arabian drill, dark drill beat, heavy sliding 808 bass, expressive weeping nay flute, passionate emotional violins, sad dark dramatic mood, 140 bpm, studio mix",
    lyricsSnippet: "[Verse]\nكل الوعود تبخرت في الريح..\nوالقلب صابه من جفاك تجريح..\nصوت المدافع في الحشا يصرخ..\nوعين تبكي من الفراق تسيح.."
  },
  {
    category: 'songs',
    title: "بوب راي وهران (Oran Raï Pop)",
    genre: "Algerian Modern Raï, Accordion lead, upbeat summer pop",
    instruments: "quarter-tone arabic accordion, smooth electric guitar, upbeat electronic darbuka, synth pad",
    mood: "romantic, cheerful, festive, optimistic",
    tempo: "105 bpm, medium tempo",
    story: "أجواء صيفية بهيجة بروح الراي الجزائري الوهراني، ممزوجاً بلمسة بوب غربي خفيف مع عزف الأكورديون الشجي الممتد ليعطي دفئاً عاطفياً.",
    samplePrompt: "modern algerian rai pop, quarter-tone accordion lead, summer upbeat dance groove, smooth electric guitar plucks, joyful romantic vibe, 105 bpm, high fidelity",
    lyricsSnippet: "شفتها وعقلي طار يا دلالي..\nنجمة تضوي في سمايا العالي..\nيا عمري قولي غير كلمة وحدة..\nنعيش معاك مـهني وسالي.."
  },

  // --- ACAPELLA (قسم الأكابيلا) ---
  {
    category: 'acapella',
    title: "كورال طربي دافئ (Warm Tarab Vocal Harmony)",
    genre: "pure acapella, multi-layered vocal choir, vocal bass, snap percussion",
    instruments: "organic human hums, rich vocal bassline, finger snaps, layered background chord harmonies, mouth percussion, strictly no instruments, no synth",
    mood: "nostalgic, warm, spiritual, peaceful",
    tempo: "75 bpm, slow tempo",
    story: "لوحة غنائية مصنوعة بالكامل من طبقات الصوت البشري المنسجم (الكورال)، حيث يقوم مغنٍ رئيسي بالأداء الشرقي الكلاسيكي بينما يملأ الفراغ من خلفه جوقة متناغمة تصدر همهمات دافئة تماثل الآلات الوترية.",
    samplePrompt: "purely vocal-only acapella, multi-layered group vocal harmony, warm hums as string replacement, finger snaps, beautiful traditional background choir, spiritual peaceful atmosphere, strictly no instruments, no music",
    lyricsSnippet: "(همهمة كورال متناغمة تحاكي همس الناي والكمنجات: ممممم.. آهـ..)\nيا غايباً والقلب يرجو لقاه..\nروحي تنادي وخالقي يرعاه..\nأهواك حباً لا يزول أثره..\nيا نورَ دربي وبلسماً أهواه.."
  },
  {
    category: 'acapella',
    title: "أكابيلا زفة زجلية (Zajal Wedding Acapella)",
    genre: "Zajaly vocal chant, traditional wedding celebratory harmony, handclaps",
    instruments: "group handclapping, joyful group zaghrouta (ululations), human-beat, layered male choir, zero instruments",
    mood: "festive, joyful, celebratory, authentic",
    tempo: "95 bpm, medium tempo",
    story: "زفة أفراح تقليدية تعتمد بالكامل على أصوات الزجل والترحيب الحماسي، مع تصفيق جماعي منسق وتناغمات صوتية تضفي هيبة وفرحاً عارماً للمناسبات بدون آلات صاخبة.",
    samplePrompt: "celebratory arabian zajal acapella, traditional vocal-only wedding chant, high-quality layered male choir, fast rhythmic handclapping, cheerful traditional vibe, no musical instruments, vocal only",
    lyricsSnippet: "أهلاً وسهلاً بضيوف الغوالي..\nيا بدر نور في سما العالي..\nعريسنا زين الملاح مكمَّل..\nوالفرحة هلت والسرور جالي.."
  },
  {
    category: 'acapella',
    title: "لو-فاي همسات ليلية (Nightly Hums Lo-Fi Acapella)",
    genre: "cozy vocal chillhop, atmospheric mouth beatbox, warm vocal chords",
    instruments: "soft human beatbox, vocal bass hums, lush background female oohs and aahs, gentle rhythmic mouth clicks, no synth, no drums",
    mood: "cozy, relaxing, mysterious, dreamy",
    tempo: "82 bpm, slow tempo",
    story: "تجربة فريدة لبناء أغنية Lo-Fi للاسترخاء والدراسة، ولكن باستخدام أصوات الفم بالكامل. همسات ناعمة وهارمونيات حالمة تمثل الكوردات المهدئة للأعصاب مع نقرات ناعمة بالفم كإيقاع.",
    samplePrompt: "cozy lofi acapella, relaxing vocal chillhop, atmospheric human vocal chords, mouth beatbox, gentle hums, soft female vocal harmonies, dreamy bedroom mood, strictly no instruments",
    lyricsSnippet: "(تأثير نقرات الفم وهمهمة دافئة هادئة: دو-دوم-تا.. أووه.. آاهـ..)"
  },

  // --- SOUNDTRACK (قسم الموسيقى التصويرية) ---
  {
    category: 'soundtrack',
    title: "ملحمة الصحراء العتيقة (Ancient Desert Epic)",
    genre: "Cinematic Orchestral Epic, Dramatic Adventure, Bedouin Traditional Fusion",
    instruments: "heavy cinematic brass, soaring solo rababa, massive taiko drums, spiritual kawala flute, weeping female vocalise",
    mood: "majestic, heroic, powerful, ancient, mysterious",
    tempo: "90 bpm, slow dramatic tempo",
    story: "موسيقى تصويرية مهيبة تصور معارك الصحراء القديمة وهيبتها. يمتزج صوت الربابة البدوية الحزين مع الأوركسترا النحاسية الضخمة وضربات الطبول الجبارة التي تعلن عن فجر بطل جديد.",
    samplePrompt: "majestic cinematic orchestral epic, dramatic desert adventure, soaring traditional rababa solo, massive brass section, thunderous taiko drums, ancient mystical arabian score, 90 bpm, high quality production",
    lyricsSnippet: "(أداء صوتي شجي بدون كلمات يحاكي ألم الروح وعمق الصحراء: ياااااه.. آاااه..)"
  },
  {
    category: 'soundtrack',
    title: "أسرار الفرعونية الغامضة (Mysterious Pharaonic Tomb)",
    genre: "Dark Ambient Cinematic, Egyptian Ancient Harp Fusion, Suspense Score",
    instruments: "hypnotny nay flute, deep cello, ancient harp plucks, mystical ambient soundscapes, low drone synth",
    mood: "highly mysterious, suspense, dark, historical, atmospheric",
    tempo: "65 bpm, slow tempo",
    story: "مقطوعة سينمائية غامضة تناسب جولات الاستكشاف والترقب داخل المقابر والأهرامات القديمة. كوردات تشيللو منخفضة وأصوات همس غامضة مع رنين الهارب القديم ونفحات الناي الروحانية.",
    samplePrompt: "dark mysterious ambient cinematic, ancient egyptian harp, suspenseful low cello drones, slow hypnotic nay flute, atmospheric historical background music, 65 bpm, gaming score",
    lyricsSnippet: "(أصوات ريح خافتة ورنين أوتار يبعث على الترقب والغموض)"
  },
  {
    category: 'soundtrack',
    title: "حكاية الأندلس المفقودة (Lost Andalus Tale)",
    genre: "Classical Symphonic Arabic, Nostalgic String Ensemble, Melancholic Qanun",
    instruments: "rich string orchestra, expressive qanun solo, soft acoustic piano, deep cello, orchestral chimes",
    mood: "melancholic, elegant, emotional, nostalgic, epic",
    tempo: "80 bpm, slow tempo",
    story: "سيمفونية كلاسيكية تروي أمجاد وذكريات قرطبة والزهراء، حيث يقود القانون الأوركسترا الوترية الكاملة برفق وشجن يعتصر القلوب حنيناً وشرفاً.",
    samplePrompt: "emotional classical symphonic arabic, rich string ensemble orchestra, melancholic solo qanun, soft acoustic piano, nostalgic film score, 80 bpm, orchestral master",
    lyricsSnippet: "(عزف أوركسترالي دافئ تتناوب فيه كمنجات السيمفونية مع القانون)"
  },

  // --- ADS (قسم الإعلانات والزفات والمناسبات) ---
  {
    category: 'ads',
    title: "رمضان يجمعنا (Ramadan Joy Commercial)",
    genre: "Happy Arabic Pop, Upbeat Festive Commercial, Ramadan Vibes",
    instruments: "joyful acoustic oud, bright bells, acoustic guitar strumming, cheerful children choir, rhythmic clapping",
    mood: "extremely happy, bright, warm, optimistic, festive",
    tempo: "115 bpm, medium tempo",
    story: "النمط الكلاسيكي المحبوب لإعلانات التليفزيون الرمضانية الدافئة والمبهجة. يجمع العمل بين العود المشرق وتصفيق جماعي ممتلئ بالأمل، مع إيقاع بوب معتدل سريع وصوت أجراس العيد الساحرة.",
    samplePrompt: "cheerful happy ramadan commercial pop, joyful acoustic oud, bright sparkling bells, acoustic guitar, happy group choir, optimistic warm festive advertising music, 115 bpm, commercial master",
    lyricsSnippet: "هلت ليالي الفرح والخير جامعنا..\nضحكة قلوبنا ونور الشوق يجمعنا..\nرمضان ينور ليالينا بهلاله..\nيا رب تديم الفرح دايماً وتسمعنا.."
  },
  {
    category: 'ads',
    title: "إعلان تقني مستقبلي (Tech Startup Promo)",
    genre: "Corporate Tech Pop, Arabic Modern Plucks, Clean Minimalist Groove",
    instruments: "clean muted electric guitar, digital synth plucks, soft modern shaker, acoustic oud bright lead, crisp acoustic bass",
    mood: "optimistic, corporate, smart, innovative, futuristic",
    tempo: "120 bpm, medium tempo",
    story: "مصمم خصيصاً للمقاطع الترويجية لشركات التقنية والتطبيقات الناشئة في الوطن العربي. خلفية بوب تقنية نظيفة ورقيقة مدمجة بنوتات عود سريعة توحي بالذكاء والابتكار والسرعة.",
    samplePrompt: "modern corporate tech pop, clean minimalist advertising groove, bright digital plucks, soft electronic beat, fast positive arabic oud, startup promotional background, 120 bpm",
    lyricsSnippet: "بكبسة زر نوصل للي نحلم بيه..\nمستقبل ذكي والحاضر بنبنيه..\nمعاكم خطوة بخطوة في المدى الواسع..\nطموحنا عالي والكون بنهاديه.."
  },
  {
    category: 'ads',
    title: "زفة العروسين الأسطورية (Royal Arabic Wedding Zaffa)",
    genre: "Royal Zaffa, Grand Orchestral Arabesque, Heavy Dufoof Percussion",
    instruments: "heavy dufoof & riqq percussion, royal strings, celebratory majestic trumpets, beautiful male lead zaffa voice",
    mood: "majestic, celebratory, romantic, grand, high luxury",
    tempo: "85 bpm, slow tempo",
    story: "زفة ملكية فاخرة تعتمد على الإيقاع الخليجي والمصري الأصيل للزفات (إيقاع ثقيل ومهيب)، محاطاً بكمنجات أوركسترالية ضخمة ونفخ نحاسي يرحب بالعروس في ليلتها التاريخية.",
    samplePrompt: "royal grand arabian wedding zaffa, majestic orchestral strings, heavy traditional dufoof drum, celebratory trumpets, luxury romantic atmosphere, 85 bpm, high end master",
    lyricsSnippet: "طلت وعين الله ترعاها بجمالها..\nشمس الضحى والكون نور كرمالها..\nخطوة ورا خطوة بكل هيبة ودلال..\nأغلى عروسة والزين كله طالها.."
  }
];
