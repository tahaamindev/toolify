// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import App from '../src/App.jsx';

describe('React shell render', () => {
  it('produces the same critical DOM ids the classic modules query', () => {
    const host = document.createElement('div');
    host.id = 'root';
    document.body.appendChild(host);
    const root = createRoot(host);
    globalThis.IS_REACT_ACT_ENVIRONMENT = false;
    flushSync(() => root.render(<App />));

    const ids = [
      /* splash + desktop gate stay static in index.html so boot scripts see them. */
      'auth-screen', 'public-page',
      'app', 'mac-search-input', 'tool-grid', 'sidebar-nav',
      'music-player', 'tm-app', 'tm-queue', 'notes-panel', 'tasks-panel',
      'clock-panel', 'books-panel', 'tool-overlay', 'settings-overlay',
      'import-file-input', 'toast-stack', 'tm-song-back', 'tm-settings-back',
      'tm-eq-back'
    ];
    ids.forEach((id) => expect(document.getElementById(id), id).toBeTruthy());
    /* The workspace dock is a class in the original markup, not an id. */
    expect(document.querySelector('.quick-tools')).toBeTruthy();
    expect(document.querySelector('.quick-tools-panel')).toBeTruthy();

    expect(host.style.display).toBe('');
    expect(document.querySelectorAll('#tm-app [data-tm-view]').length).toBeGreaterThan(0);
    expect(document.querySelector('#music-player')).toBeTruthy();
    expect(document.querySelector('form#auth-form')).toBeTruthy();

    const renderedIds = [...document.querySelectorAll('[id]')].map((el) => el.id);
    const duplicates = renderedIds.filter((id, index) => renderedIds.indexOf(id) !== index);
    expect([...new Set(duplicates)]).toEqual([]);

    flushSync(() => root.unmount());
  });
});
