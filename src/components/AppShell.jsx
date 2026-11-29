/* Auto-extracted from the original index.html — markup preserved byte-for-byte. */
import React from 'react';

const HTML = `<div id="app" style="display:none">
  <div class="mac-menubar" role="toolbar" aria-label="Toolify status menu">
    <div class="mac-menubar-actions">
      <div class="mac-menubar-left">
        <button id="mac-about" type="button">About</button>
        <button id="mac-contact" type="button">Contact</button>
      </div>
      <label class="mac-search" for="mac-search-input" aria-label="Search tools">
        <svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.8"/><path d="M16 16l4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        <input id="mac-search-input" type="search" placeholder="Search tools">
      </label>
      <div class="mac-menubar-right">
        <button id="mac-signout" type="button" title="Sign out">Sign out</button>
        <time class="mac-menubar-clock" id="mac-clock"></time>
        <button id="mac-settings" type="button" aria-label="Settings">
          <svg viewBox="0 0 24 24" fill="none"><path d="M12 15a3 3 0 100-6 3 3 0 000 6z" stroke="currentColor" stroke-width="1.8"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" stroke="currentColor" stroke-width="1.6"/></svg>
        </button>
      </div>
    </div>
  </div>
  <!-- ============ SIDEBAR ============ -->
  <aside id="sidebar">
    <div class="brand">
      <img class="brand-mark" src="logo.png?v=3" alt="Toolify">
      <div class="brand-name">Toolify</div>
    </div>
    <nav class="sidebar-scroll" id="sidebar-nav">
      <div class="nav-section" id="nav-system"></div>
      <div class="nav-section">
        <div class="sidebar-section-title">Categories</div>
        <div id="nav-categories"></div>
      </div>
    </nav>
    <div class="sidebar-footer">
      <button class="btn-add-tool" id="btn-add-tool-sidebar">
        <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>
        <span>Add Tool</span>
      </button>
      <button class="collapse-toggle" id="btn-collapse" title="Collapse sidebar" aria-label="Collapse sidebar">
        <svg viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
    </div>
  </aside>

  <!-- ============ MAIN ============ -->
  <main id="main">
    <div class="topbar">
      <button class="mobile-menu-btn" id="btn-mobile-menu" aria-label="Open menu" aria-expanded="false" aria-controls="sidebar">
        <svg viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
      <div class="topbar-title-wrap">
        <div class="topbar-title" id="view-title">All Tools</div>
        <div class="topbar-sub" id="view-sub">0 tools</div>
      </div>
      <div class="topbar-controls">
        <div class="sort-wrap">
          <button class="sort-btn" id="sort-btn">
            <span id="sort-label">Newest</span>
            <svg viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="sort-menu" id="sort-menu">
            <button class="sort-option" data-sort="newest">Newest</button>
            <button class="sort-option" data-sort="oldest">Oldest</button>
            <button class="sort-option" data-sort="az">A – Z</button>
            <button class="sort-option" data-sort="za">Z – A</button>
            <button class="sort-option" data-sort="recent">Recently opened</button>
          </div>
        </div>
        <div class="view-toggle">
          <button class="view-btn" data-view="grid" aria-label="Grid view"><svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="2"/><rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="2"/><rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="2"/><rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="2"/></svg></button>
          <button class="view-btn" data-view="list" aria-label="List view"><svg viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
          <button class="view-btn" data-view="compact" aria-label="Compact view"><svg viewBox="0 0 24 24" fill="none"><circle cx="6" cy="6" r="2.2" fill="currentColor"/><circle cx="12" cy="6" r="2.2" fill="currentColor"/><circle cx="18" cy="6" r="2.2" fill="currentColor"/><circle cx="6" cy="12" r="2.2" fill="currentColor"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><circle cx="18" cy="12" r="2.2" fill="currentColor"/><circle cx="6" cy="18" r="2.2" fill="currentColor"/><circle cx="12" cy="18" r="2.2" fill="currentColor"/><circle cx="18" cy="18" r="2.2" fill="currentColor"/></svg></button>
        </div>
      </div>
    </div>
    <div class="content-scroll">

      <!-- ============ INLINE PDF BOOK READER ============ -->
      <section class="book-reader" id="book-reader" role="region" aria-label="PDF book reader" hidden>
        <header class="book-reader-header">
          <div class="book-reader-heading">
            <div class="book-reader-title" id="book-reader-title">Your book</div>
            <div class="book-reader-subtitle" id="book-reader-subtitle">3D flipbook</div>
          </div>
          <div class="book-reader-actions">
            <div class="book-zoom-group" role="group" aria-label="Zoom controls">
              <button class="book-reader-icon-btn" id="book-zoom-out" type="button" title="Zoom out" aria-label="Zoom out">
                <svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
              </button>
              <span class="book-zoom-label" id="book-zoom-label">100%</span>
              <button class="book-reader-icon-btn" id="book-zoom-in" type="button" title="Zoom in" aria-label="Zoom in">
                <svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
              </button>
            </div>
            <button class="book-reader-icon-btn" id="book-fullscreen-btn" type="button" title="Fullscreen" aria-label="Fullscreen">
              <svg viewBox="0 0 24 24" fill="none"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <button class="modal-close" id="book-close" type="button" aria-label="Close book"><svg viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
          </div>
        </header>
        <div class="book-reader-body">
          <div class="book-stage" id="book-stage">
            <div class="book-loading" id="book-loading">Preparing your book…</div>
            <div id="book"></div>
          </div>
        </div>
        <footer class="book-reader-footer">
          <div class="book-progress"><span id="book-progress-bar"></span></div>
          <div class="book-controls">
            <button type="button" id="book-prev">&lsaquo; Previous</button>
            <label class="book-page-jump" for="book-page-input">
              <span>Page</span>
              <input type="number" id="book-page-input" min="1" step="1" inputmode="numeric" aria-label="Jump to page" value="1">
              <span class="book-page-total" id="book-page-total">/ 0</span>
            </label>
            <button type="button" id="book-next">Next &rsaquo;</button>
            <button type="button" class="book-fullscreen-footer" id="book-fullscreen-footer" title="Fullscreen" aria-label="Fullscreen">
              <svg viewBox="0 0 24 24" fill="none"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </div>
        </footer>
      </section>

      <div class="grid" id="tool-grid"></div>
    </div>
  </main>

  <!-- ============ RIGHT SIDEBAR ============ -->
  <aside class="quick-tools" aria-label="Workspace sidebar">
    <nav class="quick-tools-rail" aria-label="Sidebar panels">
      <button class="quick-tools-tab active" type="button" data-right-panel="home" data-tooltip="Workspace" aria-label="Workspace" aria-pressed="true">
        <svg viewBox="0 0 24 24" fill="none"><path d="M3 10.8 12 4l9 6.8v8.7a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5v-8.7Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 21v-7h6v7" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
      </button>
      <button class="quick-tools-tab" id="music-player-toggle" type="button" data-right-panel="music" data-tooltip="Music player" aria-label="Music player" aria-pressed="false">
        <svg viewBox="0 0 24 24" fill="none"><path d="M9 18V5l12-2v13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="18" r="3" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="16" r="3" stroke="currentColor" stroke-width="1.8"/></svg>
      </button>
      <button class="quick-tools-tab" type="button" data-right-panel="notes" data-tooltip="Notes" aria-label="Notes" aria-pressed="false">
        <svg viewBox="0 0 24 24" fill="none"><path d="M6 3.5h9l4 4v13H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 4v5h5M8 13h8M8 17h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <button class="quick-tools-tab" type="button" data-right-panel="tasks" data-tooltip="Tasks" aria-label="Tasks" aria-pressed="false">
        <svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="4" width="17" height="16" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M7.4 9.2l1.5 1.5 2.7-2.9M13.8 9.7h3.3M7.4 15.2l1.5 1.5 2.7-2.9M13.8 15.7h3.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <button class="quick-tools-tab" type="button" data-right-panel="books" data-tooltip="Books" aria-label="Books" aria-pressed="false">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 6.5c-1.8-1.3-4-1.8-7-1.7v13c3-.1 5.2.4 7 1.7 1.8-1.3 4-1.8 7-1.7v-13c-3-.1-5.2.4-7 1.7Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 6.5v13" stroke="currentColor" stroke-width="1.7"/></svg>
      </button>
      <button class="quick-tools-tab" type="button" data-right-panel="clock" data-tooltip="Clock" aria-label="Clock" aria-pressed="false">
        <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3.2 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
    </nav>
    <div class="quick-tools-panel">
      <section class="right-home-panel" id="right-home-panel" aria-label="What's new in Toolify">
        <section class="sidebar-announcement" aria-labelledby="sidebar-announcement-title">
          <header class="sidebar-announcement-head">
            <span class="sidebar-announcement-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6L12 4z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
            </span>
            <div class="sidebar-announcement-head-text">
              <span class="sidebar-announcement-eyebrow">Coming soon · v2.0.0</span>
              <h2 class="sidebar-announcement-title" id="sidebar-announcement-title">Toolify 2.0.0</h2>
            </div>
            <span class="sidebar-announcement-status">Expected</span>
          </header>
          <p class="sidebar-announcement-tagline">The Next Evolution of Toolify</p>
          <p class="sidebar-announcement-summary">Get ready for a whole new Toolify experience, arriving <strong>December 15, 2026</strong>. A <strong>fresh design</strong>, <strong>powerful tools</strong>, <strong>everyday essentials</strong>, and your very own <strong>Personal OS</strong> — all in one place.</p>
          <ul class="sidebar-announcement-list">
            <li><strong>A stunning, all-new</strong> user interface</li>
            <li><strong>Powerful tools</strong> to boost your productivity</li>
            <li><strong>Essential utilities</strong> for everyday tasks</li>
            <li>A <strong>smarter, more personalized</strong> OS experience</li>
            <li><strong>Better performance</strong> and exciting new features</li>
          </ul>
          <p class="sidebar-announcement-more"><strong>One Platform. Endless Possibilities.</strong></p>
          <div class="sidebar-announcement-hero-line">SOMETHING BIGGER IS COMING.</div>
          <p class="sidebar-announcement-stay">Stay tuned!</p>
        </section>
        <section class="sidebar-announcement sidebar-announcement-books" aria-labelledby="sidebar-books-title">
          <header class="sidebar-announcement-head">
            <span class="sidebar-announcement-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 6.5C9.8 5 7.2 4.4 4 5v13c3.2-.6 5.8 0 8 1.5 2.2-1.5 4.8-2.1 8-1.5V5c-3.2-.6-5.8 0-8 1.5z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 6.5v13" stroke="currentColor" stroke-width="1.6"/></svg>
            </span>
            <div class="sidebar-announcement-head-text">
              <span class="sidebar-announcement-eyebrow">New update</span>
              <h2 class="sidebar-announcement-title" id="sidebar-books-title">Books Viewer 3D</h2>
            </div>
          </header>
          <p class="sidebar-announcement-summary">Check out our new updated books viewer in 3D.</p>
          <button type="button" class="sidebar-announcement-action" id="sidebar-books-open">Open Books Viewer <span aria-hidden="true">→</span></button>
        </section>
      </section>
      <section class="music-player" id="music-player" aria-label="Music player" hidden>
        <div class="tm-app" id="tm-app" data-tm-theme="silver">
          <header class="tm-top">
            <div class="tm-brand">
              <div class="tm-logo">♫</div>
              <div><div class="tm-brand-title">T Music</div><div class="tm-brand-sub">Your personal sound space</div></div>
            </div>
            <div class="tm-top-actions">
              <button type="button" class="tm-btn" data-tm-action="settings" title="Settings" aria-label="Settings">⚙</button>
              <button type="button" class="tm-btn" data-tm-action="bulk" title="Bulk Add" aria-label="Bulk Add">☰</button>
              <button type="button" class="tm-btn primary" data-tm-action="add" title="Add Song" aria-label="Add Song">＋</button>
            </div>
          </header>

          <div class="tm-banner hide" id="tm-banner"><button type="button" class="tm-btn" id="tm-banner-close">Got it</button><b>⚠ One quick setup step for playback.</b> Open Toolify from a web address (localhost or hosting) instead of a plain file so YouTube allows playback.</div>

          <nav class="tm-nav" aria-label="Music views">
            <button type="button" class="active" data-tm-view="home">⌂ Dashboard</button>
            <button type="button" data-tm-view="all">♫ All Songs <span id="tm-all-count">0</span></button>
            <button type="button" data-tm-view="favorites">♡ Favorites <span id="tm-fav-count">0</span></button>
          </nav>
          <div class="tm-playlists" id="tm-playlists"></div>

          <div class="tm-welcome">
            <div><h2 id="tm-view-title">Good music. Good mood.</h2><p id="tm-view-subtitle">Your personal collection, ready when you are.</p></div>
            <input class="tm-search" id="tm-search" type="search" placeholder="⌕  Search your music…" aria-label="Search your music">
          </div>

          <section class="tm-card tm-player-card" aria-label="Now playing">
            <div class="tm-player-head"><span>NOW PLAYING</span><span class="tm-status" id="tm-status">READY</span></div>
            <div class="tm-video" id="tm-video">
              <div id="tm-youtube-wrap"><div id="tm-youtube-player"></div></div>
              <div class="tm-stage">
                <div class="tm-disc">♫<img id="tm-art" alt="" hidden></div>
                <div class="tm-stage-copy"><div class="tm-bars"><i></i><i></i><i></i><i></i><i></i></div><div id="tm-stage-text">Add a YouTube link, then press play.</div></div>
              </div>
            </div>
            <div class="tm-track">
              <div class="tm-cover" id="tm-now-cover">♫</div>
              <div class="tm-track-copy"><b id="tm-now-title">Nothing playing yet</b><span id="tm-now-artist">Choose a song to begin</span></div>
              <span id="tm-time-label">--:--</span>
            </div>
            <div class="tm-progress-row"><span id="tm-elapsed">0:00</span><input id="tm-progress" type="range" min="0" max="1000" value="0" aria-label="Seek"><span id="tm-duration">0:00</span></div>
            <div class="tm-controls">
              <button type="button" id="tm-shuffle" title="Shuffle" aria-label="Shuffle">⤨</button>
              <button type="button" id="tm-prev" title="Previous" aria-label="Previous">|◀</button>
              <button type="button" class="main" id="tm-toggle" title="Play or pause" aria-label="Play or pause">▶</button>
              <button type="button" id="tm-next" title="Next" aria-label="Next">▶|</button>
              <button type="button" id="tm-repeat" title="Repeat current song" aria-label="Repeat">↻</button>
              <button type="button" id="tm-vid-toggle" title="Show / hide video" aria-label="Show or hide video">▣</button>
              <span class="spacer"></span>
              <button type="button" id="tm-mute" title="Mute / unmute" aria-label="Mute or unmute">🔊</button>
              <button type="button" id="tm-eq-open" title="Open equalizer" aria-label="Open equalizer">☷</button>
              <input id="tm-volume" type="range" min="0" max="100" value="75" aria-label="Volume" title="Volume">
              <select id="tm-speed" aria-label="Playback speed" title="Playback speed">
                <option value=".5">0.5×</option><option value=".75">0.75×</option><option value="1" selected>1×</option>
                <option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="1.75">1.75×</option><option value="2">2×</option>
              </select>
            </div>
          </section>

          <section class="tm-card tm-queue-card" aria-label="Song list">
            <div class="tm-queue-head">
              <div>
                <h3 id="tm-list-title">Up Next</h3>
                <p id="tm-list-desc">Drag songs to change what plays next.</p>
                <div class="tm-mini"><span>♫ <b id="tm-stat-songs">0</b> songs</span><span>▤ <b id="tm-stat-lists">0</b> playlists</span><span>♡ <b id="tm-stat-favs">0</b> favorites</span></div>
              </div>
              <div class="tm-tools">
                <span class="tm-bg" id="tm-bg"></span>
                <select class="tm-select" id="tm-dashboard-source" title="Choose dashboard songs"><option value="all">All Songs</option><option value="favorites">♥ Favorites</option></select>
                <button type="button" class="tm-btn primary" id="tm-start">▶ Play All</button>
                <button type="button" class="tm-btn" id="tm-queue-add">＋ Add song</button>
                <button type="button" class="tm-btn" id="tm-clear-queue">Clear queue</button>
              </div>
            </div>
            <div class="tm-queue" id="tm-queue"></div>
          </section>
          <div class="tm-toast" id="tm-toast"></div>
        </div>
      </section>
      <section class="notes-panel" id="notes-panel" aria-label="Notes" hidden>
        <div class="notes-composer">
          <div class="notes-panel-title">Notes</div>
          <textarea id="quick-note-input" maxlength="2000" placeholder="Write a note…"></textarea>
          <button id="quick-note-add" type="button">Add Note</button>
        </div>
        <div class="notes-list-wrap">
          <div class="notes-list-title">Saved notes</div>
          <div class="notes-list" id="quick-notes-list"></div>
        </div>
      </section>
      <section class="tasks-panel" id="tasks-panel" aria-label="Tasks" hidden>
        <div class="tasks-composer">
          <div class="tasks-panel-heading">
            <div>
              <div class="tasks-panel-title">Tasks</div>
              <div class="tasks-subtitle" id="tasks-progress-label">0 of 0 completed</div>
            </div>
            <button class="tasks-mark-all" id="tasks-mark-all" type="button" title="Mark all as done" aria-label="Mark all as done">Mark all</button>
          </div>
          <form class="tasks-add-form" id="tasks-add-form" autocomplete="off">
            <input id="quick-task-input" type="text" maxlength="200" placeholder="Add a new task…" aria-label="New task">
            <button type="submit" aria-label="Add task" title="Add task">＋</button>
          </form>
        </div>
        <div class="tasks-list-wrap">
          <div class="tasks-toolbar">
            <div class="tasks-filters" role="group" aria-label="Filter tasks">
              <button class="tasks-filter active" type="button" data-task-filter="all" aria-pressed="true">All</button>
              <button class="tasks-filter" type="button" data-task-filter="active" aria-pressed="false">Active</button>
              <button class="tasks-filter" type="button" data-task-filter="done" aria-pressed="false">Done</button>
            </div>
            <button class="tasks-clear-done" id="tasks-clear-done" type="button" title="Clear completed tasks">Clear done</button>
          </div>
          <div class="tasks-progress" aria-hidden="true"><span id="tasks-progress-bar"></span></div>
          <div class="tasks-list" id="quick-tasks-list" aria-label="Task list"></div>
          <div class="tasks-remaining" id="tasks-remaining" aria-live="polite">0 tasks left</div>
        </div>
      </section>
      <section class="clock-panel" id="clock-panel" aria-label="Clock" hidden>
        <div class="clock-widget" id="clock-widget">
          <header class="clock-widget-header">
            <div class="clock-brand-group">
              <span class="clock-brand-ring" aria-hidden="true"></span>
              <div>
                <h2 class="clock-widget-title">Toolify Horology</h2>
                <div class="clock-widget-subtitle">Analog &amp; Digital</div>
              </div>
            </div>
            <div class="clock-theme-picker">
              <button type="button" class="clock-theme-toggle" id="clock-theme-toggle" title="Clock themes" aria-label="Clock themes" aria-haspopup="true" aria-expanded="false">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg>
              </button>
              <div class="clock-theme-menu" id="clock-theme-menu" role="menu" aria-label="Dial color theme" hidden>
                <button type="button" class="clock-theme-option" role="menuitemradio" aria-checked="false" data-set="minimal"><span class="clock-theme-dot" style="--dot:#a9b0aa"></span><span class="clock-theme-name">Minimal</span><span class="clock-theme-check">✓</span></button>
                <button type="button" class="clock-theme-option active" role="menuitemradio" aria-checked="true" data-set="emerald"><span class="clock-theme-dot" style="--dot:#22b876"></span><span class="clock-theme-name">Emerald</span><span class="clock-theme-check">✓</span></button>
                <button type="button" class="clock-theme-option" role="menuitemradio" aria-checked="false" data-set="forest"><span class="clock-theme-dot" style="--dot:#3a7d5c"></span><span class="clock-theme-name">Forest</span><span class="clock-theme-check">✓</span></button>
                <button type="button" class="clock-theme-option" role="menuitemradio" aria-checked="false" data-set="olive"><span class="clock-theme-dot" style="--dot:#6b8e23"></span><span class="clock-theme-name">Olive</span><span class="clock-theme-check">✓</span></button>
                <button type="button" class="clock-theme-option" role="menuitemradio" aria-checked="false" data-set="midnight"><span class="clock-theme-dot" style="--dot:#60a5fa"></span><span class="clock-theme-name">Midnight</span><span class="clock-theme-check">✓</span></button>
                <button type="button" class="clock-theme-option" role="menuitemradio" aria-checked="false" data-set="rose"><span class="clock-theme-dot" style="--dot:#f472b6"></span><span class="clock-theme-name">Rose</span><span class="clock-theme-check">✓</span></button>
                <button type="button" class="clock-theme-option" role="menuitemradio" aria-checked="false" data-set="orbita"><span class="clock-theme-dot" style="--dot:#48e875"></span><span class="clock-theme-name">Orbita</span><span class="clock-theme-check">✓</span></button>
              </div>
            </div>
          </header>

          <nav class="clock-nav-tabs" role="tablist" aria-label="Modes">
            <button type="button" class="clock-nav-tab active" data-tab="clock" role="tab" aria-selected="true">Clock</button>
            <button type="button" class="clock-nav-tab" data-tab="stopwatch" role="tab" aria-selected="false">Stopwatch</button>
            <button type="button" class="clock-nav-tab" data-tab="timer" role="tab" aria-selected="false">Timer</button>
          </nav>

          <!-- 1. CLOCK TAB (ANALOG + DIGITAL) -->
          <div class="clock-tab-panel active" id="clock-tab-clock" role="tabpanel">
            <div class="clock-toolbar-row">
              <select class="clock-select-input" id="clock-tz-select" aria-label="Timezone">
                <option value="local" selected>Local Time</option>
                <option value="Asia/Karachi">Islamabad / Karachi (PKT)</option>
                <option value="Asia/Dubai">Dubai (GST)</option>
                <option value="Europe/London">London (GMT/BST)</option>
                <option value="America/New_York">New York (EST/EDT)</option>
                <option value="Asia/Tokyo">Tokyo (JST)</option>
                <option value="UTC">UTC</option>
              </select>
              <button type="button" class="clock-mini-btn" id="clock-hour-format-btn" aria-pressed="false">12H</button>
            </div>

            <div class="clock-dial-stage">
              <div class="clock-analog-dial" data-dial="clock" aria-label="Analog clock">
                <div class="clock-ticks"></div>
                <div class="clock-numerals"></div>
                <div class="clock-date-window" id="clock-dial-date">21</div>
                <span class="clock-dial-brand">TOOLIFY</span>
                <span class="clock-dial-sub" id="clock-dial-meridiem">PM</span>
                <div class="clock-hand hour" id="clock-hour-hand"></div>
                <div class="clock-hand minute" id="clock-minute-hand"></div>
                <div class="clock-hand second" id="clock-second-hand"></div>
                <div class="clock-center-cap"></div>
              </div>

              <!-- ORBITA theme dial (rotating ring clock) -->
              <div class="orbita-dial" id="orbita-dial" aria-label="Orbita analog clock">
                <svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <defs>
                    <radialGradient id="orbita-face-grad" cx="50%" cy="45%" r="62%">
                      <stop offset="0%" stop-color="#0b150e"/>
                      <stop offset="68%" stop-color="#050805"/>
                      <stop offset="100%" stop-color="#000000"/>
                    </radialGradient>
                  </defs>
                  <circle class="orbita-face" cx="120" cy="120" r="114"/>
                  <circle class="orbita-boundary" cx="120" cy="120" r="114"/>
                  <circle class="orbita-boundary-inner" cx="120" cy="120" r="109"/>
                  <circle class="orbita-sweep" id="orbita-sweep" cx="120" cy="120" r="114"/>
                  <g id="orbita-seconds-ring"></g>
                  <g id="orbita-minutes-ring"></g>
                  <g id="orbita-hours-ring"></g>
                  <path class="orbita-pointer" d="M 225 120 L 234 114 L 234 126 Z"/>
                  <circle class="orbita-center-ring" cx="120" cy="120" r="7"/>
                  <circle class="orbita-center" cx="120" cy="120" r="3.2"/>
                </svg>
                <div class="orbita-caption">
                  <span class="orbita-day" id="orbita-day">SUNDAY</span>
                  <span class="orbita-date" id="orbita-date">22 NOVEMBER 2026</span>
                </div>
              </div>
            </div>

            <div class="clock-digital-strip">
              <div>
                <span class="clock-digital-time" id="clock-digital-clock">00:00:00</span>
                <span class="clock-digital-ampm" id="clock-digital-ampm">AM</span>
              </div>
              <div class="clock-digital-meta" id="clock-digital-date">Sat, Nov 21</div>
            </div>
          </div>

          <!-- 2. STOPWATCH TAB (ANALOG CHRONOGRAPH + DIGITAL) -->
          <div class="clock-tab-panel" id="clock-tab-stopwatch" role="tabpanel">
            <div class="clock-dial-stage">
              <div class="clock-analog-dial" data-dial="stopwatch" aria-label="Analog stopwatch dial">
                <div class="clock-ticks"></div>
                <div class="clock-numerals"></div>
                <div class="clock-subdial" aria-hidden="true">
                  <div class="clock-subdial-hand" id="clock-sw-sub-hand"></div>
                  <div class="clock-subdial-cap"></div>
                  <span class="clock-subdial-label">MIN</span>
                </div>
                <span class="clock-dial-brand">CHRONO</span>
                <span class="clock-dial-sub" id="clock-sw-dial-state">READY</span>
                <div class="clock-hand chrono-sec" id="clock-sw-sec-hand"></div>
                <div class="clock-center-cap"></div>
              </div>
            </div>

            <div class="clock-digital-strip centered">
              <div>
                <span class="clock-digital-time large" id="clock-sw-main">00:00.0</span>
                <span class="clock-digital-ms" id="clock-sw-cs">0</span>
              </div>
              <div class="clock-status-text" id="clock-sw-status">Ready</div>
            </div>

            <div class="clock-action-row">
              <button type="button" class="clock-btn primary" id="clock-sw-start-btn">Start</button>
              <button type="button" class="clock-btn warm" id="clock-sw-lap-btn" disabled>Lap</button>
              <button type="button" class="clock-btn" id="clock-sw-reset-btn">Reset</button>
            </div>

            <div class="clock-laps-box" id="clock-sw-laps">
              <div class="clock-laps-empty">No laps recorded yet</div>
            </div>
          </div>

          <!-- 3. TIMER TAB (ANALOG PROGRESS DIAL + DIGITAL) -->
          <div class="clock-tab-panel" id="clock-tab-timer" role="tabpanel">
            <div class="clock-presets-row">
              <button type="button" class="clock-preset-chip" data-seconds="60">1m</button>
              <button type="button" class="clock-preset-chip" data-seconds="300">5m</button>
              <button type="button" class="clock-preset-chip" data-seconds="900">15m</button>
              <button type="button" class="clock-preset-chip" data-seconds="1500">25m</button>
            </div>

            <div class="clock-custom-time-row">
              <div class="clock-field-wrap">
                <label class="clock-field-label" for="clock-tm-hr">Hours</label>
                <input type="number" class="clock-number-input" id="clock-tm-hr" min="0" max="23" value="0">
              </div>
              <div class="clock-field-wrap">
                <label class="clock-field-label" for="clock-tm-min">Minutes</label>
                <input type="number" class="clock-number-input" id="clock-tm-min" min="0" max="59" value="5">
              </div>
              <div class="clock-field-wrap">
                <label class="clock-field-label" for="clock-tm-sec">Seconds</label>
                <input type="number" class="clock-number-input" id="clock-tm-sec" min="0" max="59" value="0">
              </div>
            </div>

            <div class="clock-dial-stage">
              <div class="clock-analog-dial" data-dial="timer" aria-label="Analog countdown dial">
                <div class="clock-timer-ring" id="clock-tm-ring"></div>
                <div class="clock-ticks"></div>
                <div class="clock-numerals"></div>
                <span class="clock-dial-brand">COUNTDOWN</span>
                <span class="clock-dial-sub" id="clock-tm-dial-state">05:00</span>
                <div class="clock-hand timer-sec" id="clock-tm-sec-hand"></div>
                <div class="clock-center-cap"></div>
              </div>
            </div>

            <div class="clock-digital-strip centered">
              <div class="clock-digital-time large" id="clock-tm-display">05:00</div>
              <div class="clock-status-text" id="clock-tm-status">Set duration or pick a preset</div>
            </div>

            <div class="clock-action-row two-col">
              <button type="button" class="clock-btn primary" id="clock-tm-start-btn">Start</button>
              <button type="button" class="clock-btn" id="clock-tm-reset-btn">Reset</button>
            </div>
          </div>
        </div>
      </section>
      <section class="books-panel" id="books-panel" aria-label="PDF books" hidden>
        <button class="books-add-btn" id="books-add-btn" type="button">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          <span>Add PDF</span>
        </button>
        <input id="book-file-input" type="file" accept="application/pdf" hidden>
        <div class="books-heading-row"><span>Your books</span><span id="books-count">0</span></div>
        <div class="books-status" id="books-status" role="status" aria-live="polite"></div>
        <div class="books-list" id="books-list"></div>
      </section>
    </div>
  </aside>
</div>`;

export default function AppShell() {
  return (
    <div className="react-slice" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: HTML }} />
  );
}
