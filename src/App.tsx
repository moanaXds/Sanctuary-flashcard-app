/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  Layers, 
  Settings, 
  Plus, 
  Sparkles, 
  FolderOpen, 
  BookOpen, 
  HelpCircle,
  Menu,
  Heart,
  ChevronRight,
} from 'lucide-react';

import { Deck, Card, ActiveTab } from './types';
import { STARTER_DECKS } from './data';
import { DeckFormModal } from './components/DeckFormModal';
import { DeckLibrary } from './components/DeckLibrary';
import { CardListManager } from './components/CardListManager';
import { StudySession } from './components/StudySession';
import { SettingsTab } from './components/SettingsTab';

export default function App() {
  // 1. Core State loaded from localStorage
  const [decks, setDecks] = useState<Deck[]>(() => {
    const saved = localStorage.getItem('sanctuary_decks_store_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error fetching decks from localStorage:', e);
      }
    }
    return STARTER_DECKS;
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>(() => {
    const saved = localStorage.getItem('sanctuary_active_tab_v1');
    return (saved as ActiveTab) || 'library';
  });

  const [selectedDeckId, setSelectedDeckId] = useState<string | null>(() => {
    return localStorage.getItem('sanctuary_selected_deck_id_v1');
  });

  const [managingDeckId, setManagingDeckId] = useState<string | null>(null);

  const [loopCards, setLoopCards] = useState<boolean>(() => {
    const saved = localStorage.getItem('sanctuary_loop_cards_v1');
    return saved !== 'false'; // default to true
  });

  const [profileName, setProfileName] = useState<string>(() => {
    return localStorage.getItem('sanctuary_profile_name_v1') || 'Moana';
  });

  const [profileImage, setProfileImage] = useState<string>(() => {
    return localStorage.getItem('sanctuary_profile_image_v1') || 
      'https://lh3.googleusercontent.com/aida-public/AB6AXuByBifaFtJizwW2YCoYeF88otxCdU5N0bHcR-rbv0U-YstQVBblBr5UAtTB1gycKgbuE5EJ0UMsIbFY_thlDHzqjOJk6dnI8Yw1olnMadf3DlnwThMBC49ms09_2dISKLZKb7VEW3rV0JOxgzMlU4xvj0OCJPJhciCdAVqkGML28PC9JrQjuzERFzLMcFh4vqjD1L_pcdRuEN5hJudhQPc5lmjFp3Relc2ffs4aITlhb0N1CiDq5YLexpD1_EXgkK1SgBcyHK0FAbkB';
  });

  // Modal control states
  const [isDeckModalOpen, setIsDeckModalOpen] = useState(false);
  const [editingDeck, setEditingDeck] = useState<Deck | null>(null);

  // 2. Synchronization Effects for localStorage
  useEffect(() => {
    localStorage.setItem('sanctuary_decks_store_v1', JSON.stringify(decks));
  }, [decks]);

  useEffect(() => {
    localStorage.setItem('sanctuary_active_tab_v1', activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (selectedDeckId) {
      localStorage.setItem('sanctuary_selected_deck_id_v1', selectedDeckId);
    } else {
      localStorage.removeItem('sanctuary_selected_deck_id_v1');
    }
  }, [selectedDeckId]);

  useEffect(() => {
    localStorage.setItem('sanctuary_loop_cards_v1', String(loopCards));
  }, [loopCards]);

  useEffect(() => {
    localStorage.setItem('sanctuary_profile_name_v1', profileName);
  }, [profileName]);

  useEffect(() => {
    localStorage.setItem('sanctuary_profile_image_v1', profileImage);
  }, [profileImage]);

  // 3. Deck Management Operations
  const handleCreateOrUpdateDeck = (title: string, category: string) => {
    if (editingDeck) {
      // Edit mode
      setDecks(decks.map(d => d.id === editingDeck.id ? { ...d, title, category } : d));
      setEditingDeck(null);
    } else {
      // Creation mode
      const newDeck: Deck = {
        id: `deck-${Date.now()}`,
        title,
        category,
        cards: [],
        createdAt: Date.now()
      };
      setDecks([newDeck, ...decks]);
    }
  };

  const handleEditDeckTrigger = (deck: Deck) => {
    setEditingDeck(deck);
    setIsDeckModalOpen(true);
  };

  const handleDeleteDeck = (deckId: string) => {
    setDecks(decks.filter(d => d.id !== deckId));
    if (selectedDeckId === deckId) {
      setSelectedDeckId(null);
    }
    if (managingDeckId === deckId) {
      setManagingDeckId(null);
    }
  };

  const handleSelectDeckToStudy = (deckId: string) => {
    setSelectedDeckId(deckId);
    setManagingDeckId(null); // Close managing if they went straight to study
    setActiveTab('study');
  };

  // 4. Card Operations Inside Deck
  const handleAddCardToDeck = (deckId: string, front: string, back: string) => {
    const newCard: Card = {
      id: `card-${Date.now()}`,
      front,
      back,
      confidence: null
    };

    setDecks(decks.map(d => {
      if (d.id === deckId) {
        return {
          ...d,
          cards: [...d.cards, newCard]
        };
      }
      return d;
    }));
  };

  const handleEditCardInDeck = (deckId: string, cardId: string, front: string, back: string) => {
    setDecks(decks.map(d => {
      if (d.id === deckId) {
        return {
          ...d,
          cards: d.cards.map(c => c.id === cardId ? { ...c, front, back, confidence: null } : c)
        };
      }
      return d;
    }));
  };

  const handleDeleteCardFromDeck = (deckId: string, cardId: string) => {
    setDecks(decks.map(d => {
      if (d.id === deckId) {
        return {
          ...d,
          cards: d.cards.filter(c => c.id !== cardId)
        };
      }
      return d;
    }));
  };

  const handleUpdateCardConfidence = (deckId: string, cardId: string, confidence: 'review' | 'good' | 'mastered') => {
    setDecks(decks.map(d => {
      if (d.id === deckId) {
        return {
          ...d,
          cards: d.cards.map(c => c.id === cardId ? { ...c, confidence } : c)
        };
      }
      return d;
    }));
  };

  // 5. Secondary settings callbacks
  const handleResetToStarters = () => {
    setDecks(STARTER_DECKS);
    setSelectedDeckId(STARTER_DECKS[0].id);
    setManagingDeckId(null);
  };

  const handleClearAllData = () => {
    setDecks([]);
    setSelectedDeckId(null);
    setManagingDeckId(null);
  };

  const chosenDeck = decks.find(d => d.id === selectedDeckId);
  const mDeck = decks.find(d => d.id === managingDeckId);

  return (
    <div className="bg-background text-on-background min-h-screen font-sans flex flex-col selection:bg-primary-container selection:text-on-primary-container overflow-x-hidden">
      
      {/* Top Navigation Bar perfectly mimicking designs */}
      <header id="sanctuary-top-bar" className="fixed top-0 left-0 right-0 z-40 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/20">
        <div className="flex justify-between items-center w-full px-margin-page py-4 max-w-md mx-auto">
          <button 
            id="bar-menu-trigger"
            onClick={() => setActiveTab('settings')}
            className="text-primary hover:bg-surface-container-high/50 transition-colors p-2 rounded-full flex items-center justify-center scale-95 active:scale-90"
            title="Settings"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <h1 
            id="bar-app-logo" 
            onClick={() => {
              setActiveTab('library');
              setManagingDeckId(null);
            }}
            className="text-headline-md font-bold text-primary tracking-tight cursor-pointer hover:opacity-90 select-none font-display"
          >
            Sanctuary
          </h1>

          {/* User profile bubble quick route to Settings */}
          <button 
            id="bar-profile-trigger"
            onClick={() => setActiveTab('settings')}
            className="w-10 h-10 rounded-full bg-surface-container overflow-hidden flex items-center justify-center neo-concave active:scale-90 transition-transform cursor-pointer border border-primary-container/40"
            title="Manage Profile"
          >
            <img 
              alt="User profiles" 
              className="w-full h-full object-cover" 
              src={profileImage}
              referrerPolicy="no-referrer"
            />
          </button>
        </div>
      </header>

      {/* Main Study Safe Scroll Area nested neatly inside standard mobile margins */}
      <main id="sanctuary-main-area" className="flex-1 pt-24 pb-36 px-margin-page max-w-md mx-auto w-full flex flex-col">
        
        {/* Dynamic Screens switcher based on activeTab state */}
        {activeTab === 'library' && (
          <>
            {managingDeckId && mDeck ? (
              <CardListManager
                deck={mDeck}
                onBack={() => setManagingDeckId(null)}
                onAddCard={handleAddCardToDeck}
                onEditCard={handleEditCardInDeck}
                onDeleteCard={handleDeleteCardFromDeck}
              />
            ) : (
              <DeckLibrary
                decks={decks}
                onSelectDeck={handleSelectDeckToStudy}
                onEditDeck={handleEditDeckTrigger}
                onDeleteDeck={handleDeleteDeck}
                onManageCards={(id) => setManagingDeckId(id)}
                onCreateDeckClick={() => {
                  setEditingDeck(null);
                  setIsDeckModalOpen(true);
                }}
              />
            )}
          </>
        )}

        {activeTab === 'study' && (
          <div className="w-full">
            {chosenDeck ? (
              <StudySession
                deck={chosenDeck}
                onBack={() => {
                  setActiveTab('library');
                  setManagingDeckId(null);
                }}
                onUpdateCardConfidence={handleUpdateCardConfidence}
                loopCards={loopCards}
              />
            ) : (
              <div id="study-fallback" className="w-full flex flex-col items-center justify-center p-10 bg-surface rounded-[2rem] neo-convex border border-white/40 text-center gap-5 my-8">
                <div className="w-16 h-16 rounded-full bg-primary-container/20 text-primary flex items-center justify-center">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <h3 className="text-headline-md font-bold text-primary">No Active Study Session</h3>
                <p className="text-body-md text-outline">
                  Please pick a subject deck from your library list first to launch localized focus study session.
                </p>
                
                {/* Visual Direct list load trigger cards preview */}
                {decks.length > 0 && (
                  <div className="w-full flex flex-col gap-2.5 text-left mt-2">
                    <span className="text-label-caps text-outline uppercase text-[10px] tracking-wider pl-1">
                      Choose subject below:
                    </span>
                    {decks.map((dk) => (
                      <button
                        key={dk.id}
                        onClick={() => handleSelectDeckToStudy(dk.id)}
                        className="p-3.5 text-body-md font-bold text-primary bg-surface-container-low rounded-xl flex items-center justify-between border border-outline-variant/30 hover:bg-surface-container-high transition-colors text-left"
                      >
                        <span className="truncate">{dk.title}</span>
                        <ChevronRight className="w-4 h-4 text-primary shrink-0" />
                      </button>
                    ))}
                  </div>
                )}
                
                <button
                  onClick={() => setActiveTab('library')}
                  className="px-6 py-3 rounded-full bg-primary text-on-primary font-bold text-body-md shadow-md mt-2"
                >
                  View Library
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <SettingsTab
            loopCards={loopCards}
            onToggleLoop={() => setLoopCards(!loopCards)}
            onResetToStarterDecks={handleResetToStarters}
            onClearAllData={handleClearAllData}
            profileName={profileName}
            onUpdateProfileName={setProfileName}
            profileImage={profileImage}
            onUpdateProfileImage={setProfileImage}
          />
        )}
      </main>

      {/* Floating Action Button (FAB) only on Decks Library Screen */}
      {activeTab === 'library' && !managingDeckId && decks.length > 0 && (
        <div id="fab-overlay" className="fixed bottom-28 left-0 right-0 z-30 pointer-events-none w-full max-w-md mx-auto px-margin-page flex justify-end">
          <button
            id="fab-create-deck"
            onClick={() => {
              setEditingDeck(null);
              setIsDeckModalOpen(true);
            }}
            className="pointer-events-auto bg-primary text-on-primary h-16 px-6 rounded-full flex items-center justify-center gap-2 shadow-[4px_4px_12px_rgba(59,99,118,0.3),-4px_-4px_12px_#FFFFFF] hover:brightness-105 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <Plus className="w-5 h-5 text-on-primary" />
            <span className="text-body-lg font-bold pr-1 select-none">Create New Deck</span>
          </button>
        </div>
      )}

      {/* Bottom Nav Bar matching design specifications & Glassmorphism */}
      <nav id="app-bottom-navbar" className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-md rounded-full bg-surface/70 backdrop-blur-xl border border-white/25 shadow-[4px_4px_12px_#D1C7BE_40%,-4px_-4px_12px_#FFFFFF_80%] z-40 flex justify-around items-center px-6 py-1.5 font-body-md select-none">
        
        {/* Active: GraduationCap Study Session tab */}
        <button
          id="nav-tab-study"
          onClick={() => {
            setActiveTab('study');
            setManagingDeckId(null);
          }}
          className={`flex items-center justify-center p-3.5 transition-all duration-200 outline-none hover:bg-surface-container-high/40 rounded-full ${
            activeTab === 'study'
              ? 'bg-primary-container text-on-primary-container scale-102 shadow-[inset_1px_1px_3px_#9fbad1,inset_-1px_-1px_3px_#ffffff]'
              : 'text-on-surface-variant hover:text-primary'
          }`}
          title="Study Active Deck"
        >
          {/* Custom style mapping matching class neomorphism of image */}
          <span className="relative flex items-center justify-center">
            <GraduationCap className="w-6 h-6" />
          </span>
        </button>

        {/* Library list tab */}
        <button
          id="nav-tab-library"
          onClick={() => {
            setActiveTab('library');
            setManagingDeckId(null);
          }}
          className={`flex items-center justify-center p-3.5 transition-all duration-200 outline-none hover:bg-surface-container-high/40 rounded-full ${
            activeTab === 'library'
              ? 'bg-primary-container text-on-primary-container scale-102 shadow-[inset_1px_1px_3px_#9fbad1,inset_-1px_-1px_3px_#ffffff]'
              : 'text-on-surface-variant hover:text-primary'
          }`}
          title="Your Decks Library"
        >
          <span className="relative flex items-center justify-center">
            <Layers className="w-6 h-6" />
          </span>
        </button>

        {/* Global Settings configs tab */}
        <button
          id="nav-tab-settings"
          onClick={() => {
            setActiveTab('settings');
            setManagingDeckId(null);
          }}
          className={`flex items-center justify-center p-3.5 transition-all duration-200 outline-none hover:bg-surface-container-high/40 rounded-full ${
            activeTab === 'settings'
              ? 'bg-primary-container text-on-primary-container scale-102 shadow-[inset_1px_1px_3px_#9fbad1,inset_-1px_-1px_3px_#ffffff]'
              : 'text-on-surface-variant hover:text-primary'
          }`}
          title="Sanctuary Settings"
        >
          <span className="relative flex items-center justify-center">
            <Settings className="w-6 h-6" />
          </span>
        </button>
      </nav>

      {/* Deck Creator & Editor form modal */}
      <DeckFormModal
        isOpen={isDeckModalOpen}
        onClose={() => {
          setIsDeckModalOpen(false);
          setEditingDeck(null);
        }}
        onSubmit={handleCreateOrUpdateDeck}
        initialDeck={editingDeck}
      />
    </div>
  );
}
