import React from 'react';

import AuthScreen from './components/AuthScreen.jsx';
import PublicPage from './components/PublicPage.jsx';
import AppShell from './components/AppShell.jsx';
import YouTubeHost from './components/YouTubeHost.jsx';
import ToolContextMenu from './components/ToolContextMenu.jsx';
import PasswordResetOverlay from './components/PasswordResetOverlay.jsx';
import ToolOverlay from './components/ToolOverlay.jsx';
import ConfirmOverlay from './components/ConfirmOverlay.jsx';
import ResetOverlay from './components/ResetOverlay.jsx';
import ImportOverlay from './components/ImportOverlay.jsx';
import SettingsOverlay from './components/SettingsOverlay.jsx';
import ImportFileInput from './components/ImportFileInput.jsx';
import ToastStack from './components/ToastStack.jsx';
import TMusicSongModal from './components/TMusicSongModal.jsx';
import TMusicBulkModal from './components/TMusicBulkModal.jsx';
import TMusicPlaylistModal from './components/TMusicPlaylistModal.jsx';
import TMusicSettingsModal from './components/TMusicSettingsModal.jsx';
import TMusicEqualizer from './components/TMusicEqualizer.jsx';

/**
 * Toolify UI shell.
 *
 * Every child owns one original top-level region of index.html. The markup is
 * kept exactly as it was, including every id/data attribute the classic
 * modules rely on. The components are intentionally static: legacy services
 * mutate their own subtrees and React never re-renders them, so behaviour and
 * visuals stay byte-for-byte identical.
 */
export default function App() {
  return (
    <>
      <AuthScreen />
      <PublicPage />
      <AppShell />
      <YouTubeHost />
      <ToolContextMenu />
      <PasswordResetOverlay />
      <ToolOverlay />
      <ConfirmOverlay />
      <ResetOverlay />
      <ImportOverlay />
      <SettingsOverlay />
      <ImportFileInput />
      <ToastStack />
      <TMusicSongModal />
      <TMusicBulkModal />
      <TMusicPlaylistModal />
      <TMusicSettingsModal />
      <TMusicEqualizer />
    </>
  );
}
