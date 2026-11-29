/* Auto-extracted from the original index.html — markup preserved byte-for-byte. */
import React from 'react';

const HTML = `<div class="overlay" id="password-reset-overlay">
  <div class="modal" style="max-width:400px;" role="dialog" aria-modal="true" aria-labelledby="password-reset-title">
    <div class="modal-header">
      <div class="modal-title" id="password-reset-title">Set a new password</div>
      <button class="modal-close" id="password-reset-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
    </div>
    <div class="modal-body">
      <div class="field">
        <label class="field-label" for="password-reset-new">New password</label>
        <input class="field-input" id="password-reset-new" type="password" minlength="6" autocomplete="new-password">
      </div>
      <div class="field">
        <label class="field-label" for="password-reset-confirm">Confirm new password</label>
        <input class="field-input" id="password-reset-confirm" type="password" minlength="6" autocomplete="new-password">
      </div>
      <div class="field-error" id="password-reset-error" style="display:block"></div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" id="password-reset-cancel">Cancel</button>
      <button class="btn btn-solid" id="password-reset-save">Update password</button>
    </div>
  </div>
</div>`;

export default function PasswordResetOverlay() {
  return (
    <div className="react-slice" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: HTML }} />
  );
}
