/* Website (GitHub Pages) mode: read-only data from ./data/*.json, no Claude features. */
(function(){
  if (window.claude) return;
  window.UMA_STATIC = true;
  const get = p => fetch('data/' + p + '.json?v=' + Math.floor(Date.now() / 300000)).then(r => r.ok ? r.json() : null).catch(() => null);
  const snap = docs => ({ docs: docs.map(([id, d]) => ({ id, data: () => d })), metadata: { fromCache: false } });
  const ro = () => Promise.reject(Object.assign(new Error('This website is read-only. Use the Claude app to save.'), { code: 'read_only' }));
  const COLL = { news: async () => ((await get('news')) || []).map(d => [d.date, d]), explain: async () => Object.entries((await get('explain')) || {}) };
  const DOCS = { 'deals/current': 'deals', 'phones/current': 'phones', 'links/all': 'links', 'themes/all': 'themes' };
  const coll = name => {
    const q = { orderBy: () => q, limit: () => q, where: () => q,
      onSnapshot(cb) { const f = COLL[name]; (f ? f() : Promise.resolve([])).then(x => cb(snap(x))); const t = f && setInterval(() => f().then(x => cb(snap(x))), 600000); return () => clearInterval(t); },
      get: async () => snap(COLL[name] ? await COLL[name]() : []), add: ro, doc: id => doc(name + '/' + id) };
    return q;
  };
  const doc = path => ({
    onSnapshot(cb) { const f = DOCS[path]; const run = () => (f ? get(f) : Promise.resolve(null)).then(d => cb({ exists: !!d, data: () => d })); run(); const t = f && setInterval(run, 600000); return () => clearInterval(t); },
    get: async () => { const f = DOCS[path]; const d = f ? await get(f) : null; return { exists: !!d, data: () => d }; },
    set: ro, update: ro, delete: ro, collection: n => coll(path + '/' + n) });
  const db = { collection: coll, doc };
  window.claude = { use: async n => n === 'db' ? db : null };
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('div');
    b.style.cssText = 'background:#0f172a;color:#fff;font:600 13px system-ui;padding:8px 14px;text-align:center';
    b.innerHTML = 'Uma Telugu Tech · public website — news and prices update every hour. AI images, scripts and saving work in the Claude app.';
    document.body.prepend(b);
  });
})();
