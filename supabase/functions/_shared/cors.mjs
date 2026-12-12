/**
 * @param {string | null} origin
 * @param {string} allowedOriginsValue
 * @param {string} allowedHeaders
 * @returns {{ allowed: boolean, headers: Record<string, string> }}
 */
export function corsForOrigin(origin, allowedOriginsValue, allowedHeaders) {
  const headers = { Vary: 'Origin' };
  if (!origin) return { allowed: true, headers };

  const allowedOrigins = allowedOriginsValue.split(',').map((value) => value.trim()).filter(Boolean);
  if (!allowedOrigins.includes(origin)) return { allowed: false, headers };

  return {
    allowed: true,
    headers: {
      ...headers,
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Headers': allowedHeaders,
      'Access-Control-Allow-Methods': 'POST, OPTIONS'
    }
  };
}
