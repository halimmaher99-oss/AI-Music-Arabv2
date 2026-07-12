import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Music, 
  Sliders, 
  Download, 
  Volume2, 
  Mic2, 
  Film, 
  Zap, 
  Sparkles, 
  Copy, 
  Check, 
  RotateCcw, 
  HelpCircle, 
  Layers, 
  Lightbulb, 
  ArrowUp, 
  Disc, 
  Info,
  ChevronRight,
  Heart,
  Settings,
  Share2,
  User,
  LogIn,
  LogOut,
  Phone,
  Mail,
  MessageCircle,
  FileText,
  ShieldAlert,
  AudioLines,
  Home,
  Shield
} from 'lucide-react';
import { 
  GENRES, 
  INSTRUMENTS, 
  MOODS, 
  VOCAL_TYPES, 
  TEMPOS, 
  STRUCTURES, 
  PREDEFINED_INSPIRATIONS,
  MusicGenre,
  Instrument,
  Mood,
  VocalType,
  TempoSetting,
  SongStructure,
  PredefinedInspiration
} from './data';
// @ts-ignore
import chicStudioBg from './assets/images/chic_studio_bg_1783806727783.jpg';
// @ts-ignore
import aiMusicArabLogo from './assets/images/ai_music_arab_user_logo_1783808873338.jpg';

interface PromptResult {
  tags: string;
  prompt: string;
  lyrics: string;
  arabicAnalysis: string;
}

interface InspirationResult {
  title: string;
  genre: string;
  instruments: string;
  mood: string;
  tempo: string;
  story: string;
  samplePrompt: string;
  lyricsSnippet: string;
}

export default function App() {
  // User Authentication State
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    emailOrPhone: string;
    method: 'google' | 'facebook' | 'apple' | 'phone';
    avatar?: string;
  } | null>(() => {
    try {
      const stored = localStorage.getItem('ai_music_arab_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  // Free uses tracking (maximum 4 free uses allowed)
  const [freeUseCount, setFreeUseCount] = useState<number>(() => {
    try {
      const stored = localStorage.getItem('ai_music_arab_free_uses');
      return stored ? parseInt(stored, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authPurpose, setAuthPurpose] = useState<'limit' | 'manual'>('manual');

  // Navigation
  const [activeTab, setActiveTab] = useState<'home' | 'builder' | 'inspire'>('home');

  // Generator State
  const [selectedGenre, setSelectedGenre] = useState<MusicGenre>(GENRES[0]);
  const [selectedInstruments, setSelectedInstruments] = useState<Instrument[]>([INSTRUMENTS[0], INSTRUMENTS[3]]);
  const [selectedMood, setSelectedMood] = useState<Mood>(MOODS[0]);
  const [selectedVocal, setSelectedVocal] = useState<VocalType>(VOCAL_TYPES[0]);
  const [selectedTempo, setSelectedTempo] = useState<TempoSetting>(TEMPOS[1]);
  const [selectedStructure, setSelectedStructure] = useState<SongStructure>(STRUCTURES[0]);
  const [customLyrics, setCustomLyrics] = useState('');
  const [customNotes, setCustomNotes] = useState('');
  const [selectMixAndMaster, setSelectMixAndMaster] = useState(false);
  const [selectDownloadTracks, setSelectDownloadTracks] = useState(false);
  const [selectAdSong, setSelectAdSong] = useState(false);

  // Live real-time preview tags calculated on client-side
  const [liveTags, setLiveTags] = useState('');

  // Prompt Results state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState('');
  const [promptResult, setPromptResult] = useState<PromptResult | null>(null);

  // Inspiration State
  const [isInspirating, setIsInspirating] = useState(false);
  const [customInspiration, setCustomInspiration] = useState<InspirationResult | null>(null);
  const [activeInspirationCategory, setActiveInspirationCategory] = useState<'all' | 'songs' | 'acapella' | 'soundtrack' | 'ads'>('all');

  // Policy Modals State
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  // Lyric Assistant State
  const [lyricTopic, setLyricTopic] = useState('');
  const [lyricStyle, setLyricStyle] = useState('رومانسي / عاطفي');
  const [generatedLyrics, setGeneratedLyrics] = useState('');
  const [lyricTitle, setLyricTitle] = useState('');
  const [isGeneratingLyrics, setIsGeneratingLyrics] = useState(false);

  // Notifications/Alerts
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Stats Counters state for animation on mount
  const [instrumentCount, setInstrumentCount] = useState(0);
  const [genreCount, setGenreCount] = useState(0);
  const [presetCount, setPresetCount] = useState(0);
  const [combinationCount, setCombinationCount] = useState(0);

  // Scroll to top visibility handler
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Stats incremental loaders on tab 'home'
  useEffect(() => {
    if (activeTab === 'home') {
      const duration = 1500;
      const steps = 60;
      const intervalTime = duration / steps;
      let step = 0;

      const timer = setInterval(() => {
        step++;
        setInstrumentCount(Math.min(Math.round((20 / steps) * step), 20));
        setGenreCount(Math.min(Math.round((20 / steps) * step), 20));
        setPresetCount(Math.min(Math.round((100 / steps) * step), 100));
        setCombinationCount(Math.min(Math.round((1000 / steps) * step), 1000));

        if (step >= steps) {
          clearInterval(timer);
        }
      }, intervalTime);

      return () => clearInterval(timer);
    }
  }, [activeTab]);

  // Update dynamic Live Tags whenever choices change
  useEffect(() => {
    const instrumentTags = selectedGenre.id === 'acapella'
      ? 'strictly no instruments, human vocals only, vocal harmony, background choir, no music'
      : selectedInstruments.map(i => i.englishTag).join(', ');
    const tags = [
      selectedGenre.englishTag,
      instrumentTags,
      selectedMood.englishTag,
      selectedVocal.englishTag,
      selectedTempo.englishTag,
      selectedStructure.englishTag
    ].filter(Boolean).join(', ');
    setLiveTags(tags);
  }, [selectedGenre, selectedInstruments, selectedMood, selectedVocal, selectedTempo, selectedStructure]);

  // Utility to handle copying to clipboard
  const handleCopy = (text: string, identifier: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(identifier);
    setTimeout(() => setCopiedText(null), 2500);
  };

  // Lyric Generation handler
  const generateLyrics = async () => {
    if (!lyricTopic.trim()) return;
    setIsGeneratingLyrics(true);
    setGeneratedLyrics('');
    setLyricTitle('');
    try {
      const response = await fetch('/api/generate-lyrics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          topic: lyricTopic,
          style: lyricStyle,
        }),
      });

      if (!response.ok) {
        throw new Error('فشل توليد الكلمات، الرجاء المحاولة مرة أخرى');
      }

      const data = await response.json();
      if (data.lyrics) {
        setGeneratedLyrics(data.lyrics);
        if (data.title) {
          setLyricTitle(data.title);
        }
      } else {
        throw new Error('لم يتم إرجاع أي كلمات من الذكاء الاصطناعي');
      }
    } catch (error: any) {
      console.error('Error generating lyrics:', error);
      alert(error.message || 'حدث خطأ أثناء محاولة تأليف الكلمات');
    } finally {
      setIsGeneratingLyrics(false);
    }
  };

  // Toggle selection for multiple instruments
  const handleInstrumentToggle = (instrument: Instrument) => {
    if (selectedInstruments.some(i => i.id === instrument.id)) {
      // Keep at least one instrument
      if (selectedInstruments.length > 1) {
        setSelectedInstruments(selectedInstruments.filter(i => i.id !== instrument.id));
      }
    } else {
      // Max 8 instruments to avoid overly cluttered prompts
      if (selectedInstruments.length < 8) {
        setSelectedInstruments([...selectedInstruments, instrument]);
      }
    }
  };

  // Trigger Backend API to generate the professional Suno/Udio Prompt
  const generatePromptWithAI = async () => {
    if (!currentUser && freeUseCount >= 4) {
      setAuthPurpose('limit');
      setShowAuthModal(true);
      return;
    }

    setIsGenerating(true);
    setPromptResult(null);

    // Increment free uses if not logged in
    if (!currentUser) {
      const nextCount = freeUseCount + 1;
      setFreeUseCount(nextCount);
      localStorage.setItem('ai_music_arab_free_uses', String(nextCount));
    }

    const steps = [
      'جاري قراءة الخيارات الموسيقية وتهيئة الخوارزمية...',
      'جاري مواءمة المقامات الموسيقية الشرقية مع الإحساس العاطفي المطلق...',
      'جاري صياغة وتهجين الآلات الموسيقية (العود والقانون والكمنجات الشرقي مع آلات المكس والماستر)...',
      'جاري توليد الكلمات العربية المناسبة مع تقسيمها هيكلياً [Verse], [Chorus]...',
      'جاري استخراج التاجات والعلامات الصوتية الأكثر كفاءة لمنصات Suno & Udio...',
      'أوشكنا على الانتهاء، جاري التوليف النهائي وصياغة النصح الاحترافي...'
    ];

    // Simulate stepping visuals for a highly premium, tactile experience
    let stepIndex = 0;
    setGenerationStep(steps[0]);
    const stepInterval = setInterval(() => {
      stepIndex++;
      if (stepIndex < steps.length) {
        setGenerationStep(steps[stepIndex]);
      } else {
        clearInterval(stepInterval);
      }
    }, 1200);

    try {
      const response = await fetch('/api/generate-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          genre: selectedGenre.name + ` (${selectedGenre.englishTag})`,
          instruments: selectedGenre.id === 'acapella'
            ? 'strictly none, vocal-only harmony, zero instruments, vocal soundscapes'
            : selectedInstruments.map(i => `${i.name} (${i.englishTag})`).join(', '),
          mood: selectedMood.name + ` (${selectedMood.englishTag})`,
          vocals: selectedVocal.name + ` (${selectedVocal.englishTag})`,
          tempo: selectedTempo.name + ` (${selectedTempo.englishTag})`,
          structure: selectedStructure.name + ` (${selectedStructure.englishTag})`,
          customLyrics,
          customNotes
        })
      });

      clearInterval(stepInterval);

      if (!response.ok) {
        throw new Error('فشل توليد البرومبت من الخادم');
      }

      const data = await response.json();
      setPromptResult(data);
    } catch (error) {
      console.error(error);
      // Fallback response if API offline/fails
      const fallbackPrompt = selectedGenre.id === 'acapella'
        ? `Arabic ${selectedGenre.englishTag}, featuring strictly no instruments, human vocals only, background choir harmony, with ${selectedVocal.englishTag}, ${selectedMood.englishTag}, ${selectedTempo.englishTag}, pure vocal quality`
        : `Arabic ${selectedGenre.englishTag}, featuring ${selectedInstruments.map(i => i.englishTag).join(', ')}, with ${selectedVocal.englishTag}, ${selectedMood.englishTag}, ${selectedTempo.englishTag}, highly detailed dynamic production quality`;

      const fallbackAnalysis = selectedGenre.id === 'acapella'
        ? `• نمط الأكابيلا مفعّل: الأغنية ستكون نقية بنسبة 100% بأصوات بشرية وتناغمات صوتية بدون أي آلات موسيقية لتلبية رغبتك.\n• نصيحة احترافية للإنتاج: ضع التاجات الناتجة في حقل "Style of Music" في Suno، وتأكد من كتابة الكلمات مع وسم الكورال أو التناغم [Choir Harmony] لنتائج مذهلة.`
        : `• المقام المقترح: مقام البياتي أو مقام الحجاز لعمقهما الشرقي الشجي والمناسبين جداً لعزف الآلات المختارة.\n• نصيحة احترافية للإنتاج: انسخ التاجات المفصولة بفواصل وضعها في حقل "Style of Music" في Suno بعد تفعيل وضع "Custom Mode". الصق الكلمات في حقل "Lyrics"، ثم انسخ البرومبت الكامل وضعه كملاحظة استرشادية.`;

      setPromptResult({
        tags: liveTags,
        prompt: fallbackPrompt,
        lyrics: customLyrics || (selectedGenre.id === 'acapella' 
          ? `[Intro]\n(أصوات متناغمة هادئة - همهمات كورال دافئة)\n\n[Verse 1]\nبصوت الروح نُنشد للغدِ الباكي..\nونرسم بالصدى دمعاً وأشواكِ..\n\n[Chorus]\nأيا طرباً تجسد في حناجرنا..\nيصوغ الشوق لحناً في ضمائرنا..\n\n[Outro]\n(تناغم غنائي خافت يتلاشى تدريجياً)`
          : `[Intro]\nيا ليل يا سيدي يا ليل..\n\n[Verse 1]\nفي قلوبنا نغمٌ وفي عينينا مسافات..\nنعزف الحنين وتجيبنا الآهات..\n\n[Chorus]\nأيا طرباً يُعيد الروح للشريان..\nصوت العود يروينا بكل حنان..\n\n[Outro]\nوداعاً يا حزن الليالي وداعاً`),
        arabicAnalysis: fallbackAnalysis
      });
    } finally {
      setIsGenerating(false);
      setGenerationStep('');
    }
  };

  // Generate completely random, beautiful inspiration cards
  const generateNewInspiration = async () => {
    if (!currentUser && freeUseCount >= 4) {
      setAuthPurpose('limit');
      setShowAuthModal(true);
      return;
    }

    setIsInspirating(true);
    setCustomInspiration(null);

    // Increment free uses if not logged in
    if (!currentUser) {
      const nextCount = freeUseCount + 1;
      setFreeUseCount(nextCount);
      localStorage.setItem('ai_music_arab_free_uses', String(nextCount));
    }

    try {
      const response = await fetch('/api/inspire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      if (!response.ok) throw new Error('فشل الاتصال بالخادم');
      const data = await response.json();
      setCustomInspiration(data);
    } catch (err) {
      console.error(err);
      // fallback randomly from standard inspirations
      const randomIndex = Math.floor(Math.random() * PREDEFINED_INSPIRATIONS.length);
      setCustomInspiration(PREDEFINED_INSPIRATIONS[randomIndex]);
    } finally {
      setIsInspirating(false);
    }
  };

  // Load a preset inspiration concept into the prompt builder instantly!
  const loadInspirationIntoBuilder = (preset: any) => {
    // Find closest matches or set values directly
    const foundGenre = GENRES.find(g => preset.genre.toLowerCase().includes(g.id)) || GENRES[0];
    setSelectedGenre(foundGenre);

    // Filter matching instruments
    const matchedInstruments = INSTRUMENTS.filter(i => 
      preset.instruments.toLowerCase().includes(i.id) || 
      preset.instruments.toLowerCase().includes(i.englishTag.toLowerCase())
    );
    if (matchedInstruments.length > 0) {
      setSelectedInstruments(matchedInstruments.slice(0, 8));
    }

    // Set other elements
    setCustomLyrics(preset.lyricsSnippet || '');
    setCustomNotes(`مستوحى من الفكرة: ${preset.title}\nالقصة خلف اللحن: ${preset.story}`);
    
    // Switch to Builder page with smooth response
    setActiveTab('builder');
    
    // Scroll smoothly to builder top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset the generator to default values
  const handleResetGenerator = () => {
    setSelectedGenre(GENRES[0]);
    setSelectedInstruments([INSTRUMENTS[0], INSTRUMENTS[3]]);
    setSelectedMood(MOODS[0]);
    setSelectedVocal(VOCAL_TYPES[0]);
    setSelectedTempo(TEMPOS[1]);
    setSelectedStructure(STRUCTURES[0]);
    setCustomLyrics('');
    setCustomNotes('');
    setSelectMixAndMaster(false);
    setSelectDownloadTracks(false);
    setSelectAdSong(false);
    setPromptResult(null);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white relative flex flex-col selection:bg-blue-600 selection:text-white overflow-hidden" dir="rtl">
      
      {/* Dynamic Animated Studio Background with Dark Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/85 via-[#050505]/65 to-[#050505]/85 z-10" />
        <img 
          src={chicStudioBg} 
          alt="Studio Background" 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-60 scale-105 animate-slow-bg" 
        />
      </div>

      {/* Background Ambient Glows - Ultimate Immersive UI Theme */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="absolute top-[40%] right-[10%] w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Floating alert for copys */}
      <AnimatePresence>
        {copiedText && (
          <motion.div 
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 20, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            className="fixed top-0 left-1/2 -translate-x-1/2 bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-bold px-6 py-3 rounded-full shadow-lg shadow-blue-500/35 z-50 flex items-center gap-2 text-sm sm:text-base border border-blue-400/30"
          >
            <Check size={18} className="stroke-[3]" />
            <span>تم نسخ {copiedText} بنجاح! جاهز للصق في Suno / Udio</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Header Navbar */}
      <header className="sticky top-0 bg-[#050505]/75 backdrop-blur-md border-b border-white/5 z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <img 
              src={aiMusicArabLogo} 
              alt="AI Music Arab Logo" 
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-xl border border-white/20 object-cover shadow-[0_0_15px_rgba(6,182,212,0.35)] hover:scale-105 transition-all duration-300" 
            />
            <div>
              <span className="text-xl sm:text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 hover:opacity-90 transition-opacity text-glow-cyan">
                AI Music Arab
              </span>
              <span className="hidden sm:inline-block mr-2 text-[10px] uppercase tracking-widest text-blue-400 font-mono border border-blue-500/20 px-1.5 py-0.5 rounded bg-blue-500/5">
                PRO v1.5
              </span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="flex items-center gap-1 sm:gap-2 bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-md">
            <button 
              onClick={() => setActiveTab('home')}
              className={`px-3 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${activeTab === 'home' ? 'bg-gradient-to-tr from-blue-600 to-cyan-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]' : 'text-gray-400 hover:text-white'}`}
            >
              الرئيسية
            </button>
            <button 
              onClick={() => setActiveTab('builder')}
              className={`px-3 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-1 sm:gap-1.5 ${activeTab === 'builder' ? 'bg-gradient-to-tr from-blue-600 to-cyan-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]' : 'text-gray-400 hover:text-white'}`}
            >
              <Sliders size={14} className={activeTab === 'builder' ? 'stroke-[2.5]' : ''} />
              منشئ البرومبت
            </button>
            <button 
              onClick={() => setActiveTab('inspire')}
              className={`px-3 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-1 sm:gap-1.5 ${activeTab === 'inspire' ? 'bg-gradient-to-tr from-blue-600 to-cyan-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]' : 'text-gray-400 hover:text-white'}`}
            >
              <Sparkles size={14} className={activeTab === 'inspire' ? 'stroke-[2.5]' : ''} />
              ألهمني بفكرة
            </button>
          </nav>

          {/* User Auth Info / Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {currentUser ? (
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold text-white uppercase shadow-inner">
                  {currentUser.avatar ? (
                    <span className="text-sm">{currentUser.avatar}</span>
                  ) : (
                    <User size={14} />
                  )}
                </div>
                <div className="hidden md:flex flex-col text-right">
                  <span className="text-xs font-bold text-gray-200 max-w-[100px] truncate">{currentUser.name}</span>
                  <span className="text-[9px] text-cyan-400 font-mono">عضو مميز ✨</span>
                </div>
                <button
                  onClick={() => {
                    localStorage.removeItem('ai_music_arab_user');
                    setCurrentUser(null);
                  }}
                  title="تسجيل الخروج"
                  className="p-1 hover:text-red-400 text-gray-400 transition-colors"
                >
                  <LogOut size={14} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {freeUseCount < 4 && (
                  <span className="hidden lg:inline-block text-[11px] text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-full font-bold">
                    متبقي: {4 - freeUseCount} توليد مجاني 🎁
                  </span>
                )}
                <button
                  onClick={() => {
                    setAuthPurpose('manual');
                    setShowAuthModal(true);
                  }}
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-95 text-white font-bold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm flex items-center gap-1.5 shadow-[0_0_15px_rgba(6,182,212,0.35)] transition-all"
                >
                  <LogIn size={14} />
                  <span>دخول / تسجيل</span>
                </button>
              </div>
            )}

            <button 
              onClick={() => {
                setActiveTab('builder');
                window.scrollTo({ top: 300, behavior: 'smooth' });
              }}
              className="hidden sm:flex bg-white text-black hover:bg-gray-200 transition-all font-bold px-4 py-2 rounded-full text-xs sm:text-sm items-center gap-1.5 shadow-[0_4px_12px_rgba(255,255,255,0.1)]"
            >
              <Zap size={13} className="fill-black stroke-none" />
              <span>صناعة فورية</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow z-10">
        
        {/* TAB 1: LANDING PAGE */}
        {activeTab === 'home' && (
          <div>
            {/* HERO SECTION */}
            <section className="relative py-20 lg:py-32 overflow-hidden flex flex-col justify-center items-center text-center px-4">
              
              {/* Pulsating Visualizer Backdrop */}
              <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none select-none z-0">
                <div className="flex gap-1.5 items-end h-64">
                  {[...Array(24)].map((_, i) => (
                    <div 
                      key={i} 
                      className="w-1.5 sm:w-2 bg-blue-500 rounded-full animate-pulse"
                      style={{ 
                        height: `${Math.random() * 100 + 10}%`,
                        animationDuration: `${Math.random() * 1.5 + 0.8}s`
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
                
                {/* Badge Tagline */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full mb-6 text-xs sm:text-sm text-blue-400 font-semibold tracking-wider backdrop-blur-md">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                  أول منصة عربية معتمدة لهندسة برومبتات الموسيقى بالذكاء الاصطناعي
                </div>

                {/* Main Heading */}
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-8 tracking-tight text-glow-white">
                  أنشئ أغنيتك بالكامل <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 drop-shadow-sm font-black text-glow-cyan">
                    بالذكاء الاصطناعي
                  </span>
                </h1>

                {/* Subtext description */}
                <p className="text-base sm:text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-3xl mb-12">
                  صمم واكتب نصوص برومبت احترافية للأغاني العربية والشرقية والدمج العالمي.
                  اختر المقامات، المود، الآلات الشرقية كالعود والقانون، ونوع الصوت لتخرج ببرومبت فائق الدقة ملائم لمحركات <strong className="text-blue-400">Suno</strong> و <strong className="text-blue-400">Udio</strong>.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full sm:w-auto">
                  <button 
                    onClick={() => setActiveTab('builder')}
                    className="w-full sm:w-auto bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-extrabold px-8 py-4 rounded-full text-lg sm:text-xl shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3"
                  >
                    <Music size={20} className="stroke-[2.5]" />
                    <span>🎵 ابدأ صناعة الأغنية</span>
                  </button>
                  <button 
                    onClick={() => setActiveTab('inspire')}
                    className="w-full sm:w-auto bg-white/5 backdrop-blur-md border border-white/10 text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-white/10 hover:border-white/20 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3"
                  >
                    <Sparkles size={18} className="text-cyan-400" />
                    <span>✨ ألهمني بفكرة لحنية</span>
                  </button>
                </div>

              </div>
            </section>

            {/* PLATFORM FEATURES - WHY CHOOSE US */}
            <section className="py-24 bg-[#0a0a0a]/30 border-y border-white/5 relative">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                  <h2 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-4 text-glow-cyan">
                    لماذا AI Music Arab؟
                  </h2>
                  <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full mb-6" />
                  <p className="text-base sm:text-xl text-gray-400">
                    نهتم بأدق تفاصيل الموسيقى العربية لتمكينك من صياغة تراكات مذهلة، مستندين على دراسة عميقة للمقامات والإيقاعات وتوليفات الآلات.
                  </p>
                </div>

                {/* Feature Grid Card */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  
                  {/* Feature 1 */}
                  <div 
                    onClick={() => {
                      setActiveTab('builder');
                      setSelectMixAndMaster(true);
                      setTimeout(() => {
                        document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' });
                      }, 150);
                    }}
                    className="cursor-pointer bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 hover:border-blue-500/40 hover:shadow-[0_0_20px_rgba(37,99,235,0.15)] transition-all group duration-300 flex flex-col justify-between h-full"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                        <Sliders size={22} />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                        ميكس وماستر احترافي
                      </h3>
                      <p className="text-sm text-gray-400 leading-relaxed mb-4">
                        برومبتات مهيأة تدمج إعدادات الميكس اللاسلكي والماستر الاستوديو الرقمي لتنقية الأصوات وإبرازها بجودة بث نقي على كافة منصات الموسيقى.
                      </p>
                    </div>
                    <span className="text-xs text-blue-400 font-extrabold flex items-center gap-1 group-hover:translate-x-[-4px] transition-transform self-start mt-2">
                      <span>اطلب الخدمة الآن عبر واتساب</span>
                      <ChevronRight size={14} className="rotate-180" />
                    </span>
                  </div>

                  {/* Feature 2 */}
                  <div 
                    onClick={() => {
                      setActiveTab('builder');
                      setSelectDownloadTracks(true);
                      setTimeout(() => {
                        document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' });
                      }, 150);
                    }}
                    className="cursor-pointer bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 hover:border-blue-500/40 hover:shadow-[0_0_20px_rgba(37,99,235,0.15)] transition-all group duration-300 flex flex-col justify-between h-full"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                        <AudioLines size={22} />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                        تحميل مسارات الأغنية
                      </h3>
                      <p className="text-sm text-gray-400 leading-relaxed mb-4">
                        تحميل مسارات الاغنية من سونو باعلي كواليتي بصيغة Wave والدفع بالجنيه المصري عن طريق المحافظ الالكترونية وانستا باي ووداعا للفيزا الدولي
                      </p>
                    </div>
                    <span className="text-xs text-blue-400 font-extrabold flex items-center gap-1 group-hover:translate-x-[-4px] transition-transform self-start mt-2">
                      <span>اطلب الخدمة الآن عبر واتساب</span>
                      <ChevronRight size={14} className="rotate-180" />
                    </span>
                  </div>

                  {/* Feature: Custom Event / Ad Song */}
                  <div 
                    onClick={() => {
                      setActiveTab('builder');
                      setSelectAdSong(true);
                      setTimeout(() => {
                        document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' });
                      }, 150);
                    }}
                    className="cursor-pointer bg-gradient-to-br from-blue-500/10 to-cyan-500/5 backdrop-blur-md border border-cyan-500/20 rounded-3xl p-6 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.25)] transition-all group duration-300 flex flex-col justify-between h-full relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl -mr-6 -mt-6 pointer-events-none" />
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                        <Zap size={22} className="stroke-[2.5]" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                        أغنيتك المخصصة (إعلان، زفاف، أو عيد ميلاد) 🚀
                      </h3>
                      <p className="text-sm text-gray-300 leading-relaxed mb-4">
                        سواء كان إعلاناً تجارياً لشركتك، زفة زفافك الأسطوري، أو إهداءً مميزاً في عيد ميلاد من تحب؛ نكتب وننتج لك الأغنية بالكامل بأسعار تنافسية لا تُقارن.
                      </p>
                    </div>
                    <span className="text-xs text-cyan-400 font-extrabold flex items-center gap-1 group-hover:translate-x-[-4px] transition-transform self-start mt-2">
                      <span>اطلب أغنيتك المخصصة الآن</span>
                      <ChevronRight size={14} className="rotate-180" />
                    </span>
                  </div>

                  {/* Feature 3 */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 hover:border-blue-500/40 hover:shadow-[0_0_20px_rgba(37,99,235,0.15)] transition-all group duration-300 flex flex-col h-full">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                      <Music size={22} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                      أكثر من 40 آلة شرقية وغربية
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      من العود والقانون والناي إلى الغيتارات الكهربائية ومؤثرات السنثسيزر، نوفر لك خيارات دمج واسعة جداً لخلق طابع صوتي فريد وبديع.
                    </p>
                  </div>

                  {/* Feature 4 */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 hover:border-blue-500/40 hover:shadow-[0_0_20px_rgba(37,99,235,0.15)] transition-all group duration-300 flex flex-col h-full">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                      <Mic2 size={22} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                      تخصيص الخامات الصوتية
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      سواء كنت بحاجة لصوت رجالي شجي دافئ، أو نسائي عذب ناعم، أو دويتو حواري، أو كورال جماعي مهيب، أو أكابيلا نقية خالية من الآلات.
                    </p>
                  </div>

                  {/* Feature 5 */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 hover:border-blue-500/40 hover:shadow-[0_0_20px_rgba(37,99,235,0.15)] transition-all group duration-300 flex flex-col h-full">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                      <Film size={22} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                      موسيقى تصويرية وأفلام
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      تصميم مسارات أوركسترالية وسينمائية ممزوجة بهوية شرقية تناسب مقدمات المسلسلات، الألعاب، الأفلام الوثائقية، والإعلانات.
                    </p>
                  </div>

                  {/* Feature 6 */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 hover:border-blue-500/40 hover:shadow-[0_0_20px_rgba(37,99,235,0.15)] transition-all group duration-300 flex flex-col h-full">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                      <Zap size={22} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                      برومبتات ذكية فائقة الفهم
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      مصممة بالاستناد إلى مئات التجارب الناجحة لتناسب مباشرة خوارزميات التوليد الصوتي في Suno v3/v4 و Udio لتضمن الحصول على نتائج دقيقة من أول تجربة.
                    </p>
                  </div>

                  {/* Feature 7 */}
                  <div 
                    onClick={() => {
                      setActiveTab('builder');
                      setTimeout(() => {
                        document.getElementById('lyric-assistant-card')?.scrollIntoView({ behavior: 'smooth' });
                      }, 150);
                    }}
                    className="cursor-pointer bg-gradient-to-br from-blue-500/10 to-cyan-500/5 backdrop-blur-md border border-cyan-500/20 rounded-3xl p-6 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.25)] transition-all group duration-300 flex flex-col justify-between h-full relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl -mr-6 -mt-6 pointer-events-none" />
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                        <Sparkles size={22} className="text-cyan-400 animate-pulse" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                        هساعدك تكتب كلام الاغنية ✍️ ✨
                      </h3>
                      <p className="text-sm text-gray-300 leading-relaxed mb-4">
                        مساعد إبداعي ذكي لتأليف كلمات الأغاني بالكامل؛ فقط اكتب فكرة موضوعك ودع الذكاء الاصطناعي يكتب لك كلمات موزونة تليق بلحنك وتناسب النمط المفضل لديك.
                      </p>
                    </div>
                    <span className="text-xs text-cyan-400 font-extrabold flex items-center gap-1 group-hover:translate-x-[-4px] transition-transform self-start mt-2">
                      <span>جرب المساعد الذكي لتأليف الكلمات الآن</span>
                      <ChevronRight size={14} className="rotate-180" />
                    </span>
                  </div>

                  {/* Feature 8 */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 hover:border-blue-500/40 hover:shadow-[0_0_20px_rgba(37,99,235,0.15)] transition-all group duration-300 flex flex-col h-full">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                      <Volume2 size={22} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                      توصيات المقامات الشرقية
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      المنصة لا تصنع فقط برومبت إنجليزي، بل تدلك باللغة العربية على أنسب مقام شرقي (باياتي، حجاز، نهاوند...) وكيفية توجيه الذكاء الاصطناعي لإنتاجه.
                    </p>
                  </div>

                </div>

              </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="py-24 relative overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                  <h2 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-4 text-glow-cyan">
                    كيف يعمل الموقع؟
                  </h2>
                  <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full mb-6" />
                  <p className="text-base sm:text-xl text-gray-400">
                    أربع خطوات بسيطة تفصلك عن صياغة أوديو وبلو ميكس لأغنيتك باحترافية كاملة.
                  </p>
                </div>

                {/* Steps Horizontal/Vertical timeline */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  
                  {/* Step 1 */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 relative flex flex-col items-center text-center hover:border-blue-500/40 transition-all group duration-300">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white text-2xl font-black flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                      1
                    </div>
                    <h3 className="text-xl font-bold text-blue-400 mb-3 group-hover:text-white transition-colors">
                      اختر النمط الموسيقي
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      اختر النمط المطلوب: بوب حديث، طرب كلاسيكي، شعبي مهرجانات، راب، موسيقى تصويرية، أو أكابيلا حرة.
                    </p>
                  </div>

                  {/* Step 2 */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 relative flex flex-col items-center text-center hover:border-blue-500/40 transition-all group duration-300">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white text-2xl font-black flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                      2
                    </div>
                    <h3 className="text-xl font-bold text-blue-400 mb-3 group-hover:text-white transition-colors">
                      خصص عناصر الأغنية
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      اختر الآلات الموسيقية المفضلة (كالعود والقانون)، الإحساس (حزين أو حماسي)، ونوع الصوت المناسب للعمل.
                    </p>
                  </div>

                  {/* Step 3 */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 relative flex flex-col items-center text-center hover:border-blue-500/40 transition-all group duration-300">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white text-2xl font-black flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                      3
                    </div>
                    <h3 className="text-xl font-bold text-blue-400 mb-3 group-hover:text-white transition-colors">
                      توليد البرومبت بالـ AI
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      اضغط على توليد ليقوم المحرك الذكي بصياغة التاجات والبرومبت باللغة الإنجليزية المتوافقة مع Suno بالإضافة لاقتراح مقاطع الكلمات.
                    </p>
                  </div>

                  {/* Step 4 */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 relative flex flex-col items-center text-center hover:border-blue-500/40 transition-all group duration-300">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white text-2xl font-black flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                      4
                    </div>
                    <h3 className="text-xl font-bold text-blue-400 mb-3 group-hover:text-white transition-colors">
                      انسخ واستخدم الفكرة
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      بكبسة زر واحدة انسخ التاجات والكلمات والبرومبت، الصقها داخل Suno أو Udio واستمتع بأروع عمل فني حقيقي.
                    </p>
                  </div>

                </div>

              </div>
            </section>

            {/* LIVE STATISTICS COUNTER */}
            <section className="py-20 bg-gradient-to-b from-transparent to-[#0a0a0a]/20 backdrop-blur-sm relative border-t border-white/5">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                
                <h2 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-4 text-glow-cyan">
                  إحصائيات المنصة
                </h2>
                <p className="text-base sm:text-xl text-gray-400 mb-16">
                  ندمج الأصالة الفنية مع أحدث تكنولوجيا لنضمن لك أفضل النتائج على الدوام.
                </p>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                  
                  {/* Card 1 */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 sm:p-8 hover:border-blue-500/40 transition-colors">
                    <h3 className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-2 font-mono">
                      {instrumentCount}+
                    </h3>
                    <p className="text-sm sm:text-lg text-gray-300 font-semibold">
                      آلة موسيقية شرقية وغربية
                    </p>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 sm:p-8 hover:border-blue-500/40 transition-colors">
                    <h3 className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-2 font-mono">
                      {genreCount}+
                    </h3>
                    <p className="text-sm sm:text-lg text-gray-300 font-semibold">
                      نمط وتصنيف موسيقي عربي
                    </p>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 sm:p-8 hover:border-blue-500/40 transition-colors">
                    <h3 className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-2 font-mono">
                      {presetCount}+
                    </h3>
                    <p className="text-sm sm:text-lg text-gray-300 font-semibold">
                      توصيات مقامات وإعداد احترافي
                    </p>
                  </div>

                  {/* Card 4 */}
                  <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 sm:p-8 hover:border-blue-500/40 transition-colors">
                    <h3 className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-2 font-mono">
                      {combinationCount}+
                    </h3>
                    <p className="text-sm sm:text-lg text-gray-300 font-semibold">
                      توليفة وإمكانيات صوتية لا نهائية
                    </p>
                  </div>

                </div>

              </div>
            </section>

            {/* QUICK CTA BANNER */}
            <section className="py-24 relative overflow-hidden bg-gradient-to-tr from-[#0a0a0a]/10 to-transparent backdrop-blur-sm border-t border-white/5">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,#2563eb10,transparent_45%)]" />
              <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <h2 className="text-3xl sm:text-5xl font-black text-white mb-6 text-glow-white">
                  هل أنت جاهز لتجربة السحر الموسيقي؟
                </h2>
                <p className="text-base sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                  ابدأ الآن في صياغة مقطوعتك الخاصة مجاناً وبثوانٍ معدودة. حول أفكارك وكلماتك اللحنية إلى برومبتات استوديو مذهلة تفوق التوقعات.
                </p>
                <button 
                  onClick={() => {
                    setActiveTab('builder');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-extrabold text-lg sm:text-xl px-10 py-4 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] transform hover:-translate-y-1 transition-all duration-300"
                >
                  🚀 ابدأ صناعة البرومبت الآن مجاناً
                </button>
              </div>
            </section>

          </div>
        )}


        {/* TAB 2: PROMPT GENERATOR WORKSPACE */}
        {activeTab === 'builder' && (
          <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            
            {/* Header Title */}
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-3 flex items-center justify-center gap-3">
                <Sliders className="text-blue-400" size={32} />
                <span>منشئ البرومبتات الاحترافي</span>
              </h2>
              <p className="text-gray-400 text-sm sm:text-base">
                حدد معالم أغنيتك وهويتها الفنية بالتفصيل لتوليد البرومبت الصوتي الفائق والكلمات المقسمة هيكلياً بلمسة من الذكاء الاصطناعي.
              </p>
            </div>

            {/* Workspace Grid Container */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* LEFT COLUMN: BUILDER OPTIONS FORM (lg:col-span-7) */}
              <div className="lg:col-span-7 space-y-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 sm:p-8 shadow-xl">
                
                {/* 1. Genre Selection Grid */}
                <div>
                  <label className="block text-lg font-bold text-blue-400 mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-blue-500/10 flex items-center justify-center text-blue-400 text-xs">1</span>
                    النمط واللون الموسيقي الرئيسي:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {GENRES.map((genre) => (
                      <button
                        key={genre.id}
                        onClick={() => setSelectedGenre(genre)}
                        className={`text-right p-4 rounded-2xl border transition-all duration-300 flex items-start gap-3 group relative overflow-hidden backdrop-blur-sm ${
                          selectedGenre.id === genre.id 
                            ? 'bg-blue-500/10 border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.25)]' 
                            : 'bg-white/5 border-white/10 text-gray-300 hover:border-white/20 hover:bg-white/10'
                        }`}
                      >
                        <span className="text-2xl mt-1 select-none">{genre.icon}</span>
                        <div>
                          <div className={`font-bold text-sm sm:text-base group-hover:text-blue-400 transition-colors ${selectedGenre.id === genre.id ? 'text-blue-400' : 'text-white'}`}>
                            {genre.name}
                          </div>
                          <div className="text-[11px] text-gray-400 mt-1 line-clamp-2">
                            {genre.description}
                          </div>
                        </div>
                        {selectedGenre.id === genre.id && (
                          <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Instruments selection (Multiple - max 8) */}
                <div id="instruments-section">
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-lg font-bold text-blue-400 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-blue-500/10 flex items-center justify-center text-blue-400 text-xs">2</span>
                      الآلات الموسيقية المطلوبة (اختر من 1 إلى 8):
                    </label>
                    {selectedGenre.id !== 'acapella' && (
                      <span className="text-xs text-gray-400 font-mono">
                        المختارة: {selectedInstruments.length}/8
                      </span>
                    )}
                  </div>

                  {selectedGenre.id === 'acapella' ? (
                    <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5 text-amber-300 text-sm flex flex-col gap-2 relative overflow-hidden backdrop-blur-md">
                      <div className="absolute top-0 right-0 bottom-0 w-1 bg-amber-500" />
                      <div className="font-bold flex items-center gap-2 text-base">
                        <span className="text-xl">🗣️</span>
                        <span>نمط الأكابيلا مفعّل (أصوات بشرية فقط)</span>
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed font-medium">
                        تم تعطيل الآلات الموسيقية تلقائياً بناءً على طلبك لضمان أن تكون الأغنية الناتجة عبارة عن <strong className="text-amber-400">أصوات بشرية نقية 100%</strong> (كواير، هارموني، همهمات دافئة، دندنة، إيقاع فموي) بدون أي تدخل أو عزف آلي موسيقيا على الإطلاق.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {INSTRUMENTS.map((inst) => {
                        const isSelected = selectedInstruments.some(i => i.id === inst.id);
                        return (
                          <button
                            key={inst.id}
                            onClick={() => handleInstrumentToggle(inst)}
                            className={`p-3 rounded-2xl border text-center transition-all duration-300 flex flex-col items-center justify-center gap-2 group relative backdrop-blur-sm ${
                              isSelected 
                                ? 'bg-blue-500/10 border-blue-500 text-white shadow-[0_0_10px_rgba(37,99,235,0.2)]' 
                                : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            <span className="text-2xl select-none group-hover:scale-110 transition-transform">{inst.icon}</span>
                            <span className={`text-xs font-bold ${isSelected ? 'text-blue-400' : 'text-gray-300'}`}>{inst.name}</span>
                            {isSelected && (
                              <div className="absolute top-1 left-1 bg-gradient-to-tr from-blue-600 to-cyan-500 text-white rounded-full p-0.5">
                                <Check size={8} className="stroke-[4]" />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 3. Mood and Vibe selection */}
                <div>
                  <label className="block text-lg font-bold text-blue-400 mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-blue-500/10 flex items-center justify-center text-blue-400 text-xs">3</span>
                    الإحساس العاطفي والجو العام (Mood):
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {MOODS.map((mood) => {
                      const isSelected = selectedMood.id === mood.id;
                      return (
                        <button
                          key={mood.id}
                          onClick={() => setSelectedMood(mood)}
                          className={`p-3.5 rounded-2xl border text-center transition-all duration-300 flex flex-col items-center justify-center gap-1.5 backdrop-blur-sm ${
                            isSelected 
                              ? 'bg-blue-500/10 border-blue-500 text-white shadow-[0_0_10px_rgba(37,99,235,0.2)]' 
                              : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span className="text-2xl select-none">{mood.icon}</span>
                          <span className={`text-xs font-bold ${isSelected ? 'text-blue-400' : 'text-gray-300'}`}>{mood.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Vocal Details Selector */}
                <div>
                  <label className="block text-lg font-bold text-blue-400 mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-blue-500/10 flex items-center justify-center text-blue-400 text-xs">4</span>
                    نوع وأسلوب الغناء (Vocals):
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {VOCAL_TYPES.map((vocal) => {
                      const isSelected = selectedVocal.id === vocal.id;
                      return (
                        <button
                          key={vocal.id}
                          onClick={() => setSelectedVocal(vocal)}
                          className={`p-3 rounded-2xl border text-center transition-all duration-300 flex flex-col items-center justify-center gap-2 backdrop-blur-sm ${
                            isSelected 
                              ? 'bg-blue-500/10 border-blue-500 text-white shadow-[0_0_10px_rgba(37,99,235,0.2)]' 
                              : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span className="text-2xl select-none">{vocal.icon}</span>
                          <span className={`text-xs font-bold leading-tight ${isSelected ? 'text-blue-400' : 'text-gray-300'}`}>{vocal.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5. Speed (Tempo) & Song Structure in 2 columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Tempo selection */}
                  <div>
                    <label className="block text-sm font-bold text-blue-400 mb-3 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-blue-500/10 flex items-center justify-center text-blue-400 text-[10px]">5</span>
                      سرعة الإيقاع (Tempo):
                    </label>
                    <div className="space-y-2">
                      {TEMPOS.map((tempo) => (
                        <button
                          key={tempo.id}
                          onClick={() => setSelectedTempo(tempo)}
                          className={`w-full text-right px-4 py-3 rounded-2xl border text-xs sm:text-sm font-semibold transition-all duration-300 backdrop-blur-sm ${
                            selectedTempo.id === tempo.id 
                              ? 'bg-blue-500/10 border-blue-500 text-white shadow-[0_0_10px_rgba(37,99,235,0.15)]' 
                              : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20 hover:bg-white/10'
                          }`}
                        >
                          <div className="font-bold">{tempo.name}</div>
                          <div className="text-[10px] text-gray-500 mt-0.5 font-mono">{tempo.englishTag}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Song Structure selection */}
                  <div>
                    <label className="block text-sm font-bold text-blue-400 mb-3 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-blue-500/10 flex items-center justify-center text-blue-400 text-[10px]">6</span>
                      هيكل بناء المقطوعة (Structure):
                    </label>
                    <div className="space-y-2">
                      {STRUCTURES.map((struct) => (
                        <button
                          key={struct.id}
                          onClick={() => setSelectedStructure(struct)}
                          className={`w-full text-right px-4 py-3 rounded-2xl border text-xs sm:text-sm font-semibold transition-all duration-300 backdrop-blur-sm ${
                            selectedStructure.id === struct.id 
                              ? 'bg-blue-500/10 border-blue-500 text-white shadow-[0_0_10px_rgba(37,99,235,0.15)]' 
                              : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20 hover:bg-white/10'
                          }`}
                        >
                          <div className="font-bold">{struct.name}</div>
                          <div className="text-[10px] text-gray-500 mt-0.5 font-mono">{struct.englishTag}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                </div>

                {/* 6. Custom Lyrics text field (optional) */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-base font-bold text-blue-400 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-blue-500/10 flex items-center justify-center text-blue-400 text-[10px]">7</span>
                      كلمات الأغنية المخصصة أو موضوعها (اختياري):
                    </label>
                    <span className="text-xs text-gray-500">سوف يعتمدها الذكاء الاصطناعي للبناء</span>
                  </div>
                  <textarea
                    value={customLyrics}
                    onChange={(e) => setCustomLyrics(e.target.value)}
                    placeholder="الصق كلماتك هنا، أو اكتب موضوع الأغنية (مثال: أغنية حزينة عن الفراق والأمل بلقاء جديد...)"
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 focus:border-blue-500 focus:outline-none p-4 rounded-2xl text-sm leading-relaxed text-gray-200 transition-colors placeholder:text-gray-600 font-sans backdrop-blur-sm"
                  />
                </div>

                {/* 7. Additional Custom Notes (optional) */}
                <div>
                  <label className="block text-base font-bold text-blue-400 mb-2 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-blue-500/10 flex items-center justify-center text-blue-400 text-[10px]">8</span>
                    ملاحظات إضافية وتوجيهات للإنتاج (اختياري):
                  </label>
                  <input
                    type="text"
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    placeholder="مثال: إضافة صدى صوتي خفيف، استخدام مقام البياتي، ميكس لو في..."
                    className="w-full bg-white/5 border border-white/10 focus:border-blue-500 focus:outline-none px-4 py-3 rounded-2xl text-sm text-gray-200 transition-colors placeholder:text-gray-600 backdrop-blur-sm"
                  />
                </div>

                {/* 9. Premium Services Section */}
                <div id="services-section" className="pt-4 border-t border-white/10 space-y-4">
                  <label className="block text-base font-bold text-blue-400 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-blue-500/10 flex items-center justify-center text-blue-400 text-[10px]">9</span>
                    الخدمات الإضافية وهندسة الصوت الاحترافية (اختياري):
                  </label>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Mix and Master Card */}
                    <button
                      type="button"
                      onClick={() => setSelectMixAndMaster(!selectMixAndMaster)}
                      className={`text-right p-4 rounded-2xl border transition-all duration-300 flex items-start gap-3 group relative overflow-hidden backdrop-blur-sm w-full ${
                        selectMixAndMaster
                          ? 'bg-blue-500/10 border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.25)]'
                          : 'bg-white/5 border-white/10 text-gray-300 hover:border-white/20 hover:bg-white/10'
                      }`}
                    >
                      <div className={`p-2 rounded-xl border shrink-0 transition-all ${
                        selectMixAndMaster
                          ? 'bg-blue-500/20 border-blue-500/30 text-blue-400'
                          : 'bg-white/5 border-white/10 text-gray-400 group-hover:text-blue-400 group-hover:scale-110'
                      }`}>
                        <Sliders size={24} />
                      </div>
                      <div>
                        <div className={`font-bold text-sm sm:text-base group-hover:text-blue-400 transition-colors ${selectMixAndMaster ? 'text-blue-400' : 'text-white'}`}>
                          ميكس وماستر احترافي
                        </div>
                        <div className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                          تنقية وهندسة صوت الأغنية باحترافية كاملة لإبراز جودتها ونقاء الكورال.
                        </div>
                      </div>
                      {selectMixAndMaster && (
                        <div className="absolute top-2 left-2 bg-gradient-to-tr from-blue-600 to-cyan-500 text-white rounded-full p-0.5">
                          <Check size={8} className="stroke-[4]" />
                        </div>
                      )}
                    </button>

                    {/* Download WAV Tracks Card */}
                    <button
                      type="button"
                      onClick={() => setSelectDownloadTracks(!selectDownloadTracks)}
                      className={`text-right p-4 rounded-2xl border transition-all duration-300 flex items-start gap-3 group relative overflow-hidden backdrop-blur-sm w-full ${
                        selectDownloadTracks
                          ? 'bg-blue-500/10 border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.25)]'
                          : 'bg-white/5 border-white/10 text-gray-300 hover:border-white/20 hover:bg-white/10'
                      }`}
                    >
                      <div className={`p-2 rounded-xl border shrink-0 transition-all ${
                        selectDownloadTracks
                          ? 'bg-blue-500/20 border-blue-500/30 text-blue-400'
                          : 'bg-white/5 border-white/10 text-gray-400 group-hover:text-blue-400 group-hover:scale-110'
                      }`}>
                        <AudioLines size={24} />
                      </div>
                      <div>
                        <div className={`font-bold text-sm sm:text-base group-hover:text-blue-400 transition-colors ${selectDownloadTracks ? 'text-blue-400' : 'text-white'}`}>
                          تحميل مسارات الأغنية
                        </div>
                        <div className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                          تحميل مسارات الاغنية من سونو باعلي كواليتي بصيغة Wave والدفع بالجنيه المصري عن طريق المحافظ الالكترونية وانستا باي ووداعا للفيزا الدولي
                        </div>
                      </div>
                      {selectDownloadTracks && (
                        <div className="absolute top-2 left-2 bg-gradient-to-tr from-blue-600 to-cyan-500 text-white rounded-full p-0.5">
                          <Check size={8} className="stroke-[4]" />
                        </div>
                      )}
                    </button>

                    {/* Complete Ad Song Card */}
                    <button
                      type="button"
                      onClick={() => setSelectAdSong(!selectAdSong)}
                      className={`text-right p-4 rounded-2xl border transition-all duration-300 flex items-start gap-3 group relative overflow-hidden backdrop-blur-sm w-full ${
                        selectAdSong
                          ? 'bg-blue-500/10 border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.25)]'
                          : 'bg-white/5 border-white/10 text-gray-300 hover:border-white/20 hover:bg-white/10'
                      }`}
                    >
                      <div className={`p-2 rounded-xl border shrink-0 transition-all ${
                        selectAdSong
                          ? 'bg-blue-500/20 border-blue-500/30 text-blue-400'
                          : 'bg-white/5 border-white/10 text-gray-400 group-hover:text-blue-400 group-hover:scale-110'
                      }`}>
                        <Music size={24} />
                      </div>
                      <div>
                        <div className={`font-bold text-sm sm:text-base group-hover:text-blue-400 transition-colors ${selectAdSong ? 'text-blue-400' : 'text-white'}`}>
                          أغنية خاصة متكاملة لقصتك ومناسباتك
                        </div>
                        <div className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                          إنتاج وتأليف وتلحين أغنية كاملة: سواء لإعلان شركتك، أو لزفتك الأسطورية بليلة فرحك، أو إهداء لخطيبتك وعيد ميلاد حبيبك بأفضل الأسعار.
                        </div>
                      </div>
                      {selectAdSong && (
                        <div className="absolute top-2 left-2 bg-gradient-to-tr from-blue-600 to-cyan-500 text-white rounded-full p-0.5">
                          <Check size={8} className="stroke-[4]" />
                        </div>
                      )}
                    </button>
                  </div>

                  {/* WhatsApp contact banner with Egypt number */}
                  <AnimatePresence>
                    {(selectMixAndMaster || selectDownloadTracks || selectAdSong) && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="bg-gradient-to-br from-emerald-500/15 to-teal-500/5 border border-emerald-500/30 rounded-2xl p-5 text-right relative space-y-4 backdrop-blur-md">
                          <div className="absolute top-0 right-0 bottom-0 w-1 bg-emerald-500 animate-pulse" />
                          
                          <div className="flex items-center gap-2.5 text-emerald-400">
                            <span className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-xl animate-bounce">💬</span>
                            <h4 className="font-extrabold text-base sm:text-lg">طلب الخدمة والتواصل الفوري عبر واتساب</h4>
                          </div>

                          <div className="space-y-3">
                            <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-semibold">
                              💡 <strong className="text-emerald-400">وفرنا عليك عناء الاشتراك والفيزا الدولية!</strong> مش لازم يكون معاك فيزا دولية عشان تنزل تراكات ويف (WAV) عالية الجودة من Suno أو تطلب هندسة إعلانية متكاملة لشركتك. دلوقتي تقدر تدفع بكل سهولة في مصر عبر <strong className="text-emerald-400">المحافظ الإلكترونية</strong> (فودافون كاش، اتصالات، إلخ) أو <strong className="text-emerald-400">إنستا باي (InstaPay)</strong>، وإحنا هنسحبلك التراكات ونرسلهالك كاملة ونقية بصيغة WAV أو ننجز لك الأغنية بالكامل في خلال <strong className="text-emerald-400">24 ساعة فقط</strong>!
                            </p>
                            <p className="text-xs text-gray-400 leading-normal">
                              اضغط على الزر بالأسفل، وسيتم توجيهك مباشرة لدردشة واتساب وتجهيز تفاصيل طلبك تلقائياً للبدء فوراً.
                            </p>
                          </div>

                          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                            <a 
                              href={`https://wa.me/201015103782?text=${encodeURIComponent(
                                `مرحباً بك! أريد طلب خدمة من موقع AI Music Arab:\n` +
                                (selectMixAndMaster ? `- خدمة ميكس وماستر احترافي للأغنية 🎚️\n` : '') +
                                (selectDownloadTracks ? `- تحميل مسارات الأغنية بصيغة WAV الأصلية 💾\n` : '') +
                                (selectAdSong ? `- خدمة إنتاج أغنية خاصة بالكامل (إعلان، زفاف، أو عيد ميلاد) 🚀\n` : '') +
                                `\nأرجو إفادتي بأسعار الخدمة وتفاصيل الدفع عبر المحافظ الإلكترونية أو إنستا باي وكيفية البدء.`
                              )}`}
                              target="_blank"
                              rel="noreferrer"
                              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-6 py-3 rounded-full text-sm shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 font-sans"
                            >
                              <span>📱 تواصل واتساب فوراً: 01015103782</span>
                            </a>
                            <span className="text-[11px] text-gray-500 font-medium font-mono">الرقم للتواصل المباشر: 01015103782 🇪🇬</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Action Controls Panel */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/10">
                  <button
                    onClick={generatePromptWithAI}
                    disabled={isGenerating}
                    className={`flex-grow bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-extrabold px-6 py-4 rounded-full text-base sm:text-lg shadow-[0_0_25px_rgba(37,99,235,0.3)] transition-all duration-300 flex items-center justify-center gap-2 ${
                      isGenerating ? 'opacity-85 cursor-not-allowed scale-95' : 'hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(37,99,235,0.5)]'
                    }`}
                  >
                    <Sparkles size={20} className={isGenerating ? 'animate-spin' : ''} />
                    <span>توليد البرومبت والكلمات بالذكاء الاصطناعي ✨</span>
                  </button>

                  <button
                    onClick={handleResetGenerator}
                    className="px-6 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold border border-white/10 transition-colors flex items-center justify-center gap-2"
                  >
                    <RotateCcw size={18} />
                    <span>إعادة تعيين</span>
                  </button>
                </div>

              </div>

              {/* RIGHT COLUMN: LIVE PREVIEW & GENERATION RESULTS (lg:col-span-5) */}
              <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-24">
                
                {/* A. Dynamic Real-time Client Tags Preview */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden backdrop-blur-sm">
                  <div className="absolute top-2 left-2 flex items-center gap-1.5 bg-black border border-white/10 px-2 py-0.5 rounded text-[9px] font-mono tracking-widest text-gray-400">
                    <Disc size={10} className="text-blue-500 animate-spin" />
                    <span>LIVE TAG PREVIEW</span>
                  </div>
                  <h3 className="text-sm font-bold text-blue-400 mb-3 flex items-center gap-1.5">
                    <Sliders size={14} />
                    <span>التاغات التلقائية المجمعة حالياً:</span>
                  </h3>
                  <div className="bg-black/55 p-4 rounded-2xl border border-white/5 text-xs text-gray-300 font-mono leading-relaxed select-all">
                    {liveTags}
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-[10px] text-gray-500 leading-normal flex items-center gap-1">
                      <Info size={11} />
                      تتغير هذه التاجات ديناميكياً مع تعديل خياراتك في الجانب الأيمن.
                    </p>
                    <button 
                      onClick={() => handleCopy(liveTags, 'التاغات المجمعة')}
                      className="text-blue-400 hover:text-cyan-400 text-xs font-bold flex items-center gap-1 transition-colors"
                    >
                      <Copy size={12} />
                      <span>نسخ سريع</span>
                    </button>
                  </div>
                </div>

                {/* AI Lyric Assistant Card */}
                <div id="lyric-assistant-card" className="bg-gradient-to-br from-blue-950/40 to-slate-900/40 border border-blue-500/20 rounded-3xl p-6 relative overflow-hidden backdrop-blur-sm shadow-xl">
                  {/* Glowing background gradient decoration */}
                  <div className="absolute -right-24 -top-24 w-48 h-48 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
                  <div className="absolute top-2 left-2 flex items-center gap-1.5 bg-black border border-white/10 px-2 py-0.5 rounded text-[9px] font-mono tracking-widest text-cyan-400">
                    <Sparkles size={10} className="text-cyan-400 animate-pulse" />
                    <span>AI LYRIC ASSISTANT</span>
                  </div>

                  <h3 className="text-sm font-bold text-blue-400 mb-1 flex items-center gap-1.5">
                    <Sparkles size={14} className="text-cyan-400 animate-pulse" />
                    <span>هساعدك تكتب كلام الاغنية ✍️ ✨</span>
                  </h3>
                  <p className="text-[11px] text-gray-400 mb-4 leading-relaxed">
                    اكتب فكرة الأغنية أو موضوعها وسيقوم المساعد الذكي بتأليف كلمات أغنية كاملة وموزونة لك في ثوانٍ.
                  </p>

                  <div className="space-y-4">
                    {/* Style selector and input */}
                    <div className="flex flex-col sm:flex-row gap-2">
                      <div className="flex-grow">
                        <input
                          type="text"
                          value={lyricTopic}
                          onChange={(e) => setLyricTopic(e.target.value)}
                          placeholder="اكتب فكرة الموضوع هنا (مثال: أغنية عن حب الطفولة والأيام القديمة)"
                          className="w-full bg-black/40 border border-white/10 focus:border-blue-500 focus:outline-none px-3 py-2.5 rounded-xl text-xs text-gray-200 transition-colors placeholder:text-gray-600 font-sans"
                        />
                      </div>
                      <div className="sm:w-36 shrink-0">
                        <select
                          value={lyricStyle}
                          onChange={(e) => setLyricStyle(e.target.value)}
                          className="w-full h-full bg-black/40 border border-white/10 focus:border-blue-500 focus:outline-none px-3 py-2.5 rounded-xl text-xs text-gray-300 transition-colors cursor-pointer font-sans"
                        >
                          <option value="رومانسي / عاطفي" className="bg-slate-900">رومانسي / عاطفي</option>
                          <option value="حزين / درامي" className="bg-slate-900">حزين / درامي</option>
                          <option value="شعبي / مهرجانات" className="bg-slate-900">شعبي / مهرجانات</option>
                          <option value="سريع / راب" className="bg-slate-900">سريع / راب</option>
                          <option value="حماسي / تفاؤل" className="bg-slate-900">حماسي / تفاؤل</option>
                        </select>
                      </div>
                    </div>

                    {/* Action button */}
                    <button
                      onClick={generateLyrics}
                      disabled={isGeneratingLyrics || !lyricTopic.trim()}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                        isGeneratingLyrics || !lyricTopic.trim()
                          ? 'bg-blue-600/20 text-blue-400/50 cursor-not-allowed border border-blue-500/10'
                          : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20 active:scale-[0.98]'
                      }`}
                    >
                      {isGeneratingLyrics ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>جاري التأليف الذكي...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles size={12} />
                          <span>ألف الكلمات بالذكاء الاصطناعي ✨</span>
                        </>
                      )}
                    </button>

                    {/* Generated Lyrics output */}
                    {generatedLyrics && (
                      <div className="mt-4 space-y-3 bg-black/30 border border-white/5 rounded-2xl p-4 relative animate-fadeIn">
                        {lyricTitle && (
                          <div className="text-center font-bold text-xs text-cyan-400 border-b border-white/5 pb-2">
                            🎵 العنوان المقترح: {lyricTitle}
                          </div>
                        )}
                        <div className="text-xs text-gray-300 font-sans leading-relaxed text-center whitespace-pre-line max-h-60 overflow-y-auto custom-scrollbar p-1">
                          {generatedLyrics}
                        </div>
                        
                        <div className="flex gap-2 pt-2 border-t border-white/5">
                          <button
                            onClick={() => {
                              setCustomLyrics(generatedLyrics);
                              handleCopy(generatedLyrics, 'الكلمات وأدرجناها في المربع الخاص بالجانب الأيمن');
                            }}
                            className="flex-1 bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-400 py-2 rounded-lg text-[11px] font-bold transition-all border border-cyan-500/20 active:scale-[0.98]"
                          >
                            استخدم الكلمات في الأغنية 📝
                          </button>
                          <button
                            onClick={() => handleCopy(generatedLyrics, 'الكلمات')}
                            className="bg-white/5 hover:bg-white/10 text-gray-300 px-3 py-2 rounded-lg text-[11px] font-bold transition-all border border-white/10 flex items-center gap-1 active:scale-[0.98]"
                          >
                            <Copy size={11} />
                            <span>نسخ</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* B. Loading State */}
                <AnimatePresence>
                  {isGenerating && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="bg-white/5 border-2 border-blue-500/50 rounded-3xl p-8 text-center space-y-6 shadow-2xl relative overflow-hidden backdrop-blur-md"
                    >
                      {/* Animated Glow bar */}
                      <div className="absolute top-0 left-0 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 w-full animate-pulse" />
                      
                      <div className="w-16 h-16 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin mx-auto" />
                      
                      <div className="space-y-2">
                        <h4 className="text-xl font-bold text-white">جاري نسج تحفتك الموسيقية...</h4>
                        <p className="text-xs text-gray-400 font-mono tracking-wider">AI ENGINE PROCESSING</p>
                      </div>

                      <div className="bg-black/60 p-4 rounded-2xl border border-white/5 text-sm text-blue-400 font-medium leading-relaxed min-h-[60px] flex items-center justify-center">
                        {generationStep}
                      </div>

                      <p className="text-[11px] text-gray-500">
                        سوف يتم استخراج كلمات مخصصة، برومبت هيكلي مناسب لمحرك Suno، بالإضافة لتوجيه مقامات دقيق جداً.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* C. Complete AI Prompt Generation Results */}
                <AnimatePresence>
                  {promptResult && !isGenerating && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-6"
                    >
                      <div className="bg-gradient-to-b from-white/10 to-white/5 border-2 border-blue-500 rounded-3xl p-6 shadow-2xl relative overflow-hidden backdrop-blur-md">
                        
                        {/* Decorative Header ribbon */}
                        <div className="absolute top-0 right-0 left-0 bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-2 px-4 text-center font-black text-sm">
                          ✨ تم توليد البرومبت الاستوديو المطور بنجاح
                        </div>

                        <div className="mt-8 space-y-6 text-right">
                          
                          {/* 1. English style tags */}
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-xs font-bold text-blue-400">تاغات النمط الموسيقي (Style of Music):</span>
                              <button 
                                onClick={() => handleCopy(promptResult.tags, 'تاغات النمط')}
                                className="text-xs text-blue-400 hover:text-cyan-400 flex items-center gap-1 bg-black/40 border border-white/10 px-2 py-1 rounded"
                              >
                                <Copy size={11} />
                                <span>نسخ</span>
                              </button>
                            </div>
                            <div className="bg-black/70 p-3.5 rounded-xl border border-white/5 text-xs sm:text-sm font-mono text-white select-all leading-normal">
                              {promptResult.tags}
                            </div>
                          </div>

                          {/* 2. Structured Prompt Tag */}
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-xs font-bold text-blue-400">البرومبت الهيكلي المطور (Suno / Udio Prompt):</span>
                              <button 
                                onClick={() => handleCopy(promptResult.prompt, 'البرومبت الهيكلي')}
                                className="text-xs text-blue-400 hover:text-cyan-400 flex items-center gap-1 bg-black/40 border border-white/10 px-2 py-1 rounded"
                              >
                                <Copy size={11} />
                                <span>نسخ</span>
                              </button>
                            </div>
                            <div className="bg-black/70 p-3.5 rounded-xl border border-white/5 text-xs sm:text-sm font-mono text-white select-all leading-normal">
                              {promptResult.prompt}
                            </div>
                          </div>

                          {/* 3. Structured Lyric sheet */}
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-xs font-bold text-blue-400">الكلمات المقترحة للهيكل (Lyrics Sheets):</span>
                              <button 
                                onClick={() => handleCopy(promptResult.lyrics, 'الكلمات')}
                                className="text-xs text-blue-400 hover:text-cyan-400 flex items-center gap-1 bg-black/40 border border-white/10 px-2 py-1 rounded"
                              >
                                <Copy size={11} />
                                <span>نسخ الكلمات</span>
                              </button>
                            </div>
                            <div className="bg-black/70 p-4 rounded-xl border border-white/5 text-xs sm:text-sm text-gray-300 font-sans leading-relaxed whitespace-pre-wrap select-all text-center">
                              {promptResult.lyrics}
                            </div>
                          </div>

                          {/* 4. Arabic Production Advice / Scale Recommended */}
                          <div className="space-y-2 border-t border-white/10 pt-4">
                            <span className="text-xs font-bold text-blue-400 block mb-2">توجيه المقامات وتوصية الميكس الاحترافي:</span>
                            <div className="bg-black/40 p-4 rounded-xl border border-white/5 text-xs sm:text-sm text-gray-300 leading-relaxed font-sans whitespace-pre-wrap">
                              {promptResult.arabicAnalysis}
                            </div>
                          </div>

                          {/* Helpful Info Tip */}
                          <div className="bg-blue-500/5 border border-blue-500/20 p-3.5 rounded-xl flex items-start gap-2 text-[11px] text-gray-400">
                            <Info size={14} className="text-blue-400 mt-0.5 shrink-0" />
                            <p>
                              <strong>توجيه هام:</strong> الصق التاجات في حقل "Style" والبرومبت الملاحظي كمساعد، ثم الكلمات في حقل "Lyrics" داخل تطبيق Suno للحصول على أعلى درجة تطابق وواقعية.
                            </p>
                          </div>

                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

            </div>

          </section>
        )}


        {/* TAB 3: INSPIRATION CONCEPT GENERATOR */}
        {activeTab === 'inspire' && (
          <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            
            {/* Header Description */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-4 flex items-center justify-center gap-3">
                <Sparkles className="text-blue-400" size={32} />
                <span>أفكار موسيقية ملهمة</span>
              </h2>
              <p className="text-gray-400 text-sm sm:text-base">
                لا تمتلك فكرة واضحة لأغنيتك القادمة؟ دع محرك الإلهام يصنع لك خلطة فنية ثورية حصرية، أو اختر فكرة من المكتبة المعدة مسبقاً وابدأ دمجها بثوانٍ معدودة.
              </p>
            </div>

            {/* Live AI Generator Trigger */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-10 mb-16 text-center backdrop-blur-sm shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-cyan-500" />
              
              <h3 className="text-2xl font-bold text-white mb-3">توليد فكرة حصرية وجديدة تماماً بالذكاء الاصطناعي</h3>
              <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mb-8">
                سيعمل محركنا الإبداعي على نسج توليفة فريدة (مثال: راب أندلسي، لو-فاي طرب عراقي، بوب فيوتشر خليجي) مع كتابة كلمات وقصة وراء اللحن.
              </p>

              <button
                onClick={generateNewInspiration}
                disabled={isInspirating}
                className={`bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-extrabold text-base sm:text-lg px-8 py-3.5 rounded-full shadow-lg shadow-blue-500/20 transition-all duration-300 transform hover:-translate-y-0.5 inline-flex items-center gap-2 ${
                  isInspirating ? 'opacity-85 cursor-not-allowed scale-95' : ''
                }`}
              >
                <Sparkles size={18} className={isInspirating ? 'animate-spin' : ''} />
                <span>توليد فكرة مبتكرة الآن بالذكاء الاصطناعي 💡</span>
              </button>

              {/* Dynamic Loading animation inside Inspiration */}
              <AnimatePresence>
                {isInspirating && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="mt-8 bg-black/60 p-6 rounded-2xl border border-white/5 max-w-lg mx-auto text-center"
                  >
                    <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-blue-400 font-bold text-sm">جاري التفكير والتوليف العالي وتخيل الأنماط الموسيقية الفاخرة...</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Custom AI generated Card Result */}
              <AnimatePresence>
                {customInspiration && !isInspirating && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-8 text-right max-w-3xl mx-auto bg-white/5 border-2 border-blue-500 p-6 sm:p-8 rounded-3xl shadow-2xl relative backdrop-blur-md"
                  >
                    <div className="absolute top-3 left-3 bg-gradient-to-tr from-blue-600 to-cyan-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      فكرة حصرية مولدة حديثاً
                    </div>

                    <h4 className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-4">{customInspiration.title}</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm mb-6 border-b border-white/10 pb-4">
                      <div>
                        <span className="text-blue-400 font-bold block mb-1">النمط المستهدف (Genre):</span>
                        <span className="text-gray-300 font-mono">{customInspiration.genre}</span>
                      </div>
                      <div>
                        <span className="text-blue-400 font-bold block mb-1">السرعة والوزن (Tempo):</span>
                        <span className="text-gray-300 font-mono">{customInspiration.tempo}</span>
                      </div>
                      <div>
                        <span className="text-blue-400 font-bold block mb-1">الآلات المميزة (Instruments):</span>
                        <span className="text-gray-300">{customInspiration.instruments}</span>
                      </div>
                      <div>
                        <span className="text-blue-400 font-bold block mb-1">الحالة النفسية (Mood):</span>
                        <span className="text-gray-300">{customInspiration.mood}</span>
                      </div>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div>
                        <span className="text-blue-400 font-bold block mb-1.5">القصة والخلفية الإبداعية:</span>
                        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed bg-black/40 p-3 rounded-lg border border-white/5">{customInspiration.story}</p>
                      </div>
                      <div>
                        <span className="text-blue-400 font-bold block mb-1.5">الكلمات الافتتاحية المقترحة:</span>
                        <p className="text-xs sm:text-sm text-center text-gray-300 whitespace-pre-wrap leading-relaxed bg-black/40 p-4 rounded-lg border border-white/5 font-sans italic">{customInspiration.lyricsSnippet}</p>
                      </div>
                      <div>
                        <span className="text-blue-400 font-bold block mb-1.5">برومبت Suno المباشر الجاهز:</span>
                        <div className="flex gap-2">
                          <div className="flex-grow bg-black/70 p-3.5 rounded-lg border border-white/5 text-xs font-mono text-white select-all overflow-x-auto">
                            {customInspiration.samplePrompt}
                          </div>
                          <button
                            onClick={() => handleCopy(customInspiration.samplePrompt, 'برومبت الفكرة')}
                            className="bg-white/5 border border-white/10 hover:border-blue-500 hover:text-blue-400 px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center shrink-0"
                          >
                            <Copy size={16} />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end pt-2 border-t border-white/10">
                      <button
                        onClick={() => loadInspirationIntoBuilder(customInspiration)}
                        className="bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-extrabold px-6 py-2.5 rounded-lg text-sm sm:text-base flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)]"
                      >
                        <Sliders size={16} />
                        <span>تطبيق هذه الفكرة وتحميلها في منشئ البرومبت 🚀</span>
                      </button>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            {/* PREDEFINED INSPIRATIONS LIBRARY */}
            <div className="space-y-8 mt-12">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div className="text-right">
                  <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                    <Lightbulb size={24} className="text-blue-400" />
                    <span>مكتبة الأنماط والمقترحات المعدة مسبقاً</span>
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    اختر القسم لتصفية الأنماط الجاهزة، وانسخ البرومبت أو طبقه لتعديله مباشرة في منشئ البرومبت.
                  </p>
                </div>

                {/* Categories Tabs Selector */}
                <div className="flex flex-wrap gap-2 justify-start md:justify-end" dir="rtl">
                  {[
                    { id: 'all', name: 'الكل', icon: '🌌' },
                    { id: 'songs', name: 'الأغاني', icon: '🎤' },
                    { id: 'acapella', name: 'الأكابيلا', icon: '🗣️' },
                    { id: 'soundtrack', name: 'الموسيقى التصويرية', icon: '🎬' },
                    { id: 'ads', name: 'الإعلانات والمناسبات', icon: '📢' },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveInspirationCategory(cat.id as any)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-1.5 border ${
                        activeInspirationCategory === cat.id
                          ? 'bg-gradient-to-tr from-blue-600 to-cyan-500 text-white border-cyan-400 shadow-[0_0_15px_rgba(37,99,235,0.25)] scale-[1.03]'
                          : 'bg-white/5 text-gray-400 border-white/5 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span>{cat.icon}</span>
                      <span>{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid of Compact Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(activeInspirationCategory === 'all' 
                  ? PREDEFINED_INSPIRATIONS 
                  : PREDEFINED_INSPIRATIONS.filter(preset => preset.category === activeInspirationCategory)
                ).map((preset, index) => {
                  // Get nice icon representing the category
                  const catIcon = preset.category === 'songs' ? '🎤'
                    : preset.category === 'acapella' ? '🗣️'
                    : preset.category === 'soundtrack' ? '🎬'
                    : '📢';
                  
                  return (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      key={preset.title + index}
                      className="bg-gradient-to-b from-white/5 to-white/[0.02] border border-white/10 rounded-2xl p-5 hover:border-blue-500/40 hover:shadow-[0_0_20px_rgba(37,99,235,0.12)] transition-all duration-300 flex flex-col justify-between group backdrop-blur-sm relative overflow-hidden"
                    >
                      {/* Subtle category tag banner inside card */}
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-blue-500 to-cyan-400 opacity-70" />

                      <div className="space-y-4">
                        {/* Preset Card Top Meta */}
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-[10px] font-bold bg-blue-500/10 text-blue-300 border border-blue-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <span>{catIcon}</span>
                            <span>
                              {preset.category === 'songs' ? 'أغنية كاملة'
                                : preset.category === 'acapella' ? 'أكابيلا بشرية'
                                : preset.category === 'soundtrack' ? 'موسيقى تصويرية'
                                : 'إعلان ومناسبات'}
                            </span>
                          </span>
                          <span className="text-[10px] text-gray-400 font-mono font-bold bg-black/40 px-2 py-0.5 rounded-md border border-white/5">
                            ⏱️ {preset.tempo.split(',')[0]}
                          </span>
                        </div>

                        {/* Title */}
                        <h4 className="text-base sm:text-lg font-black text-white group-hover:text-blue-300 transition-colors line-clamp-1">
                          {preset.title}
                        </h4>

                        {/* Story Description - beautifully truncated but legible */}
                        <p className="text-xs text-gray-400 leading-relaxed line-clamp-3 min-h-[54px]">
                          <strong className="text-blue-400/80">القصة:</strong> {preset.story}
                        </p>

                        {/* Compact Prompt & Tags View */}
                        <div className="space-y-2 pt-2 border-t border-white/5 text-[11px]">
                          {/* Tags Preview */}
                          <div className="flex items-center justify-between gap-2 bg-black/40 p-2 rounded-lg border border-white/5">
                            <span className="text-gray-500 font-mono scale-90 origin-right font-bold">TAGS:</span>
                            <span className="font-mono text-gray-300 truncate text-right flex-grow px-1 select-all" title={preset.genre}>{preset.genre}</span>
                            <button
                              onClick={() => handleCopy(preset.genre, 'تاغات النمط')}
                              className="text-gray-500 hover:text-blue-400 transition-colors shrink-0 p-0.5"
                              title="نسخ التاغات"
                            >
                              <Copy size={11} />
                            </button>
                          </div>

                          {/* Prompt Preview */}
                          <div className="flex items-center justify-between gap-2 bg-black/40 p-2 rounded-lg border border-white/5">
                            <span className="text-gray-500 font-mono scale-90 origin-right font-bold">PROMPT:</span>
                            <span className="font-mono text-gray-300 truncate text-right flex-grow px-1 select-all" title={preset.samplePrompt}>{preset.samplePrompt}</span>
                            <button
                              onClick={() => handleCopy(preset.samplePrompt, 'البرومبت')}
                              className="text-gray-500 hover:text-blue-400 transition-colors shrink-0 p-0.5"
                              title="نسخ البرومبت"
                            >
                              <Copy size={11} />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/5 gap-3">
                        <button 
                          onClick={() => handleCopy(preset.samplePrompt, preset.title)}
                          className="text-xs text-gray-400 hover:text-blue-400 flex items-center gap-1 transition-colors font-medium animate-pulse-slow"
                        >
                          <Copy size={12} />
                          <span>نسخ البرومبت</span>
                        </button>

                        <button
                          onClick={() => loadInspirationIntoBuilder(preset)}
                          className="bg-gradient-to-tr from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-black text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all shadow-[0_2px_10px_rgba(37,99,235,0.15)] group-hover:scale-[1.02]"
                        >
                          <span>تطبيق وتعديل</span>
                          <ChevronRight size={13} className="rotate-180 transition-transform group-hover:-translate-x-0.5" />
                        </button>
                      </div>

                    </motion.div>
                  );
                })}
              </div>
            </div>

          </section>
        )}

      </main>

      {/* Primary Footer Section */}
      <footer className="bg-[#050505]/95 border-t border-white/5 mt-16 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
            
            {/* Column 1: Info */}
            <div className="md:col-span-5 space-y-4 text-right" dir="rtl">
              <div className="flex items-center gap-3 justify-start">
                <img 
                  src={aiMusicArabLogo} 
                  alt="AI Music Arab Logo" 
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-lg border border-white/10 object-cover shadow-[0_0_10px_rgba(6,182,212,0.25)]" 
                />
                <span className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">AI Music Arab</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed max-w-md">
                أول منصة عربية متخصصة ومصممة بأحدث تكنولوجيا وهندسة البرومبتات الصوتية لمساعدة المنتجين والموسيقيين وهواة الذكاء الاصطناعي في الوصول إلى مخرجات موسيقية واقعية تحاكي كبرى الاستوديوهات. نتميز بتقديم خدمات متكاملة لتصميم وإنتاج أغاني الإعلانات التجارية، وزفات الأفراح الخاصة، وإهداءات أعياد الميلاد المبتكرة، بالإضافة إلى خدمات الهندسة الصوتية الفائقة (ميكس وماستر) وتنزيل المسارات بصيغة WAV بأعلى جودة احترافية.
              </p>
              <div className="flex gap-3 pt-2 text-[11px] text-gray-500 justify-start">
                <span className="flex items-center gap-1">
                  <Heart size={11} className="text-red-500 fill-red-500" />
                  <span>صُنع بشغف لخدمة وتطوير الفن والموسيقى العربية</span>
                </span>
              </div>
            </div>

            {/* Column 2: Quick links */}
            <div className="md:col-span-3 space-y-4 text-right" dir="rtl">
              <h4 className="text-blue-400 font-bold text-sm uppercase tracking-wider">روابط سريعة</h4>
              <ul className="space-y-2.5 text-xs text-gray-400">
                <li>
                  <button onClick={() => { setActiveTab('home'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-blue-400 transition-colors text-right flex items-center gap-2">
                    <Home size={12} className="text-gray-400" />
                    <span>الصفحة الرئيسية</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveTab('builder'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-blue-400 transition-colors text-right flex items-center gap-2">
                    <Settings size={12} className="text-gray-400" />
                    <span>منشئ البرومبتات الصوتية</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveTab('inspire'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-blue-400 transition-colors text-right flex items-center gap-2">
                    <Lightbulb size={12} className="text-gray-400" />
                    <span>أفكار لحنية ملهمة</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => { 
                    setActiveTab('builder'); 
                    setSelectMixAndMaster(true);
                    setTimeout(() => {
                      document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' });
                    }, 150);
                  }} className="hover:text-blue-400 transition-colors text-right flex items-center gap-2 text-cyan-300 font-medium">
                    <Sliders size={12} className="text-cyan-400" />
                    <span>الهندسة الصوتية (ميكس وماستر)</span>
                  </button>
                </li>
                <li className="pt-2 border-t border-white/5">
                  <button 
                    onClick={() => setShowPrivacyModal(true)} 
                    className="hover:text-cyan-400 transition-colors text-right flex items-center gap-2 text-gray-400"
                  >
                    <Shield size={12} className="text-gray-500" />
                    <span>سياسة الخصوصية (Privacy Policy)</span>
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setShowTermsModal(true)} 
                    className="hover:text-cyan-400 transition-colors text-right flex items-center gap-2 text-gray-400"
                  >
                    <FileText size={12} className="text-gray-500" />
                    <span>شروط الاستخدام (Terms of Service)</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact & Support (صندوق الدعم المباشر) */}
            <div className="md:col-span-4 space-y-4 text-right" dir="rtl">
              <h4 className="text-cyan-400 font-bold text-sm uppercase tracking-wider">مركز الدعم والتواصل المباشر</h4>
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 space-y-3 backdrop-blur-sm">
                <p className="text-xs text-gray-400 leading-relaxed">
                  للدعم الفني السريع، أو طلبات الهندسة الصوتية (ميكس وماستر) المخصصة، وتصميم زفات الأفراح وأغاني الإعلانات التجارية الحصرية، تواصل معنا مباشرة:
                </p>
                <div className="space-y-2 pt-1">
                  {/* WhatsApp Support Link */}
                  <a 
                    href="https://wa.me/201014436516" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-3 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 hover:border-emerald-500/40 rounded-xl text-xs text-emerald-400 font-bold transition-all"
                  >
                    <MessageCircle size={14} className="shrink-0" />
                    <span>تواصل معنا عبر واتساب مباشر</span>
                    <span className="font-mono text-[10px] bg-emerald-500/15 px-1.5 py-0.5 rounded mr-auto" dir="ltr">+20 101 443 6516</span>
                  </a>

                  {/* Email Support Link */}
                  <a 
                    href="mailto:halimtvi16@gmail.com" 
                    className="flex items-center gap-2.5 px-3 py-2 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 hover:border-blue-500/40 rounded-xl text-xs text-blue-400 font-bold transition-all"
                  >
                    <Mail size={14} className="shrink-0" />
                    <span>راسلنا عبر البريد الإلكتروني</span>
                    <span className="font-mono text-[10px] bg-blue-500/15 px-1.5 py-0.5 rounded mr-auto">halimtvi16@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>

          </div>

          <hr className="border-white/5 mb-8" />

          {/* Bottom Copy rights */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <div className="flex gap-3 text-[10px] text-gray-400 order-2 sm:order-1 items-center">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>بوابات الدفع المدعومة: إنستا باي InstaPay • المحافظ الإلكترونية الذكية • كروت الائتمان</span>
            </div>
            <p className="text-center sm:text-right order-1 sm:order-2">
              © 2026 AI Music Arab — جميع الحقوق محفوظة. تم التطوير بأعلى معايير الإتقان والجودة.
            </p>
          </div>

        </div>
      </footer>

      {/* Back to Top Floating Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 left-6 w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/20 z-40 flex items-center justify-center transition-all transform hover:scale-110"
            title="العودة لأعلى الصفحة"
          >
            <ArrowUp size={22} className="stroke-[3]" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Privacy Policy Modal */}
      <AnimatePresence>
        {showPrivacyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPrivacyModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-2xl bg-[#0b0b10] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(37,99,235,0.25)] overflow-hidden text-right z-10"
              dir="rtl"
            >
              {/* Top Accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500" />

              {/* Close Button */}
              <button 
                onClick={() => setShowPrivacyModal(false)}
                className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white flex items-center justify-center transition-colors text-sm font-bold"
              >
                ✕
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
                  <ShieldAlert size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">سياسة الخصوصية لـ AI Music Arab</h3>
                  <p className="text-[10px] text-gray-500">تاريخ التحديث: يوليو 2026</p>
                </div>
              </div>

              {/* Modal Body Scroll */}
              <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-5 text-sm text-gray-300 leading-relaxed scrollbar-thin scrollbar-thumb-white/10">
                <section className="space-y-2">
                  <h4 className="font-bold text-white flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span>تمهيد ومقدمة</span>
                  </h4>
                  <p className="text-xs text-gray-400">
                    أهلاً بك في منصة <strong>AI Music Arab</strong>. خصوصية مستخدمينا وزوارنا هي على رأس أولوياتنا. تهدف هذه السياسة لشرح كيفية حماية معلوماتك عند استخدامك لخدماتنا وموقعنا الإلكتروني.
                  </p>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-white flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span>البيانات التي نجمعها</span>
                  </h4>
                  <p className="text-xs text-gray-400">
                    نحن لا نقوم بجمع أي بيانات شخصية معقدة. يتم فقط حفظ البيانات الأساسية والضرورية للغاية لتشغيل الخدمة بكفاءة وتأمين حسابات المستخدمين:
                  </p>
                  <ul className="list-disc list-inside text-xs text-gray-400 space-y-1 pr-4">
                    <li>بيانات الحساب: مثل رقم الهاتف وكود الدولة لغايات تسجيل الدخول وحفظ برومبتاتك المفضلة.</li>
                    <li>بيانات الاستخدام: تفضيلاتك من الآلات الموسيقية، المقامات، والأنماط لتسريع عمليات التوليد.</li>
                  </ul>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-white flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span>حقوق الملكية الفكرية والمسارات الصوتية</span>
                  </h4>
                  <p className="text-xs text-gray-400">
                    جميع الكلمات، الهندسة الصوتية، والبرومبتات الصوتية التي تقوم بإنشائها أو معالجتها على المنصة هي ملك تام وخاص بك. لن نقوم بمشاركتها أو استخدامها لأي أغراض تجارية دون موافقة صريحة منك.
                  </p>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-white flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span>ملفات تعريف الارتباط (Cookies) وإعلانات Google AdSense</span>
                  </h4>
                  <p className="text-xs text-gray-400">
                    يستخدم موقعنا ملفات تعريف الارتباط لتحسين أداء المنصة وتذكر إعداداتك المفضلة. بالإضافة إلى ذلك، كشريك معلن مستقبلي لجوجل أدسنس (Google AdSense):
                  </p>
                  <ul className="list-disc list-inside text-xs text-gray-400 space-y-1 pr-4">
                    <li>تستخدم شركات إعلان خارجية (من بينها جوجل) ملفات تعريف الارتباط لعرض الإعلانات بناءً على زياراتك السابقة لموقعنا أو لمواقع أخرى على شبكة الإنترنت.</li>
                    <li>يساعد استخدام جوجل لملفات تعريف الارتباط الخاصة بالإعلانات في تمكينها ومورديها من عرض الإعلانات للمستخدمين استناداً إلى زيارتهم لموقعنا.</li>
                  </ul>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-white flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span>التواصل والدعم الفني</span>
                  </h4>
                  <p className="text-xs text-gray-400">
                    إذا كان لديك أي استفسار أو شكوى حول خصوصية بياناتك على المنصة، يرجى عدم التردد في مراسلتنا فوراً عبر البريد الإلكتروني الرسمي <a href="mailto:halimtvi16@gmail.com" className="text-cyan-400 underline">halimtvi16@gmail.com</a> أو عبر زر الدعم المباشر لواتساب المتواجد في أسفل الصفحة.
                  </p>
                </section>
              </div>

              <div className="flex justify-end pt-6 mt-6 border-t border-white/5">
                <button
                  onClick={() => setShowPrivacyModal(false)}
                  className="bg-gradient-to-tr from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all shadow-[0_4px_12px_rgba(37,99,235,0.2)]"
                >
                  لقد فهمت وموافق
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Terms of Service Modal */}
      <AnimatePresence>
        {showTermsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTermsModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-2xl bg-[#0b0b10] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(6,182,212,0.25)] overflow-hidden text-right z-10"
              dir="rtl"
            >
              {/* Top Accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500" />

              {/* Close Button */}
              <button 
                onClick={() => setShowTermsModal(false)}
                className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white flex items-center justify-center transition-colors text-sm font-bold"
              >
                ✕
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20">
                  <FileText size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">شروط الاستخدام لـ AI Music Arab</h3>
                  <p className="text-[10px] text-gray-500">تاريخ التحديث: يوليو 2026</p>
                </div>
              </div>

              {/* Modal Body Scroll */}
              <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-5 text-sm text-gray-300 leading-relaxed scrollbar-thin scrollbar-thumb-white/10">
                <section className="space-y-2">
                  <h4 className="font-bold text-white flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                    <span>شروط الاستخدام العام</span>
                  </h4>
                  <p className="text-xs text-gray-400">
                    باستخدامك لمنصة <strong>AI Music Arab</strong> فإنك تقر وتوافق على الالتزام الكامل بجميع الشروط والبنود المنصوص عليها في هذه الاتفاقية. إذا كنت لا توافق على هذه الشروط، يرجى التوقف عن استخدام خدمات المنصة.
                  </p>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-white flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                    <span>شروط ملكية المحتوى والمخرجات</span>
                  </h4>
                  <p className="text-xs text-gray-400">
                    أنت تمتلك كامل الحقوق والمسؤوليات عن البرومبتات، والكلمات والقصص، والتوزيعات الموسيقية التي تولدها على منصتنا. يحق لك استخدام هذه المخرجات تجارياً، وشخصياً، ونشرها على يوتيوب ومنصات التواصل الاجتماعي والمتاجر الرقمية دون قيود قانونية من طرفنا.
                  </p>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-white flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                    <span>الخدمات الاحترافية والمدفوعات</span>
                  </h4>
                  <p className="text-xs text-gray-400">
                    تقدم المنصة خدمات احترافية مدفوعة، مثل تصميم وإنتاج أغاني كاملة للإعلانات أو الزفات، والهندسة الصوتية المتكاملة (ميكس وماستر)، بالإضافة إلى تنزيل مسارات الأغاني كاملة بصيغة WAV نقية. يتم تقديم هذه الخدمات عن طريق التنسيق المباشر وبوابات الدفع الرسمية المدعومة بمصر والوطن العربي (إنستا باي، المحافظ الإلكترونية، كروت الائتمان)، وتعتبر جميع المبيعات نهائية بمجرد البدء الفعلي في معالجة طلبك هندسياً.
                  </p>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-white flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                    <span>المسؤولية القانونية للمحتوى</span>
                  </h4>
                  <p className="text-xs text-gray-400">
                    يمنع منعاً باتاً توليد نصوص برومبتات أو كلمات تحض على العنف، الطائفية، الكراهية، أو التي تنتهك حقوق الملكية الفكرية الخاصة بفنانين آخرين بطريقة غير قانونية. يتحمل المستخدم بمفرده كافة التبعات القانونية عن المحتوى الذي يقوم بإدخاله وتوليده.
                  </p>
                </section>
              </div>

              <div className="flex justify-end pt-6 mt-6 border-t border-white/5">
                <button
                  onClick={() => setShowTermsModal(false)}
                  className="bg-gradient-to-tr from-cyan-600 to-blue-500 hover:from-cyan-500 hover:to-blue-400 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all shadow-[0_4px_12px_rgba(6,182,212,0.2)]"
                >
                  موافق والالتزام بالشروط
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Interactive Registration & Login Modal */}
      <AnimatePresence>
        {showAuthModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAuthModal(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-md bg-[#0a0a0f] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(6,182,212,0.2)] overflow-hidden text-center z-10"
            >
              {/* Decorative Glow */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />

              {/* Close Button */}
              <button
                onClick={() => setShowAuthModal(false)}
                className="absolute top-4 left-4 text-gray-400 hover:text-white transition-colors text-lg"
              >
                ✕
              </button>

              {/* Header: App Logo */}
              <div className="flex flex-col items-center mb-5">
                <img
                  src={aiMusicArabLogo}
                  alt="AI Music Arab Logo"
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-2xl border border-white/20 object-cover shadow-[0_0_20px_rgba(6,182,212,0.35)] mb-3 animate-pulse"
                />
                
                {authPurpose === 'limit' ? (
                  <>
                    <span className="text-[10px] font-bold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full mb-2">
                      ⚠️ انتهت محاولاتك المجانية (4/4)
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white">
                      سجل الآن للمتابعة مجاناً!
                    </h3>
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                      لقد استخدمت تطبيق AI Music Arab بنجاح 4 مرات. يرجى تسجيل الدخول أو الاشتراك لفتح الاستخدام غير المحدود وحفظ مشاريعك الموسيقية!
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                      انضم إلى AI Music Arab 🎵
                    </h3>
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                      سجل حسابك الآن لتتمكن من حفظ أغانيك ومتابعة مشاريعك الفنية بأعلى جودة والحصول على أفكار لحنية حصرية.
                    </p>
                  </>
                )}
              </div>

              {/* Form Content */}
              <AuthForm 
                onSuccess={(user) => {
                  setCurrentUser(user);
                  localStorage.setItem('ai_music_arab_user', JSON.stringify(user));
                  setShowAuthModal(false);
                }} 
              />

              {/* Security info */}
              <p className="text-[10px] text-gray-500 mt-5">
                ✓ حساب آمن تماماً • يخضع لسياسة الخصوصية للمنصة
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Subcomponent: Fully Interactive Auth Form
function AuthForm({ onSuccess }: { onSuccess: (user: any) => void }) {
  const [method, setMethod] = useState<'google' | 'facebook' | 'apple' | 'phone' | null>(null);
  const [countryCode, setCountryCode] = useState('+20');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // OTP Countdown timer
  useEffect(() => {
    if (otpTimer > 0) {
      const timer = setTimeout(() => setOtpTimer(otpTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [otpTimer]);

  const handleSocialLogin = (provider: 'google' | 'facebook' | 'apple') => {
    setLoading(true);
    setError('');
    
    // Simulate OAuth API connection
    setTimeout(() => {
      let mockUser = {
        name: '',
        emailOrPhone: '',
        method: provider,
        avatar: ''
      };

      if (provider === 'google') {
        mockUser = {
          name: 'حليم ماهر',
          emailOrPhone: 'halimmaher99@gmail.com',
          method: 'google',
          avatar: 'G'
        };
      } else if (provider === 'facebook') {
        mockUser = {
          name: 'حليم ماهر',
          emailOrPhone: 'halim.maher.fb',
          method: 'facebook',
          avatar: 'F'
        };
      } else {
        mockUser = {
          name: 'Halim Maher',
          emailOrPhone: 'halim.apple.id',
          method: 'apple',
          avatar: ''
        };
      }

      onSuccess(mockUser);
      setLoading(false);
    }, 1500);
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber || phoneNumber.length < 6) {
      setError('يرجى إدخال رقم هاتف صحيح يتكون من 6 أرقام على الأقل.');
      return;
    }
    if (!countryCode || !countryCode.startsWith('+') || countryCode.length < 2) {
      setError('يرجى إدخال كود دولة صحيح يبدأ بـ (+).');
      return;
    }
    setLoading(true);
    setError('');

    setTimeout(() => {
      setOtpSent(true);
      setOtpTimer(60);
      setLoading(false);
    }, 1200);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 4) {
      setError('يرجى إدخال كود التحقق المكون من 4 أرقام.');
      return;
    }
    setLoading(true);
    setError('');

    setTimeout(() => {
      const mockUser = {
        name: `مستخدم رقم ${phoneNumber.slice(-4)}`,
        emailOrPhone: `${countryCode} ${phoneNumber}`,
        method: 'phone' as const,
        avatar: '📞'
      };
      onSuccess(mockUser);
      setLoading(false);
    }, 1500);
  };

  if (loading) {
    return (
      <div className="py-10 flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 rounded-full border-4 border-t-cyan-400 border-r-cyan-400/20 border-b-cyan-400/20 border-l-cyan-400/20 animate-spin" />
        <p className="text-xs text-cyan-400 animate-pulse font-bold">
          {method === 'phone' && !otpSent
            ? 'جاري إرسال رمز التحقق (OTP)...'
            : method === 'phone' && otpSent
            ? 'جاري التحقق من الرمز المدخل...'
            : 'جاري الاتصال الآمن وتأكيد الهوية...'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 mt-2 text-right" dir="rtl">
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl font-bold text-center">
          {error}
        </div>
      )}

      {method === null ? (
        <div className="space-y-3">
          {/* Google Button */}
          <button
            onClick={() => {
              setMethod('google');
              handleSocialLogin('google');
            }}
            className="w-full bg-white text-black hover:bg-gray-100 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-3 transition-all border border-gray-200 text-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.48 14.99 1 12 1 7.35 1 3.39 3.68 1.48 7.58l3.77 2.92C6.18 7.15 8.86 5.04 12 5.04z" />
              <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.44c-.28 1.48-1.12 2.73-2.38 3.58v2.98h3.85c2.25-2.07 3.58-5.12 3.58-8.71z" />
              <path fill="#FBBC05" d="M5.25 14.5c-.24-.72-.38-1.49-.38-2.3c0-.81.14-1.58.38-2.3L1.48 6.98C.53 8.88 0 11 0 13.2c0 2.2.53 4.32 1.48 6.22l3.77-2.92z" />
              <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.85-2.98c-1.07.72-2.45 1.15-4.11 1.15-3.14 0-5.82-2.11-6.77-5.46L1.48 15.72C3.39 19.62 7.35 23 12 23z" />
            </svg>
            <span>التسجيل السريع بحساب Google / Gmail</span>
          </button>

          {/* Facebook Button */}
          <button
            onClick={() => {
              setMethod('facebook');
              handleSocialLogin('facebook');
            }}
            className="w-full bg-[#1877F2] hover:bg-[#166FE5] text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-3 transition-all text-sm shadow-[0_0_15px_rgba(24,119,242,0.2)]"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            <span>التسجيل بحساب Facebook</span>
          </button>

          {/* Apple Button */}
          <button
            onClick={() => {
              setMethod('apple');
              handleSocialLogin('apple');
            }}
            className="w-full bg-black hover:bg-gray-900 border border-white/20 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-3 transition-all text-sm"
          >
            <span className="text-lg leading-none"></span>
            <span>التسجيل بحساب Apple ID</span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-3">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">أو رقم هاتف مخصص</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Phone Toggle Button */}
          <button
            onClick={() => setMethod('phone')}
            className="w-full bg-white/5 hover:bg-white/10 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2.5 transition-all border border-white/5 text-sm"
          >
            <Phone size={15} className="text-cyan-400" />
            <span>تسجيل الدخول برقم الموبايل الشخصي</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <button
            onClick={() => {
              setMethod(null);
              setOtpSent(false);
              setPhoneNumber('');
              setError('');
            }}
            className="text-xs text-cyan-400 hover:underline flex items-center gap-1 mb-2 font-bold"
          >
            ← العودة لخيارات التسجيل الأخرى
          </button>

          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-1.5 mr-1">رمز الدولة ورقم الموبايل:</label>
                <div className="flex items-center gap-2" dir="ltr">
                  <input
                    type="text"
                    required
                    placeholder="+966"
                    value={countryCode}
                    onChange={(e) => {
                      let val = e.target.value;
                      if (!val.startsWith('+')) {
                        val = '+' + val.replace(/\D/g, '');
                      } else {
                        val = '+' + val.slice(1).replace(/\D/g, '');
                      }
                      setCountryCode(val);
                    }}
                    className="w-24 bg-black/40 border border-white/10 rounded-xl py-3 text-center text-white text-sm font-mono placeholder:text-gray-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                    title="رمز الدولة الدولي مثل +966 أو +20 أو +1"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="100 123 4567"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                    className="flex-grow bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-white text-sm font-mono placeholder:text-gray-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                  />
                </div>
                <p className="text-[10px] text-gray-500 mt-1.5 text-right mr-1">
                  💡 اكتب رمز دولتك في اليسار (مثال: +966 للسعودية، +971 للإمارات، +20 لمصر) ثم رقم هاتفك في اليمين.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-cyan-500/10 text-sm"
              >
                <span>إرسال رمز التحقق OTP</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="bg-cyan-500/5 border border-cyan-500/10 p-3 rounded-xl text-center">
                <p className="text-xs text-gray-400">
                  تم إرسال رمز تحقق مؤقت مكون من 4 أرقام إلى الرقم
                </p>
                <p className="text-sm font-mono font-bold text-cyan-300 mt-1" dir="ltr">
                  {countryCode} {phoneNumber}
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 mb-1.5 mr-1 text-right">كود التحقق (OTP):</label>
                <input
                  type="text"
                  required
                  maxLength={4}
                  placeholder="0 0 0 0"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 text-center text-xl font-mono text-cyan-400 tracking-[0.5em] placeholder:text-gray-600 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-500/10 text-sm"
              >
                <span>تأكيد كود التحقق والتسجيل</span>
              </button>

              <div className="text-center">
                {otpTimer > 0 ? (
                  <p className="text-[11px] text-gray-500">
                    يمكنك إعادة طلب الرمز خلال <span className="font-mono text-cyan-400 font-bold">{otpTimer}</span> ثانية
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setOtpTimer(60);
                      setError('');
                    }}
                    className="text-xs text-cyan-400 hover:underline"
                  >
                    إعادة إرسال رمز التحقق الآن 🔄
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
