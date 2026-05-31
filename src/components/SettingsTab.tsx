/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ToggleLeft, ToggleRight, Sparkles, RefreshCcw, Trash2, Heart, ShieldCheck, User } from 'lucide-react';

interface SettingsTabProps {
  loopCards: boolean;
  onToggleLoop: () => void;
  onResetToStarterDecks: () => void;
  onClearAllData: () => void;
  profileName: string;
  onUpdateProfileName: (name: string) => void;
  profileImage: string;
  onUpdateProfileImage: (url: string) => void;
}

export function SettingsTab({
  loopCards,
  onToggleLoop,
  onResetToStarterDecks,
  onClearAllData,
  profileName,
  onUpdateProfileName,
  profileImage,
  onUpdateProfileImage,
}: SettingsTabProps) {
  const [editingName, setEditingName] = useState(false);
  const [tempName, setTempName] = useState(profileName);

  // Ready-to-choose tranquil profile pictures
  const PRESET_AVATARS = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuByBifaFtJizwW2YCoYeF88otxCdU5N0bHcR-rbv0U-YstQVBblBr5UAtTB1gycKgbuE5EJ0UMsIbFY_thlDHzqjOJk6dnI8Yw1olnMadf3DlnwThMBC49ms09_2dISKLZKb7VEW3rV0JOxgzMlU4xvj0OCJPJhciCdAVqkGML28PC9JrQjuzERFzLMcFh4vqjD1L_pcdRuEN5hJudhQPc5lmjFp3Relc2ffs4aITlhb0N1CiDq5YLexpD1_EXgkK1SgBcyHK0FAbkB',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
  ];

  const handleSaveName = () => {
    if (tempName.trim()) {
      onUpdateProfileName(tempName.trim());
      setEditingName(false);
    }
  };

  return (
    <div id="settings-tab" className="w-full flex flex-col gap-6 font-body-md animate-fade-in">
      
      {/* Settings Title Header */}
      <div id="settings-header" className="flex flex-col gap-2 px-1">
        <h2 id="settings-headline" className="text-display-lg-mobile font-bold text-on-background">Study Settings</h2>
        <p id="settings-subtext" className="text-body-lg text-outline">Sanctuary customization &amp; profiles</p>
      </div>

      {/* User profile picture customization matching images */}
      <div id="settings-profile-card" className="bg-surface rounded-[2rem] p-6 neo-convex flex flex-col gap-5 border border-white/40">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 neo-concave border border-primary-container">
            <img 
              src={profileImage} 
              alt="Profile avatar" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1">
            {editingName ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  maxLength={25}
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface neo-concave border-none focus:outline-none focus:ring-1 focus:ring-primary text-body-md w-full max-w-[160px]"
                />
                <button 
                  onClick={handleSaveName}
                  className="px-3 py-1.5 bg-primary text-on-primary rounded-lg text-xs font-bold"
                >
                  Save
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <h3 className="text-headline-md font-bold text-primary">{profileName}</h3>
                <button 
                  onClick={() => {
                    setTempName(profileName);
                    setEditingName(true);
                  }}
                  className="text-xs text-outline py-0.5 px-2 hover:bg-surface-container-high rounded transition-colors"
                >
                  Edit Name
                </button>
              </div>
            )}
            <p className="text-body-md text-outline mt-0.5">Sanctuary Scholar</p>
          </div>
        </div>

        {/* Dynamic Avatarpreset selections */}
        <div className="flex flex-col gap-2">
          <span className="text-label-caps text-outline uppercase tracking-wider text-[10px] pl-1">
            Select Portrait Aesthetic
          </span>
          <div className="flex gap-3">
            {PRESET_AVATARS.map((url, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onUpdateProfileImage(url)}
                className={`w-11 h-11 rounded-full overflow-hidden border-2 transition-all ${
                  profileImage === url ? 'border-primary ring-2 ring-primary-container scale-105' : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <img src={url} alt={`Preset portrait ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* System Configurations options */}
      <div id="settings-deck-configs animate-fade-in" className="flex flex-col gap-4 font-body-md">
        <label className="text-label-caps font-bold text-on-surface-variant uppercase tracking-widest text-[11px] pl-1">
          Study Preferences
        </label>

        {/* Card Loop Toggle Option */}
        <div className="bg-surface rounded-[1.5rem] p-5 flex justify-between items-center neo-convex border border-white/30">
          <div className="flex flex-col gap-1 pr-4">
            <span className="text-body-lg font-bold text-on-surface">Infinite Loop Mode</span>
            <span className="text-body-sm text-outline text-xs">
              Review session loops infinitely (First &leftrightarrow; Last card wrapping).
            </span>
          </div>
          <button
            onClick={onToggleLoop}
            className="p-1 rounded-full outline-none focus:outline-none focus:ring-0 text-primary hover:opacity-90 active:scale-95 transition-all cursor-pointer"
          >
            {loopCards ? (
              <ToggleRight className="w-12 h-8 text-primary" />
            ) : (
              <ToggleLeft className="w-12 h-8 text-outline" />
            )}
          </button>
        </div>

        {/* Interactive Data Reset functions */}
        <label className="text-label-caps font-bold text-on-surface-variant uppercase tracking-widest text-[11px] pl-1 mt-3">
          Local Storage Options &amp; Backups
        </label>

        {/* Reset / Starter cards loader buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => {
              if (confirm('Are you sure you want to reload default study decks? This resets any customized cards.')) {
                onResetToStarterDecks();
                alert('Starter study decks successfully loaded in Sanctuary!');
              }
            }}
            className="w-full p-4 rounded-[1.5rem] bg-surface text-[#325a6d] font-bold text-body-md flex items-center justify-between border border-primary-container hover:bg-primary-container/10 transition-colors neo-convex cursor-pointer"
          >
            <span className="flex items-center gap-3">
              <RefreshCcw className="w-5 h-5 text-primary" />
              <span>Restore Starter Decks</span>
            </span>
            <Sparkles className="w-4 h-4 text-primary opacity-80" />
          </button>

          <button
            onClick={() => {
              if (confirm('This action will permanently delete all local desks and custom user data. Proceed?')) {
                onClearAllData();
                alert('Local cache data successfully deleted!');
              }
            }}
            className="w-full p-4 rounded-[1.5rem] bg-surface text-error font-bold text-body-md flex items-center justify-between border border-error-container hover:bg-error-container/10 transition-colors neo-convex cursor-pointer animate-pulse"
          >
            <span className="flex items-center gap-3">
              <Trash2 className="w-5 h-5 text-red-500" />
              <span>Clear Client Cache</span>
            </span>
            <span className="text-xs uppercase bg-[#ffdad6] text-[#93000a] px-2 py-0.5 rounded-full">Dangerous</span>
          </button>
        </div>
      </div>

      {/* Brand values footer */}
      <div className="mt-8 flex flex-col items-center justify-center text-center text-outline text-xs gap-1 opacity-70">
        <div className="flex items-center gap-1.5 font-bold">
          <Heart className="w-3.5 h-3.5 text-primary fill-primary" />
          <span>Sanctuary Study Companion</span>
        </div>
        <p className="max-w-[240px] leading-relaxed">
          Designed as a serene space for focused learning, organic tactile depth, and mindfulness.
        </p>
        <span className="text-[10px] bg-surface-container px-3 py-1 rounded-full mt-2 inline-flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-primary" />
          <span>Fully Offline Storage Enabled</span>
        </span>
      </div>
    </div>
  );
}
