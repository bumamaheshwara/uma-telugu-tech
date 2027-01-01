import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { createDecipheriv, privateDecrypt, constants } from 'node:crypto';
export const openBundle = (file, privateKey) => {
  const e = JSON.parse(readFileSync(file, 'utf8')), b = x => Buffer.from(x, 'base64');
  const key = privateDecrypt({ key: privateKey, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' }, b(e.k));
  const d = createDecipheriv('aes-256-gcm', key, b(e.iv)); d.setAuthTag(b(e.tag));
  return JSON.parse(gunzipSync(Buffer.concat([d.update(b(e.d)), d.final()])));
};
