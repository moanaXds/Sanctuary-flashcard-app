/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, AlertCircle, CheckCircle, Sparkles, HelpCircle } from 'lucide-react';
import { Deck, Card } from '../types';

interface StudySessionProps {
  deck: Deck;
  onBack: () => void;
  onUpdateCardConfidence: (deckId: string, cardId: string, confidence: 'review' | 'good' | 'mastered') => void;
  loopCards: boolean;
}

export function StudySession({
  deck,
  onBack,
  onUpdateCardConfidence,
  loopCards
}: StudySessionProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [animatingDir, setAnimatingDir] = useState<'left' | 'right' | null>(null);

  // Restart selection if index gets out of bounds
  useEffect(() => {
    if (currentIdx >= deck.cards.length) {
      setCurrentIdx(0);
    }
  }, [deck.cards, currentIdx]);

  if (deck.cards.length === 0) {
    return (
      <div id="study-empty" className="w-full max-w-md mx-auto flex flex-col items-center justify-center p-8 mt-12 bg-surface rounded-[2rem] neo-convex">
        <AlertCircle className="w-16 h-16 text-primary mb-4 opacity-75" />
        <h2 className="text-display-lg-mobile font-bold text-center text-primary mb-2">Empty Deck</h2>
        <p className="text-body-md text-outline text-center mb-6 max-w-xs">
          This deck does not contain any cards yet. Please add some flashcards in the "Your Library" tab to start learning.
        </p>
        <button
          onClick={onBack}
          className="px-8 py-3.5 rounded-full bg-primary text-on-primary text-body-lg font-bold hover:brightness-105 active:scale-95 transition-all text-center"
        >
          Go to Library
        </button>
      </div>
    );
  }

  const currentCard = deck.cards[currentIdx];

  const handleNext = () => {
    setIsFlipped(false);
    setAnimatingDir('right');
    
    setTimeout(() => {
      if (currentIdx < deck.cards.length - 1) {
        setCurrentIdx(currentIdx + 1);
      } else if (loopCards) {
        setCurrentIdx(0);
      }
      setAnimatingDir(null);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setAnimatingDir('left');

    setTimeout(() => {
      if (currentIdx > 0) {
        setCurrentIdx(currentIdx - 1);
      } else if (loopCards) {
        setCurrentIdx(deck.cards.length - 1);
      }
      setAnimatingDir(null);
    }, 150);
  };

  const selectConfidence = (level: 'review' | 'good' | 'mastered') => {
    onUpdateCardConfidence(deck.id, currentCard.id, level);
    
    // Aesthetic auto-advance with subtle delay so user sees feedback choice
    setTimeout(() => {
      handleNext();
    }, 500);
  };

  // Counting confidence levels for deck summary details
  const reviewCount = deck.cards.filter(c => c.confidence === 'review').length;
  const goodCount = deck.cards.filter(c => c.confidence === 'good').length;
  const masteredCount = deck.cards.filter(c => c.confidence === 'mastered').length;
  const totalConfidenceSet = deck.cards.filter(c => c.confidence).length;

  return (
    <div id="study-session" className="w-full max-w-md mx-auto flex flex-col items-center">
      
      {/* Back button and study metadata */}
      <div id="study-top-nav" className="w-full flex items-center justify-between mb-2 px-1">
        <button
          id="study-back-btn"
          onClick={onBack}
          className="p-3 bg-surface rounded-full text-primary neo-convex hover:bg-surface-container-low transition-colors active:scale-90"
          title="Back to Library"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="text-label-caps font-bold text-outline uppercase tracking-widest text-[11px]">
          Confidence Tracker: {totalConfidenceSet}/{deck.cards.length}
        </span>
      </div>

      {/* Deck Header matching image 1 view list */}
      <div id="study-header" className="w-full text-center mb-8">
        <h2 id="study-deck-title" className="text-display-lg-mobile font-bold text-primary mb-2 line-clamp-1">
          {deck.title}
        </h2>
        <div id="study-progress-pill" className="inline-block px-4 py-1.5 rounded-full border border-outline-variant/60 bg-surface">
          <p className="text-label-caps text-on-surface-variant font-bold uppercase tracking-widest text-[11px]">
            Card {currentIdx + 1} of {deck.cards.length}
          </p>
        </div>
      </div>

      {/* 3D Flip Flashcard Centerpiece */}
      <div 
        id="card-animation-viewport"
        className={`w-full aspect-[4/5] perspective-1000 transition-all duration-200 ${
          animatingDir === 'right' ? 'translate-x-12 opacity-0' : 
          animatingDir === 'left' ? '-translate-x-12 opacity-0' : 'translate-x-0 opacity-100'
        }`}
      >
        <div 
          id="flashcard-3d-flipper"
          className={`w-full h-full relative transform-style-3d transition-transform duration-500 ease-out cursor-pointer ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* FRONT Side (Question) */}
          <div 
            id="card-front-face"
            className="absolute inset-0 w-full h-full bg-tertiary-fixed rounded-[2rem] p-8 flex flex-col justify-between card-shadow border border-white/60 backface-hidden"
          >
            {/* Soft decorative header */}
            <div className="flex justify-between items-center text-outline opacity-65">
              <span className="text-label-caps font-bold uppercase text-[10px] tracking-wider">Question Prompt</span>
              <HelpCircle className="w-4 h-4" />
            </div>

            {/* Central question text */}
            <div className="flex-1 flex items-center justify-center text-center px-4">
              <p className="text-card-text font-bold text-on-tertiary-fixed leading-relaxed">
                {currentCard.front}
              </p>
            </div>

            {/* Tap Action hint / Show Answer button */}
            <button
              id="btn-reveal-front"
              onClick={(e) => {
                e.stopPropagation();
                setIsFlipped(true);
              }}
              className="w-full py-4 rounded-full bg-primary text-on-primary text-body-lg font-bold shadow-[inset_1px_1px_3px_rgba(255,255,255,0.25),0_4px_10px_rgba(59,99,118,0.25)] hover:brightness-105 active:scale-[0.98] transition-all duration-150 cursor-pointer"
            >
              Show Answer
            </button>
          </div>

          {/* BACK Side (Answer) */}
          <div 
            id="card-back-face"
            className="absolute inset-0 w-full h-full rotate-y-180 bg-white rounded-[2rem] p-8 flex flex-col justify-between card-shadow border border-[#d5e4cc] backface-hidden"
          >
            {/* Soft decors */}
            <div className="flex justify-between items-center text-[#55624f] opacity-75">
              <span className="text-label-caps font-bold uppercase text-[10px] tracking-wider">Revealed Answer</span>
              <CheckCircle className="w-4 h-4" />
            </div>

            {/* Central answer text */}
            <div className="flex-1 flex flex-col items-center justify-center text-center px-2">
              <p className="text-label-caps font-bold text-outline uppercase tracking-wider mb-2 text-[10px]">
                Answer
              </p>
              <p className="text-card-text font-bold text-[#224c5e] leading-relaxed">
                {currentCard.back}
              </p>
              {currentCard.confidence && (
                <span className={`mt-4 px-3 py-1 rounded-full text-label-caps font-bold text-[10px] uppercase tracking-wider ${
                  currentCard.confidence === 'review' ? 'bg-[#ffdad6] text-[#93000a]' :
                  currentCard.confidence === 'good' ? 'bg-[#a8d1e7] text-[#224c5e]' :
                  'bg-[#d5e4cc] text-[#131f10]'
                }`}>
                  Confidence: {currentCard.confidence}
                </span>
              )}
            </div>

            {/* Tap to hide button */}
            <button
              id="btn-hide-back"
              onClick={(e) => {
                e.stopPropagation();
                setIsFlipped(false);
              }}
              className="w-full py-4 rounded-full bg-surface-container-low text-on-surface-variant text-body-md font-bold hover:bg-surface-container-high active:scale-[0.98] transition-all duration-150 cursor-pointer neo-convex text-center"
            >
              Hide Answer (Flip Front)
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Confidence Buttons Revealed if Flipped */}
      <div id="confidence-row" className={`w-full flex flex-col gap-2 mt-6 transition-all duration-300 overflow-hidden ${
        isFlipped ? 'max-h-48 opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-2'
      }`}>
        <p className="text-label-caps font-bold text-outline uppercase text-center tracking-widest text-[10px] mb-1">
          How confident are you? (Updates Tracker)
        </p>
        <div className="flex justify-between items-center gap-3 w-full">
          <button
            id="conf-btn-review"
            onClick={() => selectConfidence('review')}
            className={`flex-1 py-3 px-3 rounded-full text-center text-body-md font-bold transition-all hover:scale-102 focus:outline-none ${
              currentCard.confidence === 'review'
                ? 'bg-red-500 text-white shadow-md'
                : 'bg-[#ffdad6]/50 text-[#93000a] border border-[#ffdad6]'
            }`}
          >
            Review (Hard)
          </button>
          <button
            id="conf-btn-good"
            onClick={() => selectConfidence('good')}
            className={`flex-1 py-3 px-3 rounded-full text-center text-body-md font-bold transition-all hover:scale-102 focus:outline-none ${
              currentCard.confidence === 'good'
                ? 'bg-primary text-white shadow-md'
                : 'bg-[#a8d1e7]/50 text-[#224c5e] border border-[#a8d1e7]'
            }`}
          >
            Good
          </button>
          <button
            id="conf-btn-mastered"
            onClick={() => selectConfidence('mastered')}
            className={`flex-1 py-3 px-3 rounded-full text-center text-body-md font-bold transition-all hover:scale-102 focus:outline-none ${
              currentCard.confidence === 'mastered'
                ? 'bg-[#55624f] text-white shadow-md'
                : 'bg-[#d5e4cc]/50 text-[#131f10] border border-[#d5e4cc]'
            }`}
          >
            Mastered
          </button>
        </div>
      </div>

      {/* Secondary Navigation Controls matching image 1 */}
      <div id="study-navigation-row" className="w-full flex justify-between mt-6 gap-5">
        <button
          id="btn-prev-card"
          onClick={handlePrev}
          disabled={!loopCards && currentIdx === 0}
          className="flex-1 py-4 rounded-[1.5rem] bg-surface-container-lowest text-on-surface-variant text-body-lg font-bold flex justify-center items-center gap-2 hover:bg-surface-container-low transition-colors neo-btn active:neo-btn-active disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 text-on-surface-variant" />
          <span>Previous</span>
        </button>

        <button
          id="btn-next-card"
          onClick={handleNext}
          disabled={!loopCards && currentIdx === deck.cards.length - 1}
          className="flex-1 py-4 rounded-[1.5rem] bg-surface-container-lowest text-on-surface-variant text-body-lg font-bold flex justify-center items-center gap-2 hover:bg-surface-container-low transition-colors neo-btn active:neo-btn-active disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <span>Next</span>
          <ArrowRight className="w-5 h-5 text-on-surface-variant" />
        </button>
      </div>

      {/* Progress metrics and stats */}
      <div id="session-summary-box" className="w-full mt-6 bg-surface-container-low rounded-2xl p-4 flex justify-around border border-outline-variant/30 text-center font-body-md text-xs">
        <div>
          <span className="block text-error font-bold text-base">{reviewCount}</span>
          <span className="text-outline uppercase text-[9px] font-bold tracking-wider">Review</span>
        </div>
        <div className="border-l border-outline-variant/35 h-8 my-auto" />
        <div>
          <span className="block text-[#224c5e] font-bold text-base">{goodCount}</span>
          <span className="text-outline uppercase text-[9px] font-bold tracking-wider">Good</span>
        </div>
        <div className="border-l border-outline-variant/35 h-8 my-auto" />
        <div>
          <span className="block text-[#131f10] font-bold text-base">{masteredCount}</span>
          <span className="text-outline uppercase text-[9px] font-bold tracking-wider">Mastered</span>
        </div>
      </div>
    </div>
  );
}
