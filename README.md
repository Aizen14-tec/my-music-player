# SONORA — Modern Music Player

SONORA is a responsive, dark-themed web music player inspired by modern streaming apps, built with **React**, **Vite**, **Tailwind CSS**, the **HTML5 Audio API**, and **LocalStorage**. It features original branding, geometric SVG album artwork, royalty-free synthesized sample tracks, and support for playing your own local audio files directly in the browser.

---

## Features

- **Real HTML5 Audio Playback**: Play, pause, previous/next track navigation, interactive seek progress bar, volume & mute control, shuffle, and repeat (`Off` / `All` / `One`) plus `Space` keyboard shortcut.
- **Local Audio File Uploads**: Load `.mp3`, `.wav`, `.ogg`, `.m4a`, `.flac`, or `.aac` files from your device via `URL.createObjectURL` with automatic title/artist parsing and duration detection.
- **Search & Filtering**: Live search across songs, artists, albums, and genres, with category tabs (`All`, `Songs`, `Artists`, `Albums`) and interactive artist/genre filter chips.
- **Playlists & Personalisation**: Create and delete playlists, add or remove songs from any track row or playlist page, heart favourite songs (`Liked Songs`), and track **Recently Played** history automatically.
- **LocalStorage Persistence**: Automatically saves playlists, favourites, recently played history, and volume/mute preferences in your browser.
- **Responsive Dark UI**: Collapsible sidebar on desktop/tablet, compact bottom navigation on mobile, and a persistent glassmorphic player bar across all screen sizes.

---

## Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **React 18** | Component-based UI and Context state management |
| **JavaScript (ES6+)** | Application logic, audio hooks, and browser APIs |
| **Vite** | Fast development server with HMR and production bundling |
| **Tailwind CSS** | Responsive dark-theme utility styling and hover/focus states |
| **Lucide React** | Clean open-source vector icons |
| **HTML5 Audio API** | Native browser audio decoding, seeking, volume, and media events |
| **LocalStorage** | Client-side persistence for playlists, favourites, history, and volume |

---

## Screenshots

> Add your own screenshots inside `docs/screenshots/` after running the app locally:

| View | Preview |
| :--- | :--- |
| **Desktop Home & Player** | `docs/screenshots/desktop-home.png` *(Add screenshot)* |
| **Search & Artist Filters** | `docs/screenshots/search-filters.png` *(Add screenshot)* |
| **Playlist Management** | `docs/screenshots/playlist-view.png` *(Add screenshot)* |
| **Mobile Responsive Layout** | `docs/screenshots/mobile-player.png` *(Add screenshot)* |

---

## Installation & Setup

### Prerequisites
- **Node.js** (v18 or higher recommended) and **npm**

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Aizen14-tec/my-music-player.git
   cd my-music-player
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (typically `http://localhost:5173`).

4. **Build for production**
   ```bash
   npm run build
   npm run preview
   ```

---

## Project Structure

```text
sonora-music-player/
├── public/
│   ├── artwork/                  # Original geometric SVG album & playlist covers
│   ├── audio/                    # Royalty-free sample .wav audio tracks
│   └── favicon.svg               # Original SONORA brand icon
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   └── BrandLogo.jsx     # SONORA geometric equalizer mark & wordmark
│   │   ├── layout/
│   │   │   ├── MobileNav.jsx     # Bottom navigation bar for mobile screens
│   │   │   ├── Sidebar.jsx       # Desktop/tablet sidebar with playlists & upload trigger
│   │   │   └── TopBar.jsx        # Sticky header with quick search & mobile upload button
│   │   ├── library/
│   │   │   ├── AlbumCard.jsx     # Interactive album card with hover play button
│   │   │   ├── PlaylistPickerButton.jsx # Popover to add/remove tracks across playlists
│   │   │   └── TrackRow.jsx      # Reusable track row with play, favourite, and playlist actions
│   │   ├── modals/
│   │   │   └── CreatePlaylistModal.jsx # Modal dialog for creating custom playlists
│   │   └── player/
│   │       └── PlayerBar.jsx     # Persistent bottom audio player controls & seek/volume sliders
│   ├── context/
│   │   ├── LibraryContext.jsx    # Playlists, favourites, and recently played state
│   │   └── PlayerContext.jsx     # Global player state wrapper around useAudioPlayer
│   ├── data/
│   │   └── catalog.js            # Initial albums, sample tracks, and starter playlists
│   ├── hooks/
│   │   ├── useAudioPlayer.js     # HTML5 Audio API engine (play, seek, shuffle, repeat, volume)
│   │   └── useLocalStorage.js    # Generic LocalStorage-synced React state hook
│   ├── pages/
│   │   ├── CollectionView.jsx    # Unified detail view for albums, playlists, and Liked Songs
│   │   ├── HomeView.jsx          # Spotlight hero, recently played, albums, and popular songs
│   │   ├── LibraryView.jsx       # Playlists, albums, local uploads, history, and favourites
│   │   └── SearchView.jsx        # Live search with song, artist, album, and genre filters
│   ├── utils/
│   │   ├── audioFiles.js         # Local audio file parser and duration reader
│   │   ├── formatTime.js         # Seconds-to-mm:ss formatter
│   │   └── storage.js            # Safe JSON LocalStorage read/write helpers
│   ├── App.jsx                   # Root layout, view routing, and local upload binder
│   ├── index.css                 # Tailwind directives and dark scrollbar styles
│   └── main.jsx                  # React entry point
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Notes & Privacy

- All audio assets in `public/audio/` and cover graphics in `public/artwork/` are original and royalty-free.
- Uploaded local audio files stay strictly on your device using browser `ObjectURL` references (they are not uploaded to any server and expire when the browser tab closes).
- No external APIs, tracking scripts, or secret keys are used.
