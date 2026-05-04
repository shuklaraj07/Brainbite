import React, { useState, useEffect } from 'react';
import { generateQuiz } from '../services/ai';
import { Question } from '../types';
import { Loader2, CheckCircle2, XCircle, RefreshCw, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useProgress } from '../hooks/useProgress';

interface QuizProps {
  chapterId: string; // Added chapterId
  subject: string;
  chapter: string;
  classLevel: string;
}

export const Quiz: React.FC<QuizProps> = ({ chapterId, subject, chapter, classLevel }) => {
  const { saveQuizScore } = useProgress();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const fetchQuiz = async () => {
    setLoading(true);
    setQuizCompleted(false);
    setScore(0);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setShowFeedback(false);
    
    const data = await generateQuiz(subject, chapter, classLevel);
    setQuestions(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchQuiz();
  }, [subject, chapter, classLevel]);

  const handleOptionSelect = (index: number) => {
    if (showFeedback) return;
    setSelectedOption(index);
    setShowFeedback(true);
    
    const isCorrect = index === questions[currentQuestionIndex].correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      setQuizCompleted(true);
      saveQuizScore(chapterId, score, questions.length);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <Loader2 className="animate-spin text-orange-500" size={40} />
        <p className="text-zinc-400 animate-pulse">Generating your practice quiz...</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-zinc-400 mb-4">Could not generate quiz at this time.</p>
        <button 
          onClick={fetchQuiz}
          className="px-6 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (quizCompleted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl mx-auto text-center py-10 bg-zinc-900/50 rounded-3xl border border-zinc-800 p-8"
      >
        <div className="w-20 h-20 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="text-orange-500" size={40} />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Quiz Completed!</h2>
        <p className="text-zinc-400 mb-8 text-lg">
          You scored <span className="text-orange-500 font-bold">{score}</span> out of <span className="font-bold">{questions.length}</span>
        </p>
        
        <div className="flex flex-col gap-3">
          <button 
            onClick={fetchQuiz}
            className="w-full py-4 bg-orange-500 text-white rounded-2xl font-bold hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw size={20} />
            Retake Quiz
          </button>
        </div>
      </motion.div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center">
            <HelpCircle className="text-orange-500" size={20} />
          </div>
          <div>
            <h3 className="text-white font-bold">Practice Quiz</h3>
            <p className="text-xs text-zinc-500">Question {currentQuestionIndex + 1} of {questions.length}</p>
          </div>
        </div>
        <div className="text-sm font-mono text-orange-500 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20">
          Score: {score}
        </div>
      </div>

      <div className="bg-zinc-900/50 rounded-3xl border border-zinc-800 p-8 mb-6">
        <h4 className="text-xl text-white font-medium mb-8 leading-relaxed">
          {currentQuestion.question}
        </h4>

        <div className="grid gap-3">
          {currentQuestion.options.map((option, index) => {
            const isCorrect = index === currentQuestion.correctAnswer;
            const isSelected = index === selectedOption;
            
            let buttonClass = "w-full p-5 rounded-2xl text-left transition-all border flex items-center justify-between group ";
            
            if (showFeedback) {
              if (isCorrect) {
                buttonClass += "bg-emerald-500/20 border-emerald-500/50 text-emerald-400";
              } else if (isSelected) {
                buttonClass += "bg-rose-500/20 border-rose-500/50 text-rose-400";
              } else {
                buttonClass += "bg-zinc-800/30 border-zinc-800 text-zinc-500 opacity-50";
              }
            } else {
              buttonClass += "bg-zinc-800/50 border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:border-zinc-700";
            }

            return (
              <button
                key={index}
                onClick={() => handleOptionSelect(index)}
                disabled={showFeedback}
                className={buttonClass}
              >
                <span className="flex-1">{option}</span>
                {showFeedback && isCorrect && <CheckCircle2 size={20} className="text-emerald-500" />}
                {showFeedback && isSelected && !isCorrect && <XCircle size={20} className="text-rose-500" />}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {showFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="space-y-6"
          >
            <div className={`p-6 rounded-2xl border ${
              selectedOption === currentQuestion.correctAnswer 
                ? 'bg-emerald-500/10 border-emerald-500/20' 
                : 'bg-zinc-800/50 border-zinc-800'
            }`}>
              <p className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-2">Explanation</p>
              <p className="text-zinc-300 leading-relaxed">{currentQuestion.explanation}</p>
            </div>

            <button
              onClick={handleNextQuestion}
              className="w-full py-4 bg-white text-black rounded-2xl font-bold hover:bg-zinc-200 transition-all flex items-center justify-center gap-2"
            >
              {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
