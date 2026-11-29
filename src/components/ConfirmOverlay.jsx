/* Auto-extracted from the original index.html — markup preserved byte-for-byte. */
import React from 'react';

const HTML = `<div class="overlay" id="confirm-overlay">
  <div class="modal" style="max-width:380px;" role="dialog" aria-modal="true">
    <div class="modal-header">
      <div class="modal-title" id="confirm-title">Delete this tool?</div>
      <button class="modal-close" id="confirm-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
    </div>
    <div class="modal-body">
      <p id="confirm-msg" style="font-size:13px; color:var(--text-secondary); line-height:1.55;">This action will remove this tool from your Toolify library.</p>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" id="confirm-cancel">Cancel</button>
      <button class="btn btn-danger-solid" id="confirm-ok">Delete</button>
    </div>
  </div>
</div>`;

export default function ConfirmOverlay() {
  return (
    <div className="react-slice" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: HTML }} />
  );
}
