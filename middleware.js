// Site-wide password gate (runs on Vercel's servers before the CRM page is sent).
// Set CRM_USER and CRM_PASSWORD in Vercel > Project > Settings > Environment Variables.
// If they are not set, the site stays locked for everyone.
export const config = { matcher: '/:path*' };

export default function middleware(request) {
  const user = process.env.CRM_USER;
  const pass = process.env.CRM_PASSWORD;
  if (!user || !pass) {
    return new Response('CRM is locked: set CRM_USER and CRM_PASSWORD in Vercel settings, then redeploy.', {
      status: 503,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }
  const header = request.headers.get('authorization') || '';
  if (header.startsWith('Basic ')) {
    try {
      const decoded = atob(header.slice(6));
      const i = decoded.indexOf(':');
      if (i > -1 && same(decoded.slice(0, i), user) && same(decoded.slice(i + 1), pass)) {
        return; // correct password: let the request through
      }
    } catch (e) {}
  }
  return new Response('Password required.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Invest First CRM", charset="UTF-8"' },
  });
}

// Constant-time string comparison
function same(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
