# 📚 Sanctuary - Study Mode

A modern, responsive flashcard study application built with React and TypeScript. Sanctuary helps students and learners create, organize, and master study materials through interactive flashcard sessions with confidence tracking.

---

## ✨ Features

- **Create & Manage Decks** - Organize flashcards into custom decks by subject or category
- **Interactive Study Sessions** - Flip cards to reveal answers with smooth animations
- **Confidence Tracking** - Mark cards as Review, Good, or Mastered to monitor learning progress
- **Persistent Storage** - All decks and study progress automatically saved to browser localStorage
- **Loop Mode** - Continuously cycle through cards or stop at the end
- **User Profiles** - Customize profile name and avatar
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Material Design UI** - Clean, modern interface with Tailwind CSS styling

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **TypeScript** | Type-safe development |
| **Vite 6** | Fast build tool and dev server |
| **Tailwind CSS 4** | Utility-first styling |
| **Lucide React** | Icon library |
| **Motion** | Animation library |
| **Node.js/Express** | Backend server |

---

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager
- Modern web browser with localStorage support

---

## 🚀 Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The application will start at `http://localhost:3000` with hot module replacement (HMR) enabled.

---

## 📖 Usage

### Create a New Deck
1. Navigate to the **"Your Library"** tab
2. Click the **"+ New Deck"** button
3. Enter deck title and category
4. Click **"Create Deck"**

### Add Cards to a Deck
1. Select a deck from the library
2. Click **"Manage Cards"**
3. Add questions and answers
4. Cards are automatically saved

### Study Mode
1. Select a deck and click **"Start Study"**
2. Read the question on the card front
3. Click **"Show Answer"** to reveal the answer
4. Rate your confidence:
   - **Review (Hard)** - Need more practice
   - **Good** - Understood well
   - **Mastered** - Know it completely
5. Navigate with Previous/Next buttons
6. Enable **Loop Mode** in Settings to continuously cycle through cards

### Track Progress
- View confidence breakdown (Review, Good, Mastered) for each deck
- Study sessions update progress automatically

---

## 📁 Project Structure

```
sanctuary/
├── src/
│   ├── components/
│   │   ├── StudySession.tsx        # Main study interface with card flipping
│   │   ├── DeckLibrary.tsx         # Browse and select decks
│   │   ├── CardListManager.tsx     # Add/edit cards in a deck
│   │   ├── DeckFormModal.tsx       # Create/edit deck forms
│   │   └── SettingsTab.tsx         # User preferences
│   ├── App.tsx                     # Main app component & state management
│   ├── types.ts                    # TypeScript interfaces
│   ├── data.ts                     # Starter flashcard decks
│   ├── index.css                   # Global styles
│   └── main.tsx                    # React entry point
├── index.html                      # HTML template
├── vite.config.ts                  # Vite configuration
├── tsconfig.json                   # TypeScript configuration
├── package.json                    # Dependencies & scripts
└── README.md                       # This file
```

---

## 🔧 Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Type-check with TypeScript (no emit)
npm run lint

# Remove build artifacts
npm run clean
```

---

## 💾 Data Persistence

All user data is automatically saved to browser localStorage:
- **Decks**: `sanctuary_decks_store_v1`
- **Active Tab**: `sanctuary_active_tab_v1`
- **Selected Deck**: `sanctuary_selected_deck_id_v1`
- **Loop Setting**: `sanctuary_loop_cards_v1`
- **User Profile**: `sanctuary_profile_name_v1`, `sanctuary_profile_image_v1`

To clear all data, open browser DevTools → Application → LocalStorage → Clear All.

---

## 📦 Starter Decks

The app includes pre-loaded study decks to get you started:
- **Cellular Biology** - Cell structures and organelles
- **World Capitals** - Geography fundamentals
- Additional decks available in `src/data.ts`

---

## 🎨 Customization

### Modify Styles
- Update Tailwind CSS classes in component files
- Global styles in `src/index.css`
- Color scheme defined in Tailwind theme

### Add New Decks
Edit `src/data.ts` to add starter decks following this format:
```typescript
{
  id: 'deck-id',
  title: 'Deck Title',
  category: 'Category Name',
  createdAt: Date.now(),
  cards: [
    { id: 'c1', front: 'Question?', back: 'Answer', confidence: null }
  ]
}
```

---

## 📝 License

Licensed under the Apache License 2.0. See LICENSE file for details.

---

## 🤝 Contributing

Contributions are welcome! To contribute:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/YourFeature`)
3. Commit changes (`git commit -m 'Add YourFeature'`)
4. Push to branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

---

## 📧 Support

For issues, questions, or suggestions, please open an issue in the repository.

---

**Happy Learning! 🎓**
