'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, ArrowRight, Trophy, RotateCcw } from 'lucide-react';
import { ai } from '@/lib/ai';
import { useParams, useRouter } from 'next/navigation';

interface Question {
  id: string;
  text: string;
  options: string[];
  answer: number;
}

const MOCK_QUIZZES: Record<string, { title: string, questions: Question[] }> = {
  'ai-fundamentals': {
    title: 'AI Fundamentals',
    questions: [
      {
        id: 'q1',
        text: 'Which of the following best describes "Deep Learning"?',
        options: [
          'A simple linear regression model',
          'Neural networks with many hidden layers',
          'A rule-based system with if-then statements',
          'A database management technique'
        ],
        answer: 1
      },
      {
        id: 'q2',
        text: 'What is the primary purpose of a "Loss Function" in training a model?',
        options: [
          'To increase the training speed',
          'To save memory during inference',
          'To measure the difference between predicted and actual values',
          'To encrypt the model weights'
        ],
        answer: 2
      },
      {
        id: 'q3',
        text: 'The "Attention Mechanism" is the core of which architecture?',
        options: [
          'Convolutional Neural Networks (CNN)',
          'Recurrent Neural Networks (RNN)',
          'Transformers',
          'Decision Trees'
        ],
        answer: 2
      }
    ]
  }
};

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const quizId = params.id as string;
  const quiz = MOCK_QUIZZES[quizId] || MOCK_QUIZZES['ai-fundamentals'];

  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = quiz.questions[currentStep];

  const handleOptionSelect = async (index: number) => {
    if (isLocked) return;
    setSelectedOption(index);
    setIsLocked(true);

    const isCorrect = index === currentQuestion.answer;
    if (isCorrect) {
      setScore(prev => prev + 1);
      setFeedback('Correct! You nailed it.');
    } else {
      setIsEvaluating(true);
      try {
        const response = await ai.generateText(
          `Question: ${currentQuestion.text}\nCorrect Answer: ${currentQuestion.options[currentQuestion.answer]}\nStudent Answer: ${currentQuestion.options[index]}\n\nExplain why the student's answer is wrong and why the correct one is right. Be concise and encouraging.`,
          'You are the Zyreon AI Tutor. Explain a quiz mistake to a Gen-Z student.'
        );
        setFeedback(response.content);
      } catch (error) {
        setFeedback('That is incorrect. Keep pushing!');
      } finally {
        setIsEvaluating(false);
      }
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setFeedback(null);
    setIsLocked(false);
    if (currentStep < quiz.questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-zyreon-black text-white flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full glass p-12 rounded-[3rem] border border-white/10 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-zyreon-accent" />
          <Trophy size={80} className="mx-auto mb-8 text-zyreon-accent animate-bounce" />
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">Quiz Complete!</h1>
          <div className="text-8xl font-black text-zyreon-accent mb-8">
            {Math.round((score / quiz.questions.length) * 100)}%
          </div>
          <p className="text-xl text-white/50 mb-12">
            You got {score} out of {quiz.questions.length} questions correct.
            {score === quiz.questions.length ? ' Absolutely flawless execution.' : ' You are getting dangerous.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.push('/quizzes')}
              className="px-8 py-4 glass rounded-full font-bold hover:bg-white/10 transition-all"
            >
              Back to Quizzes
            </button>
            <button
              onClick={() => {
                setCurrentStep(0);
                setScore(0);
                setIsFinished(false);
                setSelectedOption(null);
                setFeedback(null);
                setIsLocked(false);
              }}
              className="px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-zyreon-accent transition-all"
            >
              <div className="flex items-center gap-2">
                <RotateCcw size={20} />
                Try Again
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zyreon-black text-white flex flex-col items-center justify-center p-6">
      <div className="max-w-3xl w-full">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 glass rounded-full text-xs font-mono text-white/60">
              QUESTION {currentStep + 1} / {quiz.questions.length}
            </div>
            <div className="h-1 w-32 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-zyreon-accent"
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / quiz.questions.length) * 100}%` }}
              />
            </div>
          </div>
          <div className="text-zyreon-accent font-bold font-mono">
            XP: {score * 100}
          </div>
        </div>

        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight">
            {currentQuestion.text}
          </h2>

          <div className="grid grid-cols-1 gap-4">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedOption === index;
              const isCorrect = index === currentQuestion.answer;
              const showResult = isLocked;

              return (
                <button
                  key={index}
                  onClick={() => handleOptionSelect(index)}
                  disabled={isLocked}
                  className={`group relative p-6 rounded-3xl text-left transition-all duration-300 border-2 ${
                    !showResult ? 'glass border-white/10 hover:border-zyreon-accent/50' :
                    isCorrect ? 'bg-green-500/20 border-green-500 text-green-400' :
                    isSelected && !isCorrect ? 'bg-red-500/20 border-red-500 text-red-400' :
                    'glass border-white/10 opacity-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium">{option}</span>
                    {showResult && isCorrect && <CheckCircle size={20} />}
                    {showResult && isSelected && !isCorrect && <XCircle size={20} />}
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 rounded-3xl glass border border-white/10 flex gap-4 items-start"
              >
                <div className={`p-2 rounded-xl ${feedback.includes('Correct') ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                  <Sparkles size={20} />
                </div>
                <div>
                  <p className="text-white/80 leading-relaxed">{feedback}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-end">
            <button
              onClick={handleNext}
              disabled={!isLocked}
              className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-zyreon-accent transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 flex items-center gap-2"
            >
              {currentStep < quiz.questions.length - 1 ? 'Next Question' : 'See Results'}
              <ArrowRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
