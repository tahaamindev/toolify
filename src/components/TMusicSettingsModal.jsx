/* Auto-extracted from the original index.html — markup preserved byte-for-byte. */
import React from 'react';

const HTML = `<div class="tm-backdrop" id="tm-settings-back">
  <div class="tm-modal">
    <div class="tm-modal-head"><h2>Settings &amp; Backups</h2><button type="button" class="tm-close" data-tm-close="tm-settings-back" aria-label="Close">×</button></div>
    <div class="tm-setting">
      <b>Color themes</b><p>Choose a palette. The whole player updates instantly and your choice is saved.</p>
      <div class="tm-palette" id="tm-theme-palette">
        <button type="button" class="tm-dot" data-tm-theme-choice="silver" title="Silver · Black &amp; White" aria-label="Silver" style="--c1:#202428;--c2:#c7cdd2"><span></span></button>
        <button type="button" class="tm-dot" data-tm-theme-choice="classic" title="Classic" aria-label="Classic" style="--c1:#6477ee;--c2:#906ce8"><span></span></button>
        <button type="button" class="tm-dot" data-tm-theme-choice="ocean" title="Ocean teal" aria-label="Ocean" style="--c1:#087eae;--c2:#22c6c8"><span></span></button>
        <button type="button" class="tm-dot" data-tm-theme-choice="rose" title="Rose" aria-label="Rose" style="--c1:#d14d87;--c2:#9b70e8"><span></span></button>
        <button type="button" class="tm-dot" data-tm-theme-choice="pink" title="Pink" aria-label="Pink" style="--c1:#d63384;--c2:#ff79b0"><span></span></button>
        <button type="button" class="tm-dot" data-tm-theme-choice="lavender" title="Lavender" aria-label="Lavender" style="--c1:#8b5cf6;--c2:#c084fc"><span></span></button>
        <button type="button" class="tm-dot" data-tm-theme-choice="forest" title="Forest" aria-label="Forest" style="--c1:#33845c;--c2:#9bbf4a"><span></span></button>
        <button type="button" class="tm-dot" data-tm-theme-choice="sunset" title="Sunset" aria-label="Sunset" style="--c1:#d86b36;--c2:#d94b78"><span></span></button>
        <button type="button" class="tm-dot" data-tm-theme-choice="midnight" title="Midnight dark" aria-label="Midnight" style="--c1:#7f91ff;--c2:#c17bff"><span></span></button>
      </div>
      <label class="tm-field"><span>CUSTOM ACCENT COLOR</span><input type="color" id="tm-custom-accent" value="#4b535b" aria-label="Choose custom accent color"></label>
      <div class="tm-theme-current" id="tm-theme-current">Current: Silver · Black &amp; White</div>
    </div>
    <div class="tm-setting"><b>Keyboard shortcuts</b><p>Shortcuts work when you are not typing in a text field.</p>
      <div class="tm-keys">
        <span>Play / Pause <kbd>Space</kbd></span><span>Volume <kbd>↑ / ↓</kbd></span><span>Seek 5s <kbd>→ / ←</kbd></span>
        <span>Mute <kbd>M</kbd></span><span>Next / previous <kbd>N / P</kbd></span><span>Shuffle <kbd>S</kbd></span>
        <span>Repeat <kbd>R</kbd></span><span>Equalizer <kbd>E</kbd></span><span>Close popup <kbd>Esc</kbd></span>
      </div>
    </div>
    <div class="tm-setting"><b>Automatic backup</b><p id="tm-auto-status">Automatic local snapshots are enabled and saved in this browser.</p><button type="button" class="tm-btn" id="tm-manual-snapshot">Create snapshot now</button></div>
    <div class="tm-setting"><b>Export library backup</b><p>Save songs, favorites, playlists and queue as a T Music JSON backup.</p><button type="button" class="tm-btn primary" id="tm-export">↥ Export backup</button></div>
    <div class="tm-setting"><b>Import library backup</b><p>Restore a T Music backup. Existing songs are kept; duplicates by video ID are skipped.</p><button type="button" class="tm-btn" id="tm-import">↧ Import backup</button><input type="file" id="tm-import-file" accept=".json,application/json" hidden></div>
    <div class="tm-setting"><b>Smart audio fallback (free YouTube API key)</b><p>When a video blocks embedding, T Music finds an embeddable alternate upload of the same song. It also checks links accurately and loads titles fast. Get a key: Google Cloud Console → enable "YouTube Data API v3" → Credentials → Create API key.</p>
      <label class="tm-field"><input type="password" id="tm-api-key" placeholder="Paste API key" autocomplete="off"></label>
      <div class="tm-modal-actions"><button type="button" class="tm-btn primary" id="tm-save-key">Save key</button><button type="button" class="tm-btn" id="tm-check-all">✓ Check all songs</button><button type="button" class="tm-btn" id="tm-alt-all">♻ Find alternates</button></div>
    </div>
    <div class="tm-setting"><b>Unavailable songs</b><p id="tm-bad-info">Songs YouTube won't play in an embedded player are flagged and skipped automatically.</p>
      <div class="tm-modal-actions"><button type="button" class="tm-btn" id="tm-retry-bad">⟳ Retry all</button><button type="button" class="tm-btn danger" id="tm-remove-bad">Remove them</button></div>
    </div>
    <div class="tm-setting"><b>Playback notes</b><p>Videos whose owners disabled embedding can't be played in any third-party player. T Music flags and skips them. Open Toolify from localhost or a web host (not as a plain file) so YouTube allows playback.</p></div>
  </div>
</div>`;

export default function TMusicSettingsModal() {
  return (
    <div className="react-slice" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: HTML }} />
  );
}
