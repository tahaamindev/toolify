import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const repo = process.cwd();
const read = (file) => fs.readFileSync(path.join(repo, file), 'utf8');

describe('Vite + React shell parity', () => {
  it('keeps every classic script, in the original order, after the React module', () => {
    const html = read('index.html');
    const moduleAt = html.indexOf('type="module" src="./src/main.jsx"');
    expect(moduleAt).toBeGreaterThan(-1);

    const scripts = [...html.matchAll(/<script defer src="\.\/(?:js\/|app\.js)[^"]*"><\/script>/g)];
    expect(scripts.length).toBe(21);
    expect(scripts[0].index).toBeGreaterThan(moduleAt);

    const order = scripts.map((match) => match[0].replace(/^.*src="\.\//, '').replace(/"><.*$/, ''));
    expect(order[0]).toBe('js/config.js');
    expect(order.at(-1)).toBe('app.js');
    expect(order).toContain('js/tmusic/core.js');
    expect(order).toContain('js/events.js');
  });

  it('has all referenced local assets available for Vite to copy/bundle', () => {
    const html = read('index.html');
    const refs = [...html.matchAll(/(?:src|href)="\.\/([^"#?]+)/g)].map((m) => m[1]);
    [...new Set(refs)].forEach((ref) => {
      const fromRoot = path.join(repo, ref);
      const fromPublic = path.join(repo, 'public', ref);
      expect(fs.existsSync(fromRoot) || fs.existsSync(fromPublic), ref).toBe(true);
    });
  });

  it('renders every original top-level UI region through a React component', () => {
    const app = read('src/App.jsx');
    const imports = [...app.matchAll(/import (\w+) from '\.\/components\/(\w+)\.jsx'/g)];
    expect(imports.length).toBe(18);

    imports.forEach(([, name, file]) => {
      const component = read(`src/components/${file}.jsx`);
      expect(component).toContain('dangerouslySetInnerHTML');
      expect(component).toContain(`function ${name}()`);
      expect(component.length).toBeGreaterThan(80);
    });
  });

  it('neutralises the React mount wrapper so CSS layout is unchanged', () => {
    expect(read('src/bridge.css')).toMatch(/#root\s*\{\s*display:\s*contents;\s*\}/);
  });

  it('bumped the service worker cache for the new build', () => {
    expect(read('public/sw.js')).toContain("'toolify-v91'");
  });
});
