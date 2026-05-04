import React, { useState, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, Loader2, Mic } from 'lucide-react';
import { generateAudio, generatePodcastScript } from '../services/ai';

interface PodcastPlayerProps {
  subject: string;
  chapter: string;
  classLevel: string;
}

export const PodcastPlayer: React.FC<PodcastPlayerProps> = ({ subject, chapter, classLevel }) => {
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const script = await generatePodcastScript(subject, chapter, classLevel, language);
      const url = await generateAudio(script);
      if (url) {
        setAudioUrl(url);
      } else {
        setError("Audio generation failed. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => setError("Playback failed."));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const restart = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => setError("Playback failed."));
      setIsPlaying(true);
    }
  };

  return (
    <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 flex flex-col items-center gap-6 shadow-2xl">
      <div className="relative">
        <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-rose-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
          <Mic size={40} />
        </div>
        {isPlaying && (
          <div className="absolute -inset-2 border-2 border-orange-500 rounded-full animate-ping opacity-20" />
        )}
      </div>
      
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-bold text-white">AI Audio Lesson</h3>
        <p className="text-zinc-400 max-w-xs mx-auto">
          Listen to a personalized AI-generated explanation of <strong>{chapter}</strong>.
        </p>
      </div>

      {!audioUrl && !loading && (
        <div className="flex gap-2 p-1 bg-zinc-800 rounded-xl">
          <button
            onClick={() => setLanguage('en')}
            className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
              language === 'en' ? 'bg-orange-500 text-white shadow-lg' : 'text-zinc-500 hover:text-white'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage('hi')}
            className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
              language === 'hi' ? 'bg-orange-500 text-white shadow-lg' : 'text-zinc-500 hover:text-white'
            }`}
          >
            Hindi
          </button>
        </div>
      )}

      {error && (
        <div className="bg-rose-500/10 border border-rose-500/20 text-rose-500 text-sm px-4 py-2 rounded-lg">
          {error}
        </div>
      )}

      {!audioUrl ? (
        <div className="flex flex-col items-center gap-4 w-full">
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-orange-500/20"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Play size={20} fill="currentColor" />}
            {loading ? 'Preparing Audio...' : 'Generate AI Podcast'}
          </button>
          {loading && (
            <p className="text-xs text-zinc-500 animate-pulse">
              Our AI is narrating the chapter. This usually takes 10-15 seconds...
            </p>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-6 w-full">
          <div className="flex items-center gap-6">
            <button
              onClick={restart}
              className="p-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-full transition-all hover:rotate-[-45deg]"
              title="Restart"
            >
              <RotateCcw size={24} />
            </button>
            <button
              onClick={togglePlay}
              className="p-6 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-all transform hover:scale-110 shadow-xl shadow-orange-500/30"
            >
              {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" />}
            </button>
          </div>
          
          <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-orange-500 transition-all duration-300" 
              style={{ width: isPlaying ? '100%' : '0%' }} 
            />
          </div>

          <audio
            ref={audioRef}
            src={audioUrl}
            onEnded={() => setIsPlaying(false)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="hidden"
          />

          <button
            onClick={() => {
              setAudioUrl(null);
              setIsPlaying(false);
            }}
            className="text-xs text-zinc-500 hover:text-white transition-colors"
          >
            Change Language / Regenerate
          </button>
        </div>
      )}
    </div>
  );
};
