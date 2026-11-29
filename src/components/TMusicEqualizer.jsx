/* Auto-extracted from the original index.html — markup preserved byte-for-byte. */
import React from 'react';

const HTML = `<div class="tm-backdrop" id="tm-eq-back">
  <div class="tm-eq-window">
    <div class="tm-eq-top"><div><h2>Audio Studio</h2><div class="tm-theme-current">Live player controls · tactile equalizer panel</div></div><button type="button" class="tm-close" id="tm-eq-close" aria-label="Close equalizer">×</button></div>
    <div class="tm-eq-layout">
      <div class="tm-eq-left">
        <div class="tm-eq-video-host" id="tm-eq-video-host">
          <div class="tm-eq-disc" id="tm-eq-disc">
            <div class="tm-disc">♫</div>
            <div class="tm-eq-now" id="tm-eq-now">Nothing playing yet</div>
            <div class="tm-theme-current">NEXT UP</div>
            <div class="tm-eq-next" id="tm-eq-next">Your next song will appear here</div>
            <div class="tm-eq-actions">
              <button type="button" id="tm-eq-prev" aria-label="Previous">|◀</button>
              <button type="button" class="main" id="tm-eq-play" aria-label="Play or pause">▶</button>
              <button type="button" id="tm-eq-next-btn" aria-label="Next">▶|</button>
              <button type="button" id="tm-eq-mute" aria-label="Mute">🔊</button>
            </div>
          </div>
        </div>
      </div>
      <div class="tm-eq-right">
        <div class="tm-eq-sliders">
          <div class="tm-eq-band"><b>🔊 Bass</b><input type="range" min="-10" max="10" value="0" data-tm-band="bass" aria-label="Bass tone"><span id="tm-eq-bass-val">0</span></div>
          <div class="tm-eq-band"><b>✨ Treble</b><input type="range" min="-10" max="10" value="0" data-tm-band="treble" aria-label="Treble tone"><span id="tm-eq-treble-val">0</span></div>
        </div>
        <div class="tm-eq-master"><b>Seek through current song</b>
          <div class="tm-progress-row"><span id="tm-eq-elapsed">0:00</span><input id="tm-eq-progress" type="range" min="0" max="1000" value="0" aria-label="Seek through song"><span id="tm-eq-duration">0:00</span></div>
          <div class="tm-modal-actions"><button type="button" class="tm-btn" id="tm-eq-back5">⏪ Back 5s</button><button type="button" class="tm-btn" id="tm-eq-forward5">Forward 5s ⏩</button></div>
        </div>
        <div class="tm-eq-master"><b>Master volume</b><input id="tm-eq-volume" type="range" min="0" max="100" value="75" aria-label="Master volume"><p class="tm-theme-current">Bass and treble settings are saved as your preferred tone profile. YouTube embeds do not expose raw audio for real bass/treble processing, so those two sliders cannot change the sound of YouTube tracks. Volume, mute, seek bar and playback controls work.</p></div>
      </div>
    </div>
  </div>
</div>`;

export default function TMusicEqualizer() {
  return (
    <div className="react-slice" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: HTML }} />
  );
}
