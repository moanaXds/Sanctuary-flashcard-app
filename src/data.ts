/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Deck } from './types';

export const STARTER_DECKS: Deck[] = [
  {
    id: 'deck-1',
    title: 'Cellular Biology',
    category: 'Science',
    createdAt: Date.now() - 4000,
    cards: [
      {
        id: 'c1-1',
        front: "Identify the organelle responsible for generating most of the chemical energy needed to power the cell's biochemical reactions.",
        back: "Mitochondria",
        confidence: null
      },
      {
        id: 'c1-2',
        front: "What is the primary cellular structure responsible for protein synthesis?",
        back: "Ribosome",
        confidence: null
      },
      {
        id: 'c1-3',
        front: "Which organelle contains digestive enzymes that break down cellular waste and foreign materials?",
        back: "Lysosome",
        confidence: null
      },
      {
        id: 'c1-4',
        front: "What is the selectively permeable outer layer of the cell that regulates movement of substances in and out?",
        back: "Cell membrane (Plasma membrane)",
        confidence: null
      },
      {
        id: 'c1-5',
        front: "Name the dense region situated inside the nucleus which is responsible for ribosome assembly.",
        back: "Nucleolus",
        confidence: null
      }
    ]
  },
  {
    id: 'deck-2',
    title: 'World Capitals',
    category: 'Geography',
    createdAt: Date.now() - 3000,
    cards: [
      {
        id: 'c2-1',
        front: "What is the capital city of Australia?",
        back: "Canberra",
        confidence: null
      },
      {
        id: 'c2-2',
        front: "What is the capital city of Canada?",
        back: "Ottawa",
        confidence: null
      },
      {
        id: 'c2-3',
        front: "What is the capital city of Brazil?",
        back: "Brasília",
        confidence: null
      },
      {
        id: 'c2-4',
        front: "What is the capital city of Japan?",
        back: "Tokyo",
        confidence: null
      },
      {
        id: 'c2-5',
        front: "What is the capital city of Turkey?",
        back: "Ankara",
        confidence: null
      }
    ]
  },
  {
    id: 'deck-3',
    title: 'Organic Chemistry',
    category: 'Science',
    createdAt: Date.now() - 2000,
    cards: [
      {
        id: 'c3-1',
        front: "What functional group features a carbon-oxygen double bond bonded directly to a hydroxyl (-OH) group?",
        back: "Carboxylic Acid",
        confidence: null
      },
      {
        id: 'c3-2',
        front: "What is the specific hybridization of all carbon atoms inside a benzene ring?",
        back: "sp² hybridization",
        confidence: null
      },
      {
        id: 'c3-3',
        front: "Which organic chemistry rule predicts that in addition reactions of protic acids to alkenes, the acid hydrogen atom bonds to the carbon carbon with more hydrogen substituents?",
        back: "Markovnikov's Rule",
        confidence: null
      },
      {
        id: 'c3-4',
        front: "What term describes molecules that have the same molecular formula other than the spatial connectivity of their chemical bonds?",
        back: "Stereoisomers",
        confidence: null
      }
    ]
  },
  {
    id: 'deck-4',
    title: 'Spanish Verbs',
    category: 'Languages',
    createdAt: Date.now() - 1000,
    cards: [
      {
        id: 'c4-1',
        front: "Translate the Spanish verb 'hablar' (to speak) Conjugated in present tense 'we' format.",
        back: "Hablamos",
        confidence: null
      },
      {
        id: 'c4-2',
        front: "What is the Spanish infinitive verb meaning 'to write'?",
        back: "Escribir",
        confidence: null
      },
      {
        id: 'c4-3',
        front: "Translate the Spanish verb 'vivir' (to live) in the simple past preterite 'they' format.",
        back: "Vivieron",
        confidence: null
      },
      {
        id: 'c4-4',
        front: "What is the translation and meaning of 'tener'?",
        back: "To have",
        confidence: null
      }
    ]
  }
];

export const CATEGORIES = ['Science', 'Geography', 'Languages', 'History', 'Math', 'General'];
