/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { Deck } from '../types';
import { CATEGORIES } from '../data';

interface DeckFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (title: string, category: string) => void;
  initialDeck?: Deck | null;
}

export function DeckFormModal({ isOpen, onClose, onSubmit, initialDeck }: DeckFormModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Science');

  useEffect(() => {
    if (initialDeck) {
      setTitle(initialDeck.title);
      setCategory(initialDeck.category);
    } else {
      setTitle('');
      setCategory('Science');
    }
  }, [initialDeck, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit(title.trim(), category);
    onClose();
  };

  return (
    <div id="deck-modal-overlay" className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
      {/* Background overlay with high-density blur */}
      <div 
        id="deck-modal-backdrop"
        className="absolute inset-0 bg-inverse-surface/20 backdrop-blur-md cursor-pointer"
        onClick={onClose}
      />

      {/* Modal bubble (stretches fully on mobile like a bottom drawer, elegantly centers on desktop) */}
      <div 
        id="deck-modal-container"
        className="relative w-full max-w-md bg-surface text-on-surface rounded-t-[2rem] sm:rounded-b-[2rem] p-8 neo-convex transition-all transform duration-300 pointer-events-auto"
      >
        <div id="deck-modal-header" className="flex items-center justify-between mb-6">
          <h2 id="deck-modal-title" className="text-headline-md font-headline-md text-primary font-bold">
            {initialDeck ? 'Edit Deck' : 'Create New Deck'}
          </h2>
          <button 
            id="deck-modal-close-btn"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-surface-container-high transition-colors"
          >
            <X className="w-5 h-5 text-outline" />
          </button>
        </div>

        <form id="deck-modal-form" onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div id="form-group-title" className="flex flex-col gap-2">
            <label id="lbl-deck-title" className="text-label-caps font-label-caps text-on-surface-variant uppercase tracking-widest pl-1">
              Deck Title
            </label>
            <input 
              id="input-deck-title"
              type="text"
              required
              placeholder="e.g. Organic Chemistry"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-6 py-4 rounded-xl bg-surface-container-lowest text-on-surface border-none focus:outline-none focus:ring-2 focus:ring-primary/45 neo-concave font-body-md"
            />
          </div>

          <div id="form-group-category" className="flex flex-col gap-2">
            <label id="lbl-deck-category" className="text-label-caps font-label-caps text-on-surface-variant uppercase tracking-widest pl-1">
              Category
            </label>
            <div id="category-scroller" className="grid grid-cols-2 gap-3 max-h-48 overflow-y-auto p-1 font-body-md">
              {CATEGORIES.map((cat) => (
                <button
                  id={`cat-btn-${cat.toLowerCase()}`}
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`py-3 px-4 rounded-xl border border-transparent flex items-center justify-between text-body-md transition-all duration-200 ${
                    category === cat 
                      ? 'bg-primary-container/40 text-on-primary-container border-primary/50 font-bold' 
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  <span>{cat}</span>
                  {category === cat && <Check className="w-4 h-4 text-primary" />}
                </button>
              ))}
            </div>
          </div>

          <button
            id="btn-submit-deck"
            type="submit"
            disabled={!title.trim()}
            className="w-full mt-4 py-4 rounded-full bg-primary text-on-primary text-body-lg font-bold shadow-[inset_2px_2px_4px_rgba(255,255,255,0.2),0_4px_8px_rgba(59,99,118,0.3)] hover:brightness-105 active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-50"
          >
            {initialDeck ? 'Save Changes' : 'Create Deck'}
          </button>
        </form>
      </div>
    </div>
  );
}
