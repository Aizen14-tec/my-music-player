import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MobileNav } from './components/layout/MobileNav';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { CreatePlaylistModal } from './components/modals/CreatePlaylistModal';
import { PlayerBar } from './components/player/PlayerBar';
import { LibraryProvider, useLibrary } from './context/LibraryContext';
import { PlayerProvider, usePlayer } from './context/PlayerContext';
import { FEATURED_ALBUMS, INITIAL_TRACKS } from './data/catalog';
import { CollectionView } from './pages/CollectionView';
import { HomeView } from './pages/HomeView';
import { LibraryView } from './pages/LibraryView';
import { SearchView } from './pages/SearchView';
import { createTrackFromFile } from './utils/audioFiles';

function SonoraShell({ tracks, localTracks, albums, onTriggerUpload }) {
  const [activeView, setActiveView] = useState('home');
  const [selectedAlbumId, setSelectedAlbumId] = useState(null);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreatePlaylistOpen, setIsCreatePlaylistOpen] = useState(false);

  const {
    playlists,
    favouriteIds,
    recentIds,
    toggleFavourite,
    createPlaylist,
    deletePlaylist,
    addTrackToPlaylist,
    removeTrackFromPlaylist,
  } = useLibrary();

  const {
    currentTrack,
    currentTrackId,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isShuffle,
    repeatMode,
    audioError,
    togglePlay,
    playTrack,
    playCollection,
    nextTrack,
    prevTrack,
    startSeeking,
    seekTo,
    commitSeek,
    changeVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
  } = usePlayer();

  const recentTracks = useMemo(
    () =>
      recentIds
        .map((id) => tracks.find((t) => t.id === id))
        .filter(Boolean),
    [recentIds, tracks]
  );

  const favouriteTracks = useMemo(
    () => tracks.filter((t) => favouriteIds.includes(t.id)),
    [tracks, favouriteIds]
  );

  const selectedAlbum = useMemo(
    () => albums.find((a) => a.id === selectedAlbumId) || null,
    [albums, selectedAlbumId]
  );

  const selectedPlaylist = useMemo(
    () => playlists.find((p) => p.id === selectedPlaylistId) || null,
    [playlists, selectedPlaylistId]
  );

  const handlePlayAlbum = (album) => {
    const albumTracks = tracks.filter((t) => t.albumId === album.id);
    playCollection(albumTracks);
  };

  const handleOpenAlbum = (album) => {
    setSelectedAlbumId(album.id);
    setActiveView('album');
  };

  const handleOpenPlaylist = (playlist) => {
    setSelectedPlaylistId(playlist.id);
    setActiveView('playlist');
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    if (activeView !== 'search') {
      setActiveView('search');
    }
  };

  const handleCreatePlaylist = ({ name, description }) => {
    const created = createPlaylist({ name, description });
    if (created) {
      setSelectedPlaylistId(created.id);
      setActiveView('playlist');
    }
  };

  const handleDeleteCurrentPlaylist = () => {
    if (!selectedPlaylist) return;
    deletePlaylist(selectedPlaylist.id);
    setSelectedPlaylistId(null);
    setActiveView('library');
  };

  return (
    <div className="flex h-screen flex-col bg-sonora-bg text-zinc-100">
      {/* Main Workspace: Sidebar + Scrollable Content */}
      <div className="flex min-h-0 flex-1">
        <Sidebar
          activeView={activeView}
          selectedPlaylistId={selectedPlaylistId}
          playlists={playlists}
          favouriteCount={favouriteTracks.length}
          onNavigate={setActiveView}
          onOpenPlaylist={handleOpenPlaylist}
          onOpenFavourites={() => setActiveView('favourites')}
          onTriggerUpload={onTriggerUpload}
          onOpenCreatePlaylist={() => setIsCreatePlaylistOpen(true)}
        />

        <main className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-gradient-to-b from-sonora-accent/[0.06] via-sonora-bg to-sonora-bg">
          <TopBar
            activeView={activeView}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onOpenSearch={() => setActiveView('search')}
            onTriggerUpload={onTriggerUpload}
          />

          <div className="mx-auto w-full max-w-screen-2xl flex-1 px-4 pt-6 sm:px-6 lg:px-8">
            {activeView === 'home' && (
              <HomeView
                albums={albums}
                tracks={tracks}
                recentTracks={recentTracks}
                currentTrackId={currentTrackId}
                isPlaying={isPlaying}
                favouriteIds={favouriteIds}
                onPlayTrack={(t) => playTrack(t, tracks)}
                onOpenAlbum={handleOpenAlbum}
                onPlayAlbum={handlePlayAlbum}
                onToggleFavourite={toggleFavourite}
                onRequestCreatePlaylist={() => setIsCreatePlaylistOpen(true)}
              />
            )}

            {activeView === 'search' && (
              <SearchView
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                tracks={tracks}
                albums={albums}
                currentTrackId={currentTrackId}
                isPlaying={isPlaying}
                favouriteIds={favouriteIds}
                onPlayTrack={(t, list) => playTrack(t, list || tracks)}
                onOpenAlbum={handleOpenAlbum}
                onPlayAlbum={handlePlayAlbum}
                onToggleFavourite={toggleFavourite}
                onRequestCreatePlaylist={() => setIsCreatePlaylistOpen(true)}
              />
            )}

            {activeView === 'library' && (
              <LibraryView
                albums={albums}
                playlists={playlists}
                favouriteTracks={favouriteTracks}
                recentTracks={recentTracks}
                localTracks={localTracks}
                currentTrackId={currentTrackId}
                isPlaying={isPlaying}
                favouriteIds={favouriteIds}
                onOpenPlaylist={handleOpenPlaylist}
                onOpenAlbum={handleOpenAlbum}
                onPlayAlbum={handlePlayAlbum}
                onOpenFavourites={() => setActiveView('favourites')}
                onPlayTrack={(t, list) => playTrack(t, list)}
                onToggleFavourite={toggleFavourite}
                onTriggerUpload={onTriggerUpload}
                onOpenCreatePlaylist={() => setIsCreatePlaylistOpen(true)}
              />
            )}

            {activeView === 'favourites' && (
              <CollectionView
                title="Liked Songs"
                subtitle="Your favourite tracks saved in one place."
                isFavourites
                tracks={favouriteTracks}
                currentTrackId={currentTrackId}
                isPlaying={isPlaying}
                favouriteIds={favouriteIds}
                onBack={() => setActiveView('library')}
                onPlayTrack={playTrack}
                onPlayAll={playCollection}
                onToggleFavourite={toggleFavourite}
                onRequestCreatePlaylist={() => setIsCreatePlaylistOpen(true)}
              />
            )}

            {activeView === 'album' && selectedAlbum && (
              <CollectionView
                title={selectedAlbum.title}
                subtitle={`${selectedAlbum.artist} • ${selectedAlbum.year} • ${selectedAlbum.description}`}
                artwork={selectedAlbum.artwork}
                tracks={tracks.filter((t) => t.albumId === selectedAlbum.id)}
                currentTrackId={currentTrackId}
                isPlaying={isPlaying}
                favouriteIds={favouriteIds}
                onBack={() => setActiveView('home')}
                onPlayTrack={playTrack}
                onPlayAll={playCollection}
                onToggleFavourite={toggleFavourite}
                onRequestCreatePlaylist={() => setIsCreatePlaylistOpen(true)}
              />
            )}

            {activeView === 'playlist' && selectedPlaylist && (
              <CollectionView
                key={selectedPlaylist.id}
                title={selectedPlaylist.name}
                subtitle={selectedPlaylist.description}
                artwork={selectedPlaylist.artwork}
                isPlaylist
                tracks={selectedPlaylist.trackIds
                  .map((id) => tracks.find((t) => t.id === id))
                  .filter(Boolean)}
                allTracks={tracks}
                currentTrackId={currentTrackId}
                isPlaying={isPlaying}
                favouriteIds={favouriteIds}
                onBack={() => setActiveView('library')}
                onPlayTrack={playTrack}
                onPlayAll={playCollection}
                onToggleFavourite={toggleFavourite}
                onRemoveTrackFromPlaylist={(trackId) =>
                  removeTrackFromPlaylist(selectedPlaylist.id, trackId)
                }
                onAddTrackToPlaylist={(trackId) =>
                  addTrackToPlaylist(selectedPlaylist.id, trackId)
                }
                onDeletePlaylist={handleDeleteCurrentPlaylist}
                onRequestCreatePlaylist={() => setIsCreatePlaylistOpen(true)}
              />
            )}
          </div>
        </main>
      </div>

      {/* Persistent Player & Mobile Bottom Nav */}
      <PlayerBar
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        isMuted={isMuted}
        isShuffle={isShuffle}
        repeatMode={repeatMode}
        audioError={audioError}
        isFavourite={
          currentTrack ? favouriteIds.includes(currentTrack.id) : false
        }
        onTogglePlay={togglePlay}
        onPrev={prevTrack}
        onNext={nextTrack}
        onStartSeeking={startSeeking}
        onSeek={seekTo}
        onCommitSeek={commitSeek}
        onVolumeChange={changeVolume}
        onToggleMute={toggleMute}
        onToggleShuffle={toggleShuffle}
        onCycleRepeat={cycleRepeat}
        onToggleFavourite={toggleFavourite}
      />

      <MobileNav activeView={activeView} onNavigate={setActiveView} />

      <CreatePlaylistModal
        isOpen={isCreatePlaylistOpen}
        onClose={() => setIsCreatePlaylistOpen(false)}
        onCreate={handleCreatePlaylist}
      />
    </div>
  );
}

function UploadBinder({ onUploadComplete, children }) {
  const { playTrack } = usePlayer();
  const fileInputRef = useRef(null);

  const handleFilesSelected = async (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = '';
    if (files.length === 0) return;

    const newTracks = await onUploadComplete(files);
    if (newTracks.length > 0) {
      playTrack(newTracks[0], newTracks);
    }
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        multiple
        onChange={handleFilesSelected}
        className="hidden"
        aria-label="Choose local audio files"
      />
      {children(() => fileInputRef.current?.click())}
    </>
  );
}

function PlayerWithLibrary({ tracks, localTracks, albums, onUploadFiles }) {
  const { recordRecent } = useLibrary();

  return (
    <PlayerProvider
      tracks={tracks}
      initialTrackId={INITIAL_TRACKS[0].id}
      onTrackPlayed={recordRecent}
    >
      <UploadBinder onUploadComplete={onUploadFiles}>
        {(triggerUpload) => (
          <SonoraShell
            tracks={tracks}
            localTracks={localTracks}
            albums={albums}
            onTriggerUpload={triggerUpload}
          />
        )}
      </UploadBinder>
    </PlayerProvider>
  );
}

export function App() {
  const [albums] = useState(FEATURED_ALBUMS);
  const [localTracks, setLocalTracks] = useState([]);
  const localUrlsRef = useRef([]);

  const tracks = useMemo(
    () => [...localTracks, ...INITIAL_TRACKS],
    [localTracks]
  );

  useEffect(() => {
    return () => {
      for (const url of localUrlsRef.current) {
        URL.revokeObjectURL(url);
      }
    };
  }, []);

  const handleUploadFiles = useCallback(
    async (files) => {
      const audioFiles = files.filter(
        (file) =>
          file.type.startsWith('audio/') ||
          /\.(mp3|wav|ogg|m4a|flac|aac|webm)$/i.test(file.name)
      );
      if (audioFiles.length === 0) return [];

      const created = await Promise.all(
        audioFiles.map((file, idx) =>
          createTrackFromFile(file, localTracks.length + idx)
        )
      );

      for (const track of created) {
        localUrlsRef.current.push(track.audioUrl);
      }

      setLocalTracks((prev) => [...created, ...prev]);
      return created;
    },
    [localTracks.length]
  );

  return (
    <LibraryProvider>
      <PlayerWithLibrary
        tracks={tracks}
        localTracks={localTracks}
        albums={albums}
        onUploadFiles={handleUploadFiles}
      />
    </LibraryProvider>
  );
}

export default App;
