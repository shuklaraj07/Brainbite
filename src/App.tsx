import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useParams, Link } from 'react-router-dom';
import { 
  BookOpen, 
  Zap, 
  Beaker, 
  Calculator, 
  Dna, 
  BarChart3, 
  Briefcase, 
  TrendingUp, 
  History, 
  Gavel, 
  Search, 
  CheckCircle2, 
  Bookmark, 
  ChevronRight,
  Menu,
  X,
  Moon,
  Sun,
  LayoutDashboard,
  GraduationCap,
  PlayCircle,
  FileText,
  Mic2,
  HelpCircle,
  TrendingUp as ProgressIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { SYLLABUS } from './data/syllabus';
import { useProgress } from './hooks/useProgress';
import { generateNotes, searchSyllabus } from './services/ai';
import { PodcastPlayer } from './components/PodcastPlayer';
import { Quiz } from './components/Quiz';
import { ProgressDashboard } from './components/ProgressDashboard';
import { cn } from './lib/utils';
import { Stream, ClassLevel } from './types';

const IconMap: Record<string, any> = {
  Zap, Beaker, Calculator, BookOpen, Dna, BarChart3, Briefcase, TrendingUp, History, Gavel
};

// --- Components ---

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.length > 2) {
      searchSyllabus(query, SYLLABUS).then(setResults);
    } else {
      setResults([]);
    }
  }, [query]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-black/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <BookOpen className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">Brainbite</span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input
              type="text"
              placeholder="Search subjects, chapters..."
              className="bg-zinc-900 border border-zinc-800 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-orange-500 w-64"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsSearchOpen(true)}
            />
            
            <AnimatePresence>
              {isSearchOpen && results.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full mt-2 w-full glass rounded-2xl shadow-2xl overflow-hidden z-50"
                >
                  {results.map((res, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setIsSearchOpen(false);
                        setQuery('');
                        navigate(`/subject/${res.class}/${res.stream}/${res.subjectId || res.id}`);
                      }}
                      className="w-full px-5 py-4 text-left hover:bg-white/5 flex flex-col border-b border-white/5 last:border-0 transition-colors"
                    >
                      <span className="text-sm font-bold text-white">{res.name}</span>
                      <span className="text-xs text-zinc-500 mt-1 uppercase tracking-wider">{res.type} • Class {res.class} {res.stream !== 'General' && `• ${res.stream}`}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <button className="p-2 text-zinc-400 hover:text-white transition-colors">
            <Moon size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

const StreamSelection = () => {
  const { setStream, setClass } = useProgress();
  const navigate = useNavigate();
  const [selectedClass, setSelectedClass] = useState<ClassLevel | null>(null);

  const streams = [
    { id: 'PCM', name: 'Science (PCM)', desc: 'Physics, Chemistry, Mathematics' },
    { id: 'PCB', name: 'Science (PCB)', desc: 'Physics, Chemistry, Biology' },
    { id: 'Commerce', name: 'Commerce', desc: 'Accountancy, Business, Economics' },
    { id: 'Arts', name: 'Arts / Humanities', desc: 'History, Pol Science, Geography' },
  ];

  const classes: { id: ClassLevel; name: string }[] = [
    { id: '9', name: 'Class 9' },
    { id: '10', name: 'Class 10' },
    { id: '11', name: 'Class 11' },
    { id: '12', name: 'Class 12' },
  ];

  const handleClassSelect = (cls: ClassLevel) => {
    if (cls === '9' || cls === '10') {
      setClass(cls);
      setStream('General');
      navigate('/dashboard');
    } else {
      setSelectedClass(cls);
    }
  };

  const handleStreamSelect = (stream: Stream) => {
    if (selectedClass) {
      setClass(selectedClass);
      setStream(stream);
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px] -z-10" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full text-center space-y-12"
      >
        <div className="space-y-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-sm font-medium mb-4"
          >
            Smart CBSE Learning Platform
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
            Master Your <span className="gradient-text">Future</span>
          </h1>
          <p className="text-zinc-400 text-xl max-w-2xl mx-auto">
            {!selectedClass 
              ? "Select your class to begin your learning journey."
              : `Select your stream for Class ${selectedClass} to access specialized content.`
            }
          </p>
        </div>

        {!selectedClass ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {classes.map((c, idx) => (
              <motion.button
                key={c.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * idx }}
                onClick={() => handleClassSelect(c.id)}
                className="glass rounded-3xl p-8 flex flex-col items-center justify-center gap-4 hover:border-orange-500/50 transition-all group"
              >
                <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all">
                  <GraduationCap size={32} />
                </div>
                <span className="text-xl font-bold text-white">{c.name}</span>
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {streams.map((s, idx) => (
                <motion.div 
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx }}
                  className="glass rounded-3xl p-8 text-left hover:border-orange-500/50 transition-all group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <GraduationCap size={80} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{s.name}</h3>
                  <p className="text-zinc-500 text-sm mb-8 leading-relaxed">{s.desc}</p>
                  <button
                    onClick={() => handleStreamSelect(s.id as Stream)}
                    className="w-full py-3 bg-zinc-800 hover:bg-orange-500 text-white rounded-xl font-bold transition-all transform hover:scale-105 active:scale-95"
                  >
                    Select Stream
                  </button>
                </motion.div>
              ))}
            </div>
            <button 
              onClick={() => setSelectedClass(null)}
              className="text-zinc-500 hover:text-white transition-colors flex items-center gap-2 mx-auto"
            >
              ← Back to Class Selection
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

const Dashboard = () => {
  const { progress } = useProgress();
  const navigate = useNavigate();

  if (!progress.selectedStream || !progress.selectedClass) {
    return <StreamSelection />;
  }

  const subjects = SYLLABUS[progress.selectedClass][progress.selectedStream];

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">My <span className="gradient-text">Dashboard</span></h2>
          <p className="text-zinc-500 text-lg mt-2">Class {progress.selectedClass} {progress.selectedStream !== 'General' && `• ${progress.selectedStream}`}</p>
        </div>
        <div className="flex gap-4">
          <Link 
            to="/progress"
            className="px-6 py-2 bg-orange-500 text-white rounded-xl text-sm font-bold hover:bg-orange-600 transition-all flex items-center gap-2"
          >
            <ProgressIcon size={18} />
            View Progress
          </Link>
          <button 
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-sm font-medium text-zinc-400 hover:text-white hover:border-zinc-700 transition-all"
          >
            Change Class
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {subjects.map((subj, idx) => {
          const Icon = IconMap[subj.icon] || BookOpen;
          const completedCount = subj.chapters.filter(c => progress.completedChapters.includes(c.id)).length;
          const progressPercent = subj.chapters.length > 0 ? (completedCount / subj.chapters.length) * 100 : 0;

          return (
            <motion.div
              key={subj.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link
                to={`/subject/${progress.selectedClass}/${progress.selectedStream}/${subj.id}`}
                className="glass rounded-3xl p-8 hover:bg-zinc-800/30 transition-all group relative block overflow-hidden"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="p-4 bg-orange-500/10 rounded-2xl text-orange-500 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                    <Icon size={28} />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-zinc-800/50 flex items-center justify-center text-zinc-500 group-hover:text-white transition-colors">
                    <ChevronRight size={20} />
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2">{subj.name}</h3>
                <p className="text-sm text-zinc-500 mb-8">{subj.chapters.length} Chapters • CBSE Curriculum</p>

                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-semibold uppercase tracking-wider">
                    <span className="text-zinc-500">Completion</span>
                    <span className="text-orange-500">{Math.round(progressPercent)}%</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-800/50 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      className="h-full bg-gradient-to-r from-orange-500 to-rose-500"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

const SubjectView = () => {
  const { classId, streamId, subjectId } = useParams();
  const { progress, toggleComplete, toggleBookmark } = useProgress();
  const navigate = useNavigate();

  const subject = SYLLABUS[classId as ClassLevel]?.[streamId as Stream]?.find(s => s.id === subjectId);

  if (!subject) return <div className="p-8 text-white">Subject not found</div>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex items-center gap-2 text-sm text-zinc-500 mb-4">
        <Link to="/dashboard" className="hover:text-white">Dashboard</Link>
        <ChevronRight size={14} />
        <span className="text-white">{subject.name}</span>
      </div>

      <h1 className="text-4xl font-bold text-white mb-8">{subject.name} Syllabus</h1>

      <div className="space-y-4">
        {subject.chapters.map((chap, i) => {
          const isCompleted = progress.completedChapters.includes(chap.id);
          const isBookmarked = progress.bookmarks.includes(chap.id);

          return (
            <div 
              key={chap.id}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center gap-4 hover:border-zinc-700 transition-colors"
            >
              <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-zinc-400 font-bold">
                {i + 1}
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-white truncate">{chap.title}</h3>
                <p className="text-sm text-zinc-500 truncate">{chap.description}</p>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => toggleBookmark(chap.id)}
                  className={cn("p-2 rounded-lg transition-colors", isBookmarked ? "text-orange-500 bg-orange-500/10" : "text-zinc-500 hover:bg-zinc-800")}
                >
                  <Bookmark size={20} fill={isBookmarked ? "currentColor" : "none"} />
                </button>
                <button 
                  onClick={() => toggleComplete(chap.id)}
                  className={cn("p-2 rounded-lg transition-colors", isCompleted ? "text-green-500 bg-green-500/10" : "text-zinc-500 hover:bg-zinc-800")}
                >
                  <CheckCircle2 size={20} />
                </button>
                <Link 
                  to={`/chapter/${classId}/${streamId}/${subjectId}/${chap.id}`}
                  className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  Study
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ChapterView = () => {
  const { classId, streamId, subjectId, chapterId } = useParams();
  const { progress, toggleComplete } = useProgress();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'notes' | 'video' | 'podcast' | 'quiz'>('notes');
  const [notes, setNotes] = useState<string>('');
  const [loadingNotes, setLoadingNotes] = useState(false);

  const subject = SYLLABUS[classId as ClassLevel]?.[streamId as Stream]?.find(s => s.id === subjectId);
  const chapter = subject?.chapters.find(c => c.id === chapterId);

  useEffect(() => {
    if (chapter && activeTab === 'notes' && !notes) {
      setLoadingNotes(true);
      generateNotes(subject!.name, chapter.title, classId!).then(res => {
        setNotes(res);
        setLoadingNotes(false);
      });
    }
  }, [chapter, activeTab]);

  if (!chapter) return <div className="p-8 text-white">Chapter not found</div>;

  const isCompleted = progress.completedChapters.includes(chapter.id);

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-sm text-zinc-500 mb-2">
            <Link to={`/subject/${classId}/${streamId}/${subjectId}`} className="hover:text-white">{subject?.name}</Link>
            <ChevronRight size={14} />
            <span className="text-white">Chapter {chapter.id.split('-').pop()}</span>
          </div>
          <h1 className="text-3xl font-bold text-white">{chapter.title}</h1>
        </div>
        
        <button 
          onClick={() => toggleComplete(chapter.id)}
          className={cn(
            "flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all",
            isCompleted ? "bg-green-500 text-white" : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
          )}
        >
          <CheckCircle2 size={20} />
          {isCompleted ? 'Completed' : 'Mark as Done'}
        </button>
      </div>

      <div className="flex border-b border-zinc-800 mb-8 overflow-x-auto">
        {[
          { id: 'notes', label: 'Written Notes', icon: FileText },
          { id: 'video', label: 'Video Lecture', icon: PlayCircle },
          { id: 'podcast', label: 'AI Podcast', icon: Mic2 },
          { id: 'quiz', label: 'Practice Quiz', icon: HelpCircle },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-all whitespace-nowrap",
              activeTab === tab.id ? "border-orange-500 text-orange-500" : "border-transparent text-zinc-500 hover:text-white"
            )}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="min-h-[400px]">
        {activeTab === 'notes' && (
          <div className="prose prose-invert prose-orange max-w-none bg-zinc-900/50 border border-zinc-800 rounded-2xl p-8">
            {loadingNotes ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="w-12 h-12 border-4 border-orange-500/20 border-t-orange-500 rounded-full animate-spin" />
                <p className="text-zinc-500">Generating AI notes for you...</p>
              </div>
            ) : (
              <ReactMarkdown>{notes}</ReactMarkdown>
            )}
          </div>
        )}

        {activeTab === 'video' && (
          <div className="space-y-6">
            <div className="aspect-video w-full bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl relative group flex flex-col items-center justify-center p-8 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-rose-500/10 opacity-50" />
              <PlayCircle size={64} className="text-orange-500 mb-4 relative z-10" />
              <h3 className="text-xl font-bold text-white mb-2 relative z-10">Video Lecture Ready</h3>
              <p className="text-zinc-400 mb-6 max-w-md relative z-10">
                Due to YouTube's security policies, some educational videos are best viewed directly on their platform.
              </p>
              <a 
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`CBSE Class ${classId} ${subject?.name} ${chapter.title} lecture`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-zinc-200 transition-all transform hover:scale-105 relative z-10 flex items-center gap-2"
              >
                Watch on YouTube <ChevronRight size={18} />
              </a>
            </div>
            
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 flex items-start gap-4">
              <div className="p-3 bg-orange-500/10 rounded-xl text-orange-500">
                <LayoutDashboard size={24} />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Curated Learning Path</h4>
                <p className="text-sm text-zinc-500">
                  We've prepared a direct search for <strong>{subject?.name}</strong> concepts. 
                  Click the button above to access top-rated lectures from verified educators.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'podcast' && (
          <div className="max-w-xl mx-auto py-12">
            <PodcastPlayer 
              subject={subject!.name} 
              chapter={chapter.title} 
              classLevel={classId!} 
            />
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="py-8">
            <Quiz 
              chapterId={chapter.id}
              subject={subject!.name} 
              chapter={chapter.title} 
              classLevel={classId!} 
            />
          </div>
        )}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-orange-500/30 selection:text-orange-500">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<StreamSelection />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/progress" element={
              <div className="container mx-auto px-4 py-12">
                <div className="mb-10">
                  <h2 className="text-4xl font-extrabold text-white tracking-tight">Learning <span className="gradient-text">Progress</span></h2>
                  <p className="text-zinc-500 text-lg mt-2">Track your journey and performance across all subjects.</p>
                </div>
                <ProgressDashboard />
              </div>
            } />
            <Route path="/subject/:classId/:streamId/:subjectId" element={<SubjectView />} />
            <Route path="/chapter/:classId/:streamId/:subjectId/:chapterId" element={<ChapterView />} />
          </Routes>
        </main>
        
        <footer className="border-t border-zinc-900 py-12 mt-20">
          <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-zinc-800 rounded flex items-center justify-center">
                <BookOpen className="text-zinc-400" size={14} />
              </div>
              <span className="font-bold text-zinc-400">Brainbite</span>
            </div>
            <p className="text-zinc-600 text-sm">© 2026 Brainbite AI. Empowering CBSE students with smart learning.</p>
            <div className="flex gap-6 text-zinc-600 text-sm">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
              <a href="#" className="hover:text-white">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
