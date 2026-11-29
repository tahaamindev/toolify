/* Auto-extracted from the original index.html — markup preserved byte-for-byte. */
import React from 'react';

const HTML = `<div class="overlay" id="settings-overlay">
  <div class="modal wide" role="dialog" aria-modal="true">
    <div class="modal-header">
      <div class="modal-title">Settings</div>
      <button class="modal-close" id="settings-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
    </div>
    <div class="settings-layout">
      <div class="settings-nav" id="settings-nav">
        <button class="settings-nav-item" data-panel="general">General</button>
        <button class="settings-nav-item" data-panel="account">Accounts</button>
        <button class="settings-nav-item" data-panel="tools">Tools</button>
        <button class="settings-nav-item" data-panel="sidebar">Sidebar</button>
        <button class="settings-nav-item" data-panel="categories">Categories</button>
        <button class="settings-nav-item" data-panel="backup">Backup &amp; Restore</button>
        <button class="settings-nav-item" data-panel="appearance">Appearance</button>
        <button class="settings-nav-item" data-panel="data">Data</button>
        <button class="settings-nav-item" data-panel="report">Report a Bug</button>
        <button class="settings-nav-item" data-panel="about">About</button>
      </div>
      <div class="settings-panel" id="settings-panel"></div>
    </div>
  </div>
</div>`;

export default function SettingsOverlay() {
  return (
    <div className="react-slice" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: HTML }} />
  );
}
