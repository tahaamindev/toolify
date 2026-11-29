import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const repo = process.cwd();
const load = (file) => fs.readFileSync(path.join(repo, file), 'utf8');

function coreContext() {
  const storage = {};
  const windowStub = { addEventListener() {}, toast() {} };
  const sandbox = {
    window: windowStub,
    document: { getElementById: () => null, querySelectorAll: () => [], addEventListener() {}, createElement: () => ({ style: {}, click() {}, remove() {} }), body: { appendChild() {} } },
    localStorage: {
      getItem: (key) => (key in storage ? storage[key] : null),
      setItem: (key, value) => { storage[key] = String(value); },
      removeItem: (key) => { delete storage[key]; }
    },
    console, setTimeout, clearTimeout, Date, JSON, Map, Set, Math, Number, String, Array, Object,
    URL: Object.assign(URL, { createObjectURL: () => 'blob:x', revokeObjectURL() {} }),
    Blob: class {},
    State: { settings: {} },
    persistSettings: () => Promise.resolve()
  };
  vm.createContext(sandbox);
  vm.runInContext(load('public/js/tmusic/core.js'), sandbox);
  return { TM: windowStub.TM, storage };
}

describe('T Music v4 backup compatibility', () => {
  it('parses every supported YouTube URL shape', () => {
    const { TM } = coreContext();
    const cases = [
      ['https://youtu.be/dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
      ['https://www.youtube.com/watch?v=9bZkp7q19f0', '9bZkp7q19f0'],
      ['https://music.youtube.com/watch?v=aqz-KE-bpKQ', 'aqz-KE-bpKQ'],
      ['https://m.youtube.com/shorts/abcDEF12345', 'abcDEF12345'],
      ['https://www.youtube.com/embed/1234567890A', '1234567890A']
    ];
    cases.forEach(([url, id]) => expect(TM.videoId(url)).toBe(id));
    expect(TM.videoId('not a link')).toBeNull();
  });

  it('merges songs, playlists and queue while skipping duplicates', () => {
    const { TM, storage } = coreContext();
    TM.S.songs = [{ id: 'old', url: 'https://youtu.be/dQw4w9WgXcQ', title: 'Existing', v: 'dQw4w9WgXcQ' }];
    TM.reindex();
    TM.S.queue = ['old'];

    const added = TM.importBackup({
      app: 'T Music', version: 4,
      songs: [
        { id: 'n1', url: 'https://youtu.be/9bZkp7q19f0', title: 'Gangnam Style', playlistId: 'p1', favorite: true },
        { id: 'n2', url: 'https://youtu.be/dQw4w9WgXcQ', title: 'Duplicate' },
        { id: 'n3', url: 'invalid', title: 'Invalid' }
      ],
      playlists: [{ id: 'p1', name: 'Party' }],
      queue: ['n1', 'n2'],
      audioOnly: false,
      dashboardSource: 'playlist:p1',
      theme: 'ocean'
    });

    expect(added).toBe(1);
    expect(TM.S.songs.length).toBe(2);
    expect(TM.S.playlists.map((p) => p.name).join(',')).toBe('Party');
    expect(TM.S.queue.filter((id) => id === 'n1').length).toBe(1);
    expect(TM.S.audioOnly).toBe(false);
    expect(TM.S.dashboardSource).toBe('playlist:p1');
    expect(JSON.parse(storage['echovault-organized-v2']).songs.length).toBe(2);
    expect(JSON.parse(storage['tmusic-auto-backup-v1']).songs.length).toBe(2);
  });
});

describe('Toolify backup validation', () => {
  it('accepts a valid backup and drops invalid tools', () => {
    const sandbox = {
      window: { addEventListener() {} },
      document: { getElementById: () => null, querySelectorAll: () => [], addEventListener() {} },
      console, Date, JSON, Map, Set, URL, Object, Array, String, Number,
      BACKUP_APP_ID: 'toolify',
      BACKUP_SCHEMA_VERSION: 1,
      UNCATEGORIZED_ID: 'uncategorized',
      nowISO: () => '2026-01-01T00:00:00.000Z',
      uid: () => 'generated-id',
      normalizeURL: (url) => (/^https?:\/\//i.test(url) ? url : null),
      normalizeForDupCheck: (url) => url,
      State: { tools: [], categories: [], settings: {}, ui: {} },
      toast() {}, persistSettings: () => Promise.resolve(), renderSettingsPanel() {}, DB: {}
    };
    vm.createContext(sandbox);
    vm.runInContext(load('public/js/data.js'), sandbox);

    const result = sandbox.validateBackupPayload({
      app: 'toolify',
      schemaVersion: 1,
      tools: [
        { id: 't1', name: 'GitHub', url: 'https://github.com' },
        { id: 'bad', name: 'Broken', url: 'not-a-url' }
      ],
      categories: [{ id: 'cat1', name: 'Dev' }]
    });
    expect(result.valid).toBe(true);
    expect(result.tools.length).toBe(1);
    expect(result.invalidCount).toBe(1);
    expect(result.categories.length).toBe(2);

    const rejected = sandbox.validateBackupPayload({ app: 'nope', schemaVersion: 1, tools: [], categories: [] });
    expect(rejected.valid).toBe(false);
  });
});
