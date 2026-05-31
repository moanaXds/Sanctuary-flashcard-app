/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MoreHorizontal, BookOpen, Layers, Edit2, Trash2, PlusCircle, Sparkles } from 'lucide-react';
import { Deck } from '../types';

interface DeckLibraryProps {
  decks: Deck[];
  onSelectDeck: (deckId: string) => void;
  onEditDeck: (deck: Deck) => void;
  onDeleteDeck: (deckId: string) => void;
  onManageCards: (deckId: string) => void;
  onCreateDeckClick: () => void;
}

export function DeckLibrary({
  decks,
  onSelectDeck,
  onEditDeck,
  onDeleteDeck,
  onManageCards,
  onCreateDeckClick,
}: DeckLibraryProps) {
  // Store the active deck menu ID
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  const toggleMenu = (e: React.MouseEvent, deckId: string) => {
    e.stopPropagation();
    setActiveMenuId(activeMenuId === deckId ? null : deckId);
  };

  const closeMenu = () => {
    setActiveMenuId(null);
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'science':
        return 'bg-secondary-container/30 text-on-secondary-container border border-secondary-container/40';
      case 'geography':
        return 'bg-primary-container/30 text-on-primary-container border border-primary-container/40';
      case 'languages':
        return 'bg-tertiary-container/30 text-on-tertiary-container border border-tertiary-container/40';
      default:
        return 'bg-surface-container-highest/50 text-outline border border-outline-variant/40';
    }
  };

  return (
    <div id="deck-library" className="w-full flex flex-col gap-6" onClick={closeMenu}>
      {/* Title section matching image 2 */}
      <div id="library-header" className="flex flex-col gap-2 px-1">
        <h2 id="library-headline" className="text-display-lg-mobile font-bold text-on-background">Your Library</h2>
        <p id="library-subtext" className="text-body-lg text-outline">Focus on what matters.</p>
      </div>

      {/* Empty State */}
      {decks.length === 0 ? (
        <div id="library-empty" className="bg-surface rounded-[2rem] p-10 flex flex-col items-center justify-center text-center neo-convex border border-white/40 gap-4 mt-4">
          <div className="w-20 h-20 rounded-full bg-primary-container/20 flex items-center justify-center text-primary mb-2">
            <Layers className="w-10 h-10" />
          </div>
          <h3 className="text-headline-md font-bold text-primary">No Decks Found</h3>
          <p className="text-body-md text-outline max-w-xs">
            Start your learning journey by creating your first deck, or load the starter sets from Settings.
          </p>
          <button
            onClick={onCreateDeckClick}
            className="mt-2 px-6 py-3 rounded-full bg-primary text-on-primary font-bold hover:brightness-105 active:scale-95 transition-all text-body-md"
          >
            Create New Deck
          </button>
        </div>
      ) : (
        <div id="deck-grid" className="flex flex-col gap-5 mt-2">
          {decks.map((deck) => (
            <article
              id={`deck-card-${deck.id}`}
              key={deck.id}
              onClick={() => onSelectDeck(deck.id)}
              className="relative bg-surface rounded-[2rem] p-8 flex flex-col neo-convex active:scale-[0.98] hover:scale-[1.01] transition-transform duration-200 cursor-pointer group"
            >
              {/* Card top banner containing category and settings dropdown */}
              <div id="deck-banner" className="flex justify-between items-start mb-6">
                <span id="deck-category-chip" className={`px-4 py-1.5 rounded-full text-label-caps font-bold tracking-widest uppercase ${getCategoryColor(deck.category)}`}>
                  {deck.category}
                </span>

                {/* Dropdown Options Trigger */}
                <div id="dropdown-wrapper" className="relative">
                  <button
                    id={`deck-menu-trigger-${deck.id}`}
                    onClick={(e) => toggleMenu(e, deck.id)}
                    className="p-2 -mr-2 rounded-full hover:bg-surface-container-high text-outline group-hover:text-primary transition-colors focus:outline-none"
                  >
                    <MoreHorizontal className="w-5 h-5" />
                  </button>

                  {/* Absolute-positioned options popup */}
                  {activeMenuId === deck.id && (
                    <div
                      id={`deck-dropdown-${deck.id}`}
                      className="absolute right-0 top-10 z-30 w-52 bg-surface rounded-2xl shadow-xl border border-outline-variant/40 divide-y divide-outline-variant/35 overflow-hidden animate-fade-in"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => {
                          closeMenu();
                          onSelectDeck(deck.id);
                        }}
                        className="w-full px-5 py-3.5 flex items-center gap-3 text-left hover:bg-surface-container-low text-on-surface text-body-md transition-all active:bg-surface-container-high"
                      >
                        <BookOpen className="w-4 h-4 text-primary" />
                        <span>Study Deck</span>
                      </button>

                      <button
                        onClick={() => {
                          closeMenu();
                          onManageCards(deck.id);
                        }}
                        className="w-full px-5 py-3.5 flex items-center gap-3 text-left hover:bg-surface-container-low text-on-surface text-body-md transition-all active:bg-surface-container-high"
                      >
                        <PlusCircle className="w-4 h-4 text-on-secondary-container" />
                        <span>Manage Cards</span>
                      </button>

                      <button
                        onClick={() => {
                          closeMenu();
                          onEditDeck(deck);
                        }}
                        className="w-full px-5 py-3.5 flex items-center gap-3 text-left hover:bg-surface-container-low text-on-surface text-body-md transition-all active:bg-surface-container-high"
                      >
                        <Edit2 className="w-4 h-4 text-[#55624f]" />
                        <span>Edit Deck</span>
                      </button>

                      <button
                        onClick={() => {
                          closeMenu();
                          if (confirm(`Are you sure you want to delete "${deck.title}"?`)) {
                            onDeleteDeck(deck.id);
                          }
                        }}
                        className="w-full px-5 py-3.5 flex items-center gap-3 text-left hover:bg-surface-container-low text-error text-body-md font-medium transition-all active:bg-surface-container-high"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                        <span>Delete Deck</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Deck details */}
              <div id="deck-metadata" className="mt-auto">
                <h3 id="deck-title-lbl" className="text-card-text font-bold text-on-surface mb-1.5 transition-colors group-hover:text-primary">
                  {deck.title}
                </h3>
                <div id="deck-size-box" className="flex items-center gap-2 text-outline">
                  {/* Cards symbol indicator */}
                  <div className="w-5 h-4 border-2 border-current rounded-sm opacity-60 flex items-center justify-center relative">
                    <span className="text-[9px] font-bold absolute -top-1 right-0 text-outline leading-none"></span>
                  </div>
                  <p id="deck-size-num" className="text-body-md">
                    {deck.cards.length} {deck.cards.length === 1 ? 'Card' : 'Cards'}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
