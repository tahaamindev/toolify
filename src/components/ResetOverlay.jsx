/* Auto-extracted from the original index.html — markup preserved byte-for-byte. */
import React from 'react';

const HTML = `<div class="overlay" id="reset-overlay">
  <div class="modal" style="max-width:400px;" role="dialog" aria-modal="true">
    <div class="modal-header">
      <div class="modal-title">Reset Toolify?</div>
      <button class="modal-close" id="reset-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
    </div>

    <div class="modal-body">
      <div class="warn-box">
        <svg viewBox="0 0 24 24" fill="none"><path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" stroke-width="1.8"/></svg>
        <div>All locally stored tools, categories and preferences will be permanently removed. This cannot be undone.</div>
      </div>
      <div class="field">
        <label class="field-label" for="reset-input">Type <strong>RESET</strong> to confirm</label>
        <input class="field-input" id="reset-input" placeholder="RESET" autocomplete="off">
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" id="reset-cancel">Cancel</button>
      <button class="btn btn-danger-solid" id="reset-ok" disabled>Reset App</button>
    </div>
  </div>
</div>`;

export default function ResetOverlay() {
  return (
    <div className="react-slice" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: HTML }} />
  );
}
