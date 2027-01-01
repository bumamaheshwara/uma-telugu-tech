// node pack.mjs  -> encrypts data/*.json into data.enc. Only the Firebase key in GitHub Secrets can open it.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { randomBytes, createCipheriv, publicEncrypt, constants } from 'node:crypto';
const all = Object.fromEntries(['news', 'explain', 'scripts', 'phones', 'deals', 'links', 'themes'].map(f => [f, JSON.parse(readFileSync(`data/${f}.json`, 'utf8'))]));
all.owner = existsSync('data/owner.txt') ? readFileSync('data/owner.txt', 'utf8').trim().toLowerCase() : ''; // only needed to change who may sign in
if (all.owner && !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]+$/.test(all.owner)) throw new Error('owner email is not valid');
if (!Array.isArray(all.news) || !all.news.length) throw new Error('news.json is empty');
const key = randomBytes(32), iv = randomBytes(12), c = createCipheriv('aes-256-gcm', key, iv);
const body = Buffer.concat([c.update(gzipSync(JSON.stringify(all))), c.final()]);
const wrapped = publicEncrypt({ key: readFileSync('pubkey.pem'), padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' }, key);
writeFileSync('data.enc', JSON.stringify({ k: wrapped.toString('base64'), iv: iv.toString('base64'), tag: c.getAuthTag().toString('base64'), d: body.toString('base64') }));
console.log('data.enc ready');
