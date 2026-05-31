/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Card {
  id: string;
  front: string; // Question
  back: string;  // Answer
  confidence?: 'review' | 'good' | 'mastered' | null;
}

export interface Deck {
  id: string;
  title: string;
  category: string; // "Geography", "Science", "Languages", etc.
  cards: Card[];
  createdAt: number;
}

export type ActiveTab = 'study' | 'library' | 'settings';
