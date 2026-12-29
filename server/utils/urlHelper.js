const DEFAULT_FRONTEND_URL = 'https://altscertificate.spheronixtechnology.in';

/**
 * Resolve the frontend base URL used in QR verification links.
 * Prefers the incoming request Origin/Referer origin (when valid http/https),
 * then QR_BASE_URL, then the first entry of FRONTEND_URL, then the .in default.
 */
function getVerificationBaseUrl(requestOriginOrReferer) {
  if (requestOriginOrReferer) {
    try {
      const parsed = new URL(requestOriginOrReferer.trim());
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.origin;
      }
    } catch (_) {
      // Ignore malformed origin/referer and fall back to env/default
    }
  }

  const envUrl = process.env.QR_BASE_URL || process.env.FRONTEND_URL || '';
  const firstEnvUrl = envUrl
    .split(',')
    .map((u) => u.trim())
    .find(Boolean);

  return (firstEnvUrl || DEFAULT_FRONTEND_URL).replace(/\/+$/, '');
}

module.exports = { getVerificationBaseUrl, DEFAULT_FRONTEND_URL };
