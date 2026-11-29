/* Auto-extracted from the original index.html — markup preserved byte-for-byte. */
import React from 'react';

const HTML = `<div class="overlay" id="import-overlay">
  <div class="modal" style="max-width:420px;" role="dialog" aria-modal="true">
    <div class="modal-header">
      <div class="modal-title">Import Backup</div>
      <button class="modal-close" id="import-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
    </div>
    <div class="modal-body" id="import-body"></div>
    <div class="modal-footer">
      <button class="btn btn-ghost" id="import-cancel">Cancel</button>
      <button class="btn btn-solid" id="import-confirm">Merge Import</button>
    </div>
  </div>
</div>`;

export default function ImportOverlay() {
  return (
    <div className="react-slice" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: HTML }} />
  );
}
