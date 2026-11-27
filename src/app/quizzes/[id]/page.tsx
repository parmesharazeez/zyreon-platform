'use client';

import React, { useState } from 'react';
import { CheckCircle, XCircle, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { ai } from '@/lib/ai';
import { useParams, useRouter } from 'next/navigation';
import { QUIZZES } from '@/data/zyreon';

export default function QuizDetailPage() {
  const params = useParams();
  const router = useRouter();
  const quizId = params.id as string;
  const quiz = QUIZZES.find((q) => q.id === quizId) || QUIZZES[0];

  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = quiz.questions[currentStep];

  const handleOptionSelect = async (index: number) => {
    if (isLocked) return;
    setSelectedOption(index);
    setIsLocked(true);

    const isCorrect = index === currentQuestion.answer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setFeedback('Correct. Solid intuition.');
    } else {
      setFeedback('Checking explanation…');
      try {
        const response = await ai.generateText(
          `Question: ${currentQuestion.text}\nCorrect Answer: ${currentQuestion.options[currentQuestion.answer]}\nStudent Answer: ${currentQuestion.options[index]}\n\nExplain concisely why the chosen answer is wrong and why the correct one is right.`,
          'You are the Zyreon AI Tutor. Be crisp, direct, and helpful.'
        );
        setFeedback(response.content);
      } catch {
        setFeedback(
          `Not quite — the correct answer is "${currentQuestion.options[currentQuestion.answer]}".`
        );
      }
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setFeedback(null);
    setIsLocked(false);
    if (currentStep < quiz.questions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const pct = Math.round((score / quiz.questions.length) * 100);
    return (
      <section className="band">
        <div className="wrap">
          <div className="done">
            <div className="done__mark" aria-hidden="true">
              {pct}%
            </div>
            <p className="label">{quiz.title} &middot; Complete</p>
            <h1 className="done__title" style={{ marginBottom: '14px' }}>
              You scored {score} of {quiz.questions.length}.
            </h1>
            <p className="lead" style={{ marginBottom: '28px' }}>
              {score === quiz.questions.length
                ? 'Clean sweep. Move into a graded mission to put this into code.'
                : 'Review any missed concepts in the AI Lab or rerun the diagnostic.'}
            </p>
            <div className="hero__actions">
              <button
                type="button"
                onClick={() => router.push('/quizzes')}
                className="btn btn--ghost"
              >
                Back to Quizzes
              </button>
              <button
                type="button"
                onClick={() => {
                  setCurrentStep(0);
                  setScore(0);
                  setIsFinished(false);
                  setSelectedOption(null);
                  setFeedback(null);
                  setIsLocked(false);
                }}
                className="btn btn--accent"
              >
                <RotateCcw size={15} />
                Try Again
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const progressPct = ((currentStep + 1) / quiz.questions.length) * 100;

  return (
    <section className="band band--tight">
      <div className="wrap" style={{ maxWidth: '780px' }}>
        <p className="label">{quiz.title}</p>

        <div className="progress" aria-hidden="true">
          <span className="progress__bar">
            <span className="progress__fill" style={{ width: `${progressPct}%` }} />
          </span>
          <span className="progress__count">
            {currentStep + 1} of {quiz.questions.length}
          </span>
        </div>

        <h1 className="mb-8" style={{ fontSize: 'clamp(24px, 3.2vw, 38px)' }}>
          {currentQuestion.text}
        </h1>

        <div className="choices mb-6">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedOption === index;
            const isCorrect = index === currentQuestion.answer;
            let borderClass = 'border-[var(--rule-strong)] bg-[var(--paper)]';
            if (isLocked) {
              if (isCorrect) borderClass = 'border-emerald-700 bg-emerald-50';
              else if (isSelected) borderClass = 'border-[var(--accent)] bg-[var(--stone)]';
              else borderClass = 'border-[var(--rule)] opacity-60';
            }

            return (
              <button
                key={index}
                type="button"
                onClick={() => handleOptionSelect(index)}
                disabled={isLocked}
                className={`w-full text-left p-4 border rounded-[2px] flex items-center justify-between gap-4 transition cursor-pointer ${borderClass}`}
              >
                <span className="text-base">{option}</span>
                {isLocked && isCorrect && <CheckCircle size={18} className="text-emerald-700 shrink-0" />}
                {isLocked && isSelected && !isCorrect && (
                  <XCircle size={18} className="text-[var(--accent)] shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {feedback && (
          <div className="p-4 mb-6 bg-[var(--stone)] border border-[var(--rule-strong)] flex gap-3 items-start">
            <Sparkles size={17} className="text-[var(--accent)] shrink-0 mt-0.5" />
            <p className="small text-[var(--ink-soft)] m-0">{feedback}</p>
          </div>
        )}

        <div className="flex justify-between items-center pt-4 border-t border-[var(--rule)]">
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--muted)]">
            Score: {score * 100} XP
          </span>
          <button
            type="button"
            onClick={handleNext}
            disabled={!isLocked}
            className="btn"
          >
            {currentStep < quiz.questions.length - 1 ? 'Next Question' : 'See Results'}
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
