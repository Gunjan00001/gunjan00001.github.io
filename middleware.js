/* Vercel Routing Middleware: serve Markdown copies to agents that ask for
   text/markdown. GitHub Pages ignores this file and serves the static files
   directly. Keep the page map in sync with the .md mirrors next to each page. */

const PAGES = {
  '/': '/index.md',
  '/index.html': '/index.md',
  '/privacy': '/privacy/index.md',
  '/privacy/': '/privacy/index.md',
  '/projects/asr': '/projects/asr.md',
  '/projects/asr.html': '/projects/asr.md',
  '/projects/schluesselbild': '/projects/schluesselbild.md',
  '/projects/schluesselbild.html': '/projects/schluesselbild.md',
  '/projects/scene-change-3d': '/projects/scene-change-3d.md',
  '/projects/scene-change-3d.html': '/projects/scene-change-3d.md',
  '/projects/rootssecure': '/projects/rootssecure.md',
  '/projects/rootssecure.html': '/projects/rootssecure.md'
};

function wantsMarkdown(accept) {
  for (const part of String(accept || '').toLowerCase().split(',')) {
    const [type, ...params] = part.split(';').map(s => s.trim());
    if (type !== 'text/markdown') continue;
    const q = params.find(p => p.startsWith('q='));
    return !q || parseFloat(q.slice(2)) > 0;
  }
  return false;
}

export default function middleware(request) {
  const url = new URL(request.url);
  const dest = PAGES[url.pathname];
  if (!dest || !wantsMarkdown(request.headers.get('accept'))) {
    return new Response(null, {
      headers: { 'x-middleware-next': '1', 'Vary': 'Accept' }
    });
  }
  return new Response(null, {
    headers: {
      'x-middleware-rewrite': new URL(dest, url).toString(),
      'Content-Type': 'text/markdown; charset=utf-8',
      'Vary': 'Accept'
    }
  });
}

export const config = {
  matcher: ['/', '/index.html', '/privacy', '/privacy/', '/projects/:path*']
};
