/* Auto-extracted from the original index.html — markup preserved byte-for-byte. */
import React from 'react';

const HTML = `<div class="tm-backdrop" id="tm-bulk-back">
  <div class="tm-modal">
    <div class="tm-modal-head"><h2>Bulk Add Songs</h2><button type="button" class="tm-close" data-tm-close="tm-bulk-back" aria-label="Close">×</button></div>
    <form id="tm-bulk-form">
      <label class="tm-field"><span>PASTE LINKS — ONE PER LINE</span><textarea id="tm-bulk-text" placeholder="https://www.youtube.com/watch?v=...&#10;https://youtu.be/..."></textarea><small>Hundreds or thousands at once is fine. Duplicates and invalid links are skipped. Titles load in the background.</small></label>
      <label class="tm-field"><span>PLAYLIST</span><select id="tm-bulk-playlist"></select></label>
      <div class="tm-modal-actions"><button type="button" class="tm-btn" data-tm-close="tm-bulk-back">Cancel</button><button type="submit" class="tm-btn primary">Import Links</button></div>
    </form>
  </div>
</div>`;

export default function TMusicBulkModal() {
  return (
    <div className="react-slice" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: HTML }} />
  );
}
