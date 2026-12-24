const REDIRECT_URI = 'https://bluepolaroid.com/callback';

/**
 * Exchange Spotify auth code → tokens (used by /callback page).
 * POST { code: string }
 */
export default async function handler(req, res) {
  // One-time setup helper: it trades a code for tokens with the app's client secret and
  // returns the refresh token. Keep it switched off unless SPOTIFY_AUTH_SETUP_ENABLED=1 is
  // set while re-running setup (or use `npm run spotify:auth` locally instead).
  if (process.env.SPOTIFY_AUTH_SETUP_ENABLED !== '1') {
    return res.status(404).json({ error: 'Not found' });
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  let code;
  try {
    code = typeof req.body === 'string' ? JSON.parse(req.body).code : req.body?.code;
  } catch {
    return res.status(400).json({ error: 'Invalid JSON' });
  }

  if (!clientId || !clientSecret) {
    return res.status(500).json({ error: 'Spotify client env not configured on server' });
  }
  if (!code) return res.status(400).json({ error: 'Missing code' });

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: REDIRECT_URI,
    }),
  });

  const json = await tokenRes.json();
  if (!tokenRes.ok) {
    return res.status(400).json({ error: 'Token exchange failed', details: json });
  }

  return res.status(200).json({
    refresh_token: json.refresh_token,
    access_token: json.access_token,
    expires_in: json.expires_in,
    scope: json.scope,
  });
}
