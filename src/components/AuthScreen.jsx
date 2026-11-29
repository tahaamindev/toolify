/* Auto-extracted from the original index.html — markup preserved byte-for-byte. */
import React from 'react';

const HTML = `<section id="auth-screen">
  <nav class="auth-nav" aria-label="Toolify navigation">
    <a class="auth-nav-brand" href="#" aria-label="Toolify home">Toolify</a>
    <div class="auth-nav-links">
      <button type="button" data-public-page="about">About</button>
      <button type="button" data-public-page="contact">Contact</button>
      <button type="button" class="auth-nav-download" data-download-app>Download App</button>
    </div>
  </nav>
  <div class="auth-showcase">
    <div class="auth-showcase-content">
      <h2>Every tool. One place.</h2>
    </div>
  </div>
  <div class="auth-panel">
    <div class="auth-card">
      <div class="auth-brand">Toolify</div>
      <h1 id="auth-title">Welcome back</h1>
      <p class="auth-sub" id="auth-sub">Sign in to access your personal cloud-synced tool library.</p>
      <form id="auth-form">
        <div class="auth-field"><label for="auth-email">Email address</label><input id="auth-email" type="email" autocomplete="email" required placeholder="you@example.com"></div>
        <div class="auth-field" id="auth-password-wrap"><label for="auth-password">Password</label><div class="password-wrap"><input id="auth-password" type="password" autocomplete="current-password" minlength="6" placeholder="At least 6 characters"><button type="button" class="password-toggle" data-target="auth-password" aria-label="Show password"><svg viewBox="0 0 24 24" fill="none"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.8"/></svg></button></div></div>
        <div class="auth-field" id="auth-confirm-wrap" style="display:none"><label for="auth-confirm">Confirm password</label><div class="password-wrap"><input id="auth-confirm" type="password" autocomplete="new-password" minlength="6" placeholder="Repeat password"><button type="button" class="password-toggle" data-target="auth-confirm" aria-label="Show password"><svg viewBox="0 0 24 24" fill="none"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.8"/></svg></button></div></div>
        <div class="auth-actions"><button class="auth-primary" id="auth-submit" type="submit">Sign in</button></div>
      </form>
      <div class="auth-links">
        <button type="button" id="auth-forgot">Forgot password?</button>
        <button type="button" id="auth-toggle">New to Toolify? Sign up</button>
      </div>
      <div class="auth-message" id="auth-message" role="status"></div>
    </div>
  </div>
</section>`;

export default function AuthScreen() {
  return (
    <div className="react-slice" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: HTML }} />
  );
}
