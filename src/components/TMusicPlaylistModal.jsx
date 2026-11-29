/* Auto-extracted from the original index.html — markup preserved byte-for-byte. */
import React from 'react';

const HTML = `<div class="tm-backdrop" id="tm-playlist-back">
  <div class="tm-modal">
    <div class="tm-modal-head"><h2>Create Playlist</h2><button type="button" class="tm-close" data-tm-close="tm-playlist-back" aria-label="Close">×</button></div>
    <form id="tm-playlist-form">
      <label class="tm-field"><span>PLAYLIST NAME *</span><input id="tm-playlist-name" maxlength="50" required placeholder="e.g. Study Mix"></label>
      <div class="tm-modal-actions"><button type="button" class="tm-btn" data-tm-close="tm-playlist-back">Cancel</button><button type="submit" class="tm-btn primary">Create Playlist</button></div>
    </form>
  </div>
</div>`;

export default function TMusicPlaylistModal() {
  return (
    <div className="react-slice" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: HTML }} />
  );
}
