/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowLeft, Plus, ChevronDown, ChevronUp, Trash2, Edit3, X, HelpCircle, Check } from 'lucide-react';
import { Deck, Card } from '../types';

interface CardListManagerProps {
  deck: Deck;
  onBack: () => void;
  onAddCard: (deckId: string, front: string, back: string) => void;
  onEditCard: (deckId: string, cardId: string, front: string, back: string) => void;
  onDeleteCard: (deckId: string, cardId: string) => void;
}

export function CardListManager({
  deck,
  onBack,
  onAddCard,
  onEditCard,
  onDeleteCard
}: CardListManagerProps) {
  // Toggle the dynamic form for adding/editing a card
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [frontText, setFrontText] = useState('');
  const [backText, setBackText] = useState('');

  // Expandable list items for visual inspection
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  const handleOpenAddForm = () => {
    setEditingCard(null);
    setFrontText('');
    setBackText('');
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (card: Card) => {
    setEditingCard(card);
    setFrontText(card.front);
    setBackText(card.back);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!frontText.trim() || !backText.trim()) return;

    if (editingCard) {
      onEditCard(deck.id, editingCard.id, frontText.trim(), backText.trim());
    } else {
      onAddCard(deck.id, frontText.trim(), backText.trim());
    }

    setFrontText('');
    setBackText('');
    setEditingCard(null);
    setIsFormOpen(false);
  };

  const toggleExpand = (cardId: string) => {
    setExpandedCardId(expandedCardId === cardId ? null : cardId);
  };

  return (
    <div id="card-manager" className="w-full flex flex-col gap-6">
      {/* Header with back button */}
      <div id="manager-header" className="flex items-center gap-4">
        <button
          id="btn-back-to-library"
          onClick={onBack}
          className="p-3 bg-surface rounded-full text-primary neo-convex hover:bg-surface-container-low transition-colors active:scale-90"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div id="manager-title-group">
          <p id="deck-category-small" className="text-label-caps font-bold text-primary uppercase tracking-widest text-[11px]">
            {deck.category} • {deck.cards.length} {deck.cards.length === 1 ? 'Card' : 'Cards'}
          </p>
          <h2 id="deck-title-headline" className="text-display-lg-mobile font-bold text-on-background line-clamp-1">{deck.title}</h2>
        </div>
      </div>

      {/* Floating Add Trigger Button */}
      <div id="actions-panel" className="flex justify-between items-center mt-2 px-1">
        <p id="list-subtitle" className="text-body-lg text-outline">Manage Questions &amp; Answers</p>
        <button
          id="btn-add-card-inline"
          onClick={handleOpenAddForm}
          className="px-5 py-3 rounded-full bg-primary text-on-primary text-body-md font-bold flex items-center gap-2 hover:brightness-105 active:scale-95 transition-all shadow-[0_4px_8px_rgba(59,99,118,0.25)]"
        >
          <Plus className="w-4 h-4" />
          <span>Add Card</span>
        </button>
      </div>

      {/* Slide-Down Inline Add/Edit Form */}
      {isFormOpen && (
        <div id="manager-card-form" className="bg-tertiary-fixed rounded-[2rem] p-6 neo-convex border-2 border-primary/10 transition-all duration-300">
          <div className="flex justify-between items-center mb-4">
            <h3 id="form-heading" className="text-headline-md font-bold text-on-tertiary-fixed flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-primary" />
              <span>{editingCard ? 'Edit Flashcard' : 'New Flashcard'}</span>
            </h3>
            <button
              onClick={() => setIsFormOpen(false)}
              className="p-1.5 rounded-full hover:bg-surface-container-high/40 text-on-tertiary-fixed-variant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-label-caps font-bold text-on-tertiary-fixed-variant uppercase tracking-wider text-[11px] pl-1">
                Question (Front)
              </label>
              <textarea
                required
                rows={3}
                placeholder="Type the question or prompt here..."
                value={frontText}
                onChange={(e) => setFrontText(e.target.value)}
                className="w-full px-5 py-3.5 rounded-xl bg-surface-container-lowest text-on-surface border-none focus:outline-none focus:ring-2 focus:ring-primary/45 neo-concave font-body-md"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-label-caps font-bold text-on-tertiary-fixed-variant uppercase tracking-wider text-[11px] pl-1">
                Answer (Back)
              </label>
              <textarea
                required
                rows={2}
                placeholder="Type the answer/definition..."
                value={backText}
                onChange={(e) => setBackText(e.target.value)}
                className="w-full px-5 py-3.5 rounded-xl bg-surface-container-lowest text-on-surface border-none focus:outline-none focus:ring-2 focus:ring-primary/45 neo-concave font-body-md"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 mt-2 rounded-full bg-primary text-on-primary text-body-lg font-bold hover:brightness-105 active:scale-95 transition-all text-center flex items-center justify-center gap-2"
            >
              <Check className="w-5 h-5" />
              <span>{editingCard ? 'Save Flashcard' : 'Add Flashcard'}</span>
            </button>
          </form>
        </div>
      )}

      {/* Cards List with expansion details */}
      <div id="cards-list-box" className="flex flex-col gap-4 mt-1">
        {deck.cards.length === 0 ? (
          <div id="empty-cards-notice" className="p-10 rounded-[2rem] bg-surface-container-low text-center border-2 border-dashed border-outline-variant/30 flex flex-col items-center justify-center gap-3">
            <HelpCircle className="w-10 h-10 text-outline-variant" />
            <p className="text-body-lg text-outline font-medium">This deck is currently empty.</p>
            <p className="text-body-md text-outline-variant max-w-xs">Create simple question and answer sets to start reviewing!</p>
          </div>
        ) : (
          deck.cards.map((card, index) => {
            const isExpanded = expandedCardId === card.id;
            return (
              <div
                id={`card-list-item-${card.id}`}
                key={card.id}
                className="bg-surface rounded-3xl border border-outline-variant/30 neo-convex hover:scale-[1.005] transition-all flex flex-col p-5 overflow-hidden"
              >
                <div className="flex justify-between items-center gap-4 cursor-pointer" onClick={() => toggleExpand(card.id)}>
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-full bg-primary-container/20 text-on-primary-container text-body-md font-bold flex items-center justify-center shrink-0">
                      {index + 1}
                    </span>
                    <p className="text-body-lg font-bold text-on-surface truncate pr-2">
                      {card.front}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-outline" /> : <ChevronDown className="w-5 h-5 text-outline" />}
                  </div>
                </div>

                {isExpanded && (
                  <div id="expanded-card-details" className="mt-4 pt-4 border-t border-outline-variant/40 animate-fade-in flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-label-caps text-outline uppercase tracking-wider text-[10px]">
                        Front (Question)
                      </span>
                      <p className="text-body-md text-on-surface bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/30 font-medium">
                        {card.front}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="text-label-caps text-outline uppercase tracking-wider text-[10px]">
                        Back (Answer)
                      </span>
                      <p className="text-body-md text-primary bg-primary-container/10 p-3.5 rounded-xl border border-primary-container/30 font-bold">
                        {card.back}
                      </p>
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                      <button
                        onClick={() => handleOpenEditForm(card)}
                        className="px-4 py-2 text-body-md font-bold text-[#55624f] hover:bg-secondary-container/20 rounded-xl flex items-center gap-1.5 transition-colors"
                      >
                        <Edit3 className="w-4 h-4" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Delete this flashcard?')) {
                            onDeleteCard(deck.id, card.id);
                          }
                        }}
                        className="px-4 py-2 text-body-md font-bold text-error hover:bg-error-container/20 rounded-xl flex items-center gap-1.5 transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
