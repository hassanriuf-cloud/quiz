/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  RotateCcw, 
  ChevronRight, 
  Timer, 
  CheckCircle2, 
  XCircle, 
  Code, 
  Lightbulb, 
  BrainCircuit,
  LayoutDashboard,
  FolderOpen,
  Users,
  Calendar,
  Award,
  Bell
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { cn } from './lib/utils';
import { QuizTopic, QuizState } from './types/quiz';
import quizDataRaw from './data/questions.json';

const quizData = quizDataRaw as QuizTopic[];

const SECONDS_PER_QUESTION = 15;

export default function App() {
  const [gameState, setGameState] = useState<'home' | 'playing' | 'finished'>('home');
  const [topic, setTopic] = useState<QuizTopic | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);

  const startQuiz = (selectedTopic: QuizTopic) => {
    setTopic(selectedTopic);
    setGameState('playing');
    setCurrentIdx(0);
    setScore(0);
    setAnswers([]);
    setTimeLeft(SECONDS_PER_QUESTION);
    setSelectedAnswer(null);
  };

  const handleNext = useCallback(() => {
    if (!topic) return;
    
    const isCorrect = selectedAnswer === topic.questions[currentIdx].correctAnswer;
    if (isCorrect) setScore(prev => prev + 1);
    
    setAnswers(prev => [...prev, selectedAnswer ?? -1]);
    
    if (currentIdx + 1 < topic.questions.length) {
      setCurrentIdx(prev => prev + 1);
      setTimeLeft(SECONDS_PER_QUESTION);
      setSelectedAnswer(null);
    } else {
      setGameState('finished');
      if (score + (isCorrect ? 1 : 0) === topic.questions.length) {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
  }, [topic, currentIdx, selectedAnswer, score]);

  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0 && selectedAnswer === null) {
      const timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && gameState === 'playing' && selectedAnswer === null) {
      handleNext();
    }
  }, [timeLeft, gameState, selectedAnswer, handleNext]);

  const reset = () => {
    setGameState('home');
    setTopic(null);
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] text-slate-800 font-sans overflow-hidden">
      {/* Navigation Sidebar */}
      <aside className="hidden md:flex w-64 bg-indigo-600 flex-col p-6 text-white">
        <div className="flex items-center gap-3 mb-10 cursor-pointer" onClick={reset}>
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
            <div className="w-6 h-6 bg-indigo-500 rounded-md rotate-45 flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
          </div>
          <span className="font-bold text-xl tracking-tight">PBL.master</span>
        </div>
        
        <nav className="flex-1 space-y-2">
          <div className={cn(
            "p-3 rounded-xl flex items-center gap-3 cursor-pointer transition-colors",
            gameState === 'home' ? "bg-indigo-700/50 text-white" : "text-indigo-100 hover:bg-indigo-700/30"
          )} onClick={reset}>
            <FolderOpen className="w-5 h-5 opacity-80" />
            <span className="font-medium">Active Quizzes</span>
          </div>
          <div className="text-indigo-100 p-3 rounded-xl flex items-center gap-3 hover:bg-indigo-700/30 transition-colors cursor-pointer">
            <Users className="w-5 h-5 opacity-60" />
            <span className="font-medium">Team Progress</span>
          </div>
          <div className="text-indigo-100 p-3 rounded-xl flex items-center gap-3 hover:bg-indigo-700/30 transition-colors cursor-pointer">
            <Calendar className="w-5 h-5 opacity-60" />
            <span className="font-medium">Curriculum</span>
          </div>
          <div className={cn(
            "p-3 rounded-xl flex items-center gap-3 cursor-pointer transition-colors",
            gameState === 'finished' ? "bg-indigo-700/50 text-white" : "text-indigo-100 hover:bg-indigo-700/30"
          )}>
            <Award className="w-5 h-5 opacity-60" />
            <span className="font-medium">Certificates</span>
          </div>
        </nav>

        <div className="mt-auto p-4 bg-indigo-500/30 rounded-2xl border border-indigo-400/30">
          <p className="text-xs font-semibold uppercase tracking-wider mb-2 opacity-70">Next Assessment</p>
          <p className="text-sm font-bold">Module Review 05</p>
          <p className="text-[10px] opacity-80">Friday morning</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-20 px-8 flex items-center justify-between border-b border-slate-200 bg-white/80 backdrop-blur-md z-10">
          <div>
            <h1 className="text-2xl font-black text-slate-900 leading-tight">
              {gameState === 'playing' ? topic?.title : "PBL Learning Hub"}
            </h1>
            <p className="text-sm text-slate-500">
              {gameState === 'playing' 
                ? `Evaluating competency: ${currentIdx + 1} of ${topic?.questions.length}` 
                : "Continuous assessment and module evaluation."}
            </p>
          </div>
          
          <div className="flex items-center gap-6">
            {gameState === 'playing' && (
               <div className="flex items-center gap-3 bg-slate-100 px-4 py-2 rounded-full border border-slate-200">
                <Timer className="w-4 h-4 text-indigo-600" />
                <span className="text-sm font-black text-indigo-600">{timeLeft}s</span>
              </div>
            )}
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-full bg-slate-100 text-slate-400 hover:text-indigo-600 transition-colors">
                <Bell className="w-5 h-5" />
              </button>
              <div className="w-10 h-10 rounded-full bg-amber-400 border-2 border-white shadow-md flex items-center justify-center font-bold text-white">S</div>
            </div>
          </div>
        </header>

        {/* Content View */}
        <div className="p-8 flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {gameState === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="max-w-5xl mx-auto space-y-10"
              >
                <div className="bg-indigo-900 rounded-3xl p-8 text-white shadow-xl shadow-indigo-200 relative overflow-hidden group">
                  <div className="relative z-10 max-w-2xl">
                    <span className="px-3 py-1 bg-emerald-400 text-emerald-950 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
                      Semester 01 • Active Phase
                    </span>
                    <h2 className="text-4xl font-black mb-4 leading-tight">CHALLENGE <br/> YOUR <span className="text-amber-400 italic font-serif">KNOWLEDGE.</span></h2>
                    <p className="text-indigo-200 text-lg mb-8">
                      Select an evaluation module below to begin your project-based assessment. These quizzes are designed to track your progress through the curriculum.
                    </p>
                  </div>
                  <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-indigo-500/20 translate-x-12 rotate-12 group-hover:bg-indigo-500/30 transition-colors" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {quizData.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => startQuiz(t)}
                      className="group bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-indigo-200 hover:-translate-y-1 transition-all text-left flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex justify-between items-start mb-6">
                           <div className="w-12 h-12 bg-slate-50 text-indigo-600 rounded-2xl flex items-center justify-center border border-slate-100 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                              {t.icon === 'Code' && <Code className="w-6 h-6" />}
                              {t.icon === 'Lightbulb' && <Lightbulb className="w-6 h-6" />}
                              {t.icon === 'LayoutDashboard' && <LayoutDashboard className="w-6 h-6" />}
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Project Module</span>
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 mb-2">{t.title}</h3>
                        <p className="text-slate-500 text-sm mb-6">{t.description}</p>
                      </div>

                      <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                        <div className="flex items-center gap-3">
                          <div className="flex -space-x-1">
                            {[1, 2, 3].map(i => (
                              <div key={i} className="w-5 h-5 rounded-full bg-slate-200 border border-white" />
                            ))}
                          </div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Partially Completed</span>
                        </div>
                        <div className="flex items-center gap-1 font-black text-indigo-600 text-sm">
                          Start <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {gameState === 'playing' && topic && (
              <motion.div
                key="playing"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="max-w-3xl mx-auto space-y-8"
              >
                <div className="bg-white rounded-[2rem] p-4 border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-8">
                    <motion.div 
                      className="h-full bg-indigo-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentIdx + 1) / topic.questions.length) * 100}%` }}
                    />
                  </div>
                  
                  <div className="px-6 py-4 space-y-4">
                    <div className="flex items-center gap-2">
                       <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-md text-[10px] font-black uppercase tracking-widest">
                        Task {currentIdx + 1}/{topic.questions.length}
                      </span>
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 leading-tight">
                      {topic.questions[currentIdx].question}
                    </h2>
                  </div>

                  <div className="px-6 pb-6 space-y-3">
                    {topic.questions[currentIdx].options.map((option, i) => {
                      const isSelected = selectedAnswer === i;
                      const isCorrect = i === topic.questions[currentIdx].correctAnswer;
                      const showFeedback = selectedAnswer !== null;

                      return (
                        <button
                          key={i}
                          disabled={showFeedback}
                          onClick={() => setSelectedAnswer(i)}
                          className={cn(
                            "w-full p-6 rounded-2xl border-2 text-left transition-all relative overflow-hidden group flex justify-between items-center",
                            isSelected ? "border-indigo-500 bg-indigo-50 shadow-md" : "border-slate-100 bg-slate-50/50 hover:border-slate-200 hover:bg-white",
                            showFeedback && isCorrect && "border-emerald-500 bg-emerald-50",
                            showFeedback && isSelected && !isCorrect && "border-rose-500 bg-rose-50"
                          )}
                        >
                          <span className={cn(
                            "font-bold text-lg relative z-10",
                            isSelected || (showFeedback && isCorrect) ? "text-slate-900" : "text-slate-600"
                          )}>{option}</span>
                          
                          {showFeedback && isCorrect && (
                            <CheckCircle2 className="w-6 h-6 text-emerald-500 relative z-10" />
                          )}
                          
                          {showFeedback && isSelected && !isCorrect && (
                            <XCircle className="w-6 h-6 text-rose-500 relative z-10" />
                          )}

                          {!showFeedback && (
                            <div className={cn(
                              "w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors",
                              isSelected ? "bg-indigo-500 border-indigo-500" : "border-slate-200 bg-white"
                            )}>
                              {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  disabled={selectedAnswer === null}
                  onClick={handleNext}
                  className={cn(
                    "w-full py-5 rounded-[1.5rem] font-black text-lg transition-all flex items-center justify-center gap-2 border-b-4",
                    selectedAnswer === null 
                      ? "bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed" 
                      : "bg-indigo-600 text-white border-indigo-800 hover:shadow-xl hover:-translate-y-1 active:translate-y-1 active:border-b-0"
                  )}
                >
                  {currentIdx + 1 === topic.questions.length ? 'Finalize Module' : 'Save & Continue'}
                  <ChevronRight className="w-5 h-5" />
                </button>
              </motion.div>
            )}

            {gameState === 'finished' && topic && (
              <motion.div
                key="finished"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-xl mx-auto space-y-10"
              >
                <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-2xl shadow-slate-200/50 text-center flex flex-col items-center">
                  <div className="w-24 h-24 bg-amber-100 rounded-3xl flex items-center justify-center mb-8 rotate-3 shadow-lg shadow-amber-100/50">
                    <Trophy className="text-amber-500 w-12 h-12" />
                  </div>
                  
                  <div className="space-y-2 mb-10">
                    <p className="text-xs font-black uppercase tracking-widest text-emerald-600">Module Passed!</p>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight">EVALUATION <br/> COMPLETE</h2>
                  </div>

                  <div className="w-full grid grid-cols-2 gap-4 mb-10">
                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                      <div className="text-3xl font-black text-slate-900">{score}/{topic.questions.length}</div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Scorecard</p>
                    </div>
                    <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100">
                      <div className="text-3xl font-black text-indigo-600">{Math.round((score / topic.questions.length) * 100)}%</div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Proficiency</p>
                    </div>
                  </div>

                  <button
                    onClick={reset}
                    className="w-full py-5 rounded-[1.5rem] bg-indigo-600 text-white font-black text-lg flex items-center justify-center gap-2 hover:shadow-xl hover:-translate-y-1 transition-all border-b-4 border-indigo-800"
                  >
                    <RotateCcw className="w-5 h-5" />
                    Back to Dashboard
                  </button>
                </div>

                <div className="bg-indigo-900 rounded-3xl p-6 text-white text-center">
                  <h3 className="text-lg font-bold mb-2">Did you know?</h3>
                  <p className="text-sm opacity-80 mb-4">Project-Based Learning improves long-term retention of complex material compared to rote memorization.</p>
                  <div className="text-xs font-black uppercase tracking-widest opacity-60">Source: EduResearch Hub</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}


