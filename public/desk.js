/* Private website mode: Google login + Firestore (read only). Nothing here is secret;
   the lock is in firestore.rules, which lets only the owner's Google account read. */
(function () {
  let ready; const signedIn = new Promise(r => (ready = r));
  const ro = () => Promise.reject(Object.assign(new Error('This website only shows the news. Use the Claude app to save.'), { code: 'read_only' }));
  const wrapDoc = r => ({ onSnapshot: (a, b) => r.onSnapshot(s => a({ exists: s.exists, data: () => s.data() }), b), get: () => r.get(), set: ro, update: ro, delete: ro });
  const wrapQ = q => ({
    orderBy: (...a) => wrapQ(q.orderBy(...a)), limit: n => wrapQ(q.limit(n)), where: (...a) => wrapQ(q.where(...a)),
    onSnapshot: (a, b) => q.onSnapshot(a, b), get: () => q.get(), add: ro, doc: id => wrapDoc(q.doc(id)) });
  window.claude = { use: async n => (n === 'db' ? signedIn : null) };

  document.addEventListener('DOMContentLoaded', () => {
    const box = document.createElement('div');
    box.id = 'gate';
    box.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#0b1020;color:#fff;display:flex;align-items:center;justify-content:center;padding:24px;font:500 16px/1.6 Inter,system-ui,sans-serif;text-align:center';
    box.innerHTML = '<div style="max-width:360px"><h1 style="font-size:26px;margin:0 0 6px">Uma Telugu Tech Desk</h1><p style="margin:0 0 20px;color:#cbd5e1">Private website. Sign in to continue.</p><button id="gIn" style="font:600 16px Inter,system-ui,sans-serif;padding:12px 22px;border-radius:10px;border:0;background:#fff;color:#111;cursor:pointer" hidden>Sign in with Google</button><p id="gMsg" role="status" style="margin:16px 0 0;color:#fca5a5"></p></div>';
    document.body.appendChild(box);
    const btn = box.querySelector('#gIn'), msg = t => (box.querySelector('#gMsg').textContent = t || '');
    if (!window.firebase || !firebase.apps.length) { msg('The login could not load. Check your internet and refresh.'); return; }
    const auth = firebase.auth(), db = firebase.firestore();
    if (['localhost', '127.0.0.1'].includes(location.hostname) && window.UMA_EMU) window.UMA_EMU(auth, db);
    btn.onclick = async () => {
      msg('');
      const p = new firebase.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
      try { await auth.signInWithPopup(p); }
      catch (e) { if (!/popup-closed|cancelled-popup/.test(e.code || '')) msg(/popup-blocked/.test(e.code || '') ? 'Allow pop-ups for this site, then press the button again.' : 'Sign-in failed: ' + (e.code || e.message)); }
    };
    let opened = false;
    auth.onAuthStateChanged(async u => {
      if (!u) { if (opened) return location.reload(); btn.hidden = false; return; }
      btn.hidden = true;
      try { await db.doc('meta/index').get(); }
      catch (e) {
        btn.hidden = false;
        if (e.code === 'permission-denied') { msg('This Google account is not allowed: ' + (u.email || '')); await auth.signOut(); }
        else msg('Could not reach the news. Check your internet and refresh.');
        return;
      }
      opened = true; box.remove();
      const bar = document.createElement('div');
      bar.style.cssText = 'background:#0f172a;color:#fff;font:600 13px Inter,system-ui,sans-serif;padding:8px 14px;text-align:center';
      bar.append('🔒 Private · ' + (u.email || '') + ' · ');
      const out = document.createElement('button'); out.textContent = 'Sign out';
      out.style.cssText = 'background:none;border:0;color:#93c5fd;font:inherit;cursor:pointer;text-decoration:underline'; out.onclick = () => auth.signOut();
      bar.append(out); document.body.prepend(bar);
      ready({ collection: n => wrapQ(db.collection(n)), doc: p => wrapDoc(db.doc(p)) });
    });
  });
})();
