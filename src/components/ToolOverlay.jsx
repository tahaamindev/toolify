/* Auto-extracted from the original index.html — markup preserved byte-for-byte. */
import React from 'react';

const HTML = `<div class="overlay" id="tool-overlay">
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="tool-modal-title">
    <div class="modal-header">
      <div class="modal-title" id="tool-modal-title">Add Tool</div>
      <button class="modal-close" id="tool-modal-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
    </div>
    <div class="modal-body">
      <div id="dup-warning" class="warn-box" style="display:none;">
        <svg viewBox="0 0 24 24" fill="none"><path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" stroke-width="1.8"/></svg>
        <div>This tool already exists in your library. Add anyway?</div>
      </div>
      <div class="field">
        <label class="field-label" for="f-name">Tool Name</label>
        <input class="field-input" id="f-name" maxlength="60" placeholder="e.g. ChatGPT">
        <div class="field-error" id="err-name">Please enter a tool name.</div>
      </div>
      <div class="field">
        <label class="field-label" for="f-url">URL</label>
        <input class="field-input" id="f-url" maxlength="500" placeholder="example.com">
        <div class="field-error" id="err-url">Please enter a valid web address.</div>
      </div>
      <div class="field">
        <label class="field-label" for="f-category">Category</label>
        <select class="field-select" id="f-category"></select>
      </div>
      <div class="field">
        <label class="field-label" for="f-desc">Short Description</label>
        <textarea class="field-textarea" id="f-desc" maxlength="160" placeholder="What this tool is for…"></textarea>
        </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-ghost" id="tool-cancel">Cancel</button>
      <button class="btn btn-solid" id="tool-save">Save Tool</button>
    </div>
  </div>
</div>`;

export default function ToolOverlay() {
  return (
    <div className="react-slice" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: HTML }} />
  );
}
