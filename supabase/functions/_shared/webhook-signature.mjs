/**
 * @param {string} rawBody
 * @param {string} secret
 * @param {string} signature
 * @returns {Promise<boolean>}
 */
export async function verifyGitHubSignature(rawBody, secret, signature) {
  const match = /^sha256=([0-9a-f]{64})$/i.exec(signature);
  if (!secret || !match) return false;

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['verify']
  );
  const signatureBytes = new Uint8Array(32);
  for (let index = 0; index < signatureBytes.length; index += 1) {
    signatureBytes[index] = Number.parseInt(match[1].slice(index * 2, index * 2 + 2), 16);
  }
  return crypto.subtle.verify('HMAC', key, signatureBytes, new TextEncoder().encode(rawBody));
}
