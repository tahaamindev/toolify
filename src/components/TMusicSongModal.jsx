/* Auto-extracted from the original index.html — markup preserved byte-for-byte. */
import React from 'react';

const HTML = `<div class="tm-backdrop" id="tm-song-back">
  <div class="tm-modal">
    <div class="tm-modal-head"><h2 id="tm-song-modal-title">Add a Song</h2><button type="button" class="tm-close" data-tm-close="tm-song-back" aria-label="Close">×</button></div>
    <form id="tm-song-form">
      <label class="tm-field"><span>YOUTUBE VIDEO LINK *</span><input type="url" id="tm-url" required placeholder="Paste YouTube link here"><small id="tm-fetch-hint">The title will be fetched from YouTube automatically when possible.</small></label>
      <label class="tm-field"><span>SONG TITLE — EDITABLE *</span><input id="tm-title" required placeholder="YouTube title will appear here"></label>
      <label class="tm-field"><span>ARTIST / CHANNEL</span><input id="tm-artist" placeholder="YouTube channel name (optional)"></label>
      <label class="tm-field"><span>PLAYLIST</span><select id="tm-song-playlist"></select></label>
      <input type="hidden" id="tm-edit-id">
      <div class="tm-modal-actions"><button type="button" class="tm-btn danger hide" id="tm-del-song">Delete</button><button type="button" class="tm-btn" data-tm-close="tm-song-back">Cancel</button><button type="submit" class="tm-btn primary">Save Song</button></div>
    </form>
  </div>
</div>`;

export default function TMusicSongModal() {
  return (
    <div className="react-slice" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: HTML }} />
  );
}
