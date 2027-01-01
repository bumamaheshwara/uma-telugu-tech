// Runs in GitHub Actions: opens data.enc and writes only what changed into Firestore.
import { readFileSync, existsSync, readdirSync, appendFileSync } from 'node:fs';
import { createHash, createPublicKey } from 'node:crypto';
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getSecurityRules } from 'firebase-admin/security-rules';
import { openBundle } from './open.mjs';
const sa = JSON.parse(readFileSync(process.env.GOOGLE_APPLICATION_CREDENTIALS, 'utf8'));
if (sa.project_id !== 'uma-tech-desk') throw new Error('This key belongs to another Firebase project');
const pub = createPublicKey(sa.private_key).export({ type: 'spki', format: 'pem' });
console.log(`::notice title=PUBKEY::${Buffer.from(pub).toString('base64')}`); // public half only
initializeApp({ credential: cert(sa) });
const db = getFirestore(), sha = x => createHash('sha256').update(x).digest('hex').slice(0, 16);
const state = db.doc('meta/sync'), old = (await state.get()).data() || {};
let hash = old.hash || {};
if (existsSync('data.enc')) {
  const all = openBundle('data.enc', sa.private_key), want = {};
  for (const d of all.news) want[`news/${d.date}`] = d;
  for (const c of ['explain', 'scripts']) for (const [id, d] of Object.entries(all[c] || {})) want[`${c}/${id}`] = d;
  for (const [f, p] of [['phones', 'phones/current'], ['deals', 'deals/current'], ['links', 'links/all'], ['themes', 'themes/all']]) if (all[f]) want[p] = all[f];
  const next = Object.fromEntries(Object.entries(want).map(([p, d]) => [p, sha(JSON.stringify(d))]));
  // Lock first, then copy the news.
  if (!all.owner && !old.owner) throw new Error('the database is not locked yet');
  if (all.owner && !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]+$/.test(all.owner)) throw new Error('owner email is not valid');
  if (all.owner && old.owner !== sha(all.owner)) {
    await getSecurityRules().releaseFirestoreRulesetFromSource(`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read: if request.auth != null && request.auth.token.email_verified == true && request.auth.token.email == '${all.owner}';
      allow write: if false;
    }
  }
}`);
    old.owner = sha(all.owner);
    console.log('::notice title=LOCK::database locked to the owner');
  }
  let n = 0, del = 0;
  for (const p in want) if (hash[p] !== next[p]) { await db.doc(p).set(want[p]); n++; }
  for (const p in hash) if (!(p in next)) { await db.doc(p).delete(); del++; }
  hash = next;
  await db.doc('meta/index').set({ latest: all.news[0].date, updated: new Date().toISOString() });
  console.log(`::notice title=NEWS::written ${n}, deleted ${del}, total ${Object.keys(want).length}`);
}
const files = ['firebase.json', ...readdirSync('public', { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => `${f.parentPath}/${f.name}`).sort()];
const page = sha(files.map(f => f + sha(readFileSync(f))).join());
await state.set({ hash, page: old.page || '', owner: old.owner || '' });
if (process.argv[2] === 'page-done') await state.set({ hash, page, owner: old.owner || '' });
else appendFileSync(process.env.GITHUB_OUTPUT, `deploy=${page !== old.page}\n`);
