import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// middleware.js is ESM for Vercel; the repo has no package.json type field, so
// load the real source through a data URL to test it as ESM without npm.
const source = await readFile(new URL('../middleware.js', import.meta.url), 'utf8');
const { default: middleware } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));

const call = (path, accept) => middleware(new Request('https://example.test' + path, {
  headers: accept === undefined ? {} : { accept }
}));

test('Accept: text/markdown rewrites each page to its Markdown copy', () => {
  const cases = [
    ['/', '/index.md'],
    ['/index.html', '/index.md'],
    ['/privacy', '/privacy/index.md'],
    ['/privacy/', '/privacy/index.md'],
    ['/projects/asr.html', '/projects/asr.md'],
    ['/projects/asr', '/projects/asr.md'],
    ['/projects/rootssecure.html', '/projects/rootssecure.md'],
    ['/projects/schluesselbild', '/projects/schluesselbild.md'],
    ['/projects/scene-change-3d.html', '/projects/scene-change-3d.md']
  ];
  for (const [path, dest] of cases) {
    const res = call(path, 'text/markdown, text/html, */*;q=0.8');
    assert.equal(res.headers.get('x-middleware-rewrite'), 'https://example.test' + dest, path);
    assert.match(res.headers.get('content-type'), /^text\/markdown/);
    assert.equal(res.headers.get('vary'), 'Accept');
  }
});

test('browsers and wildcard requests continue to the HTML file', () => {
  for (const accept of ['text/html,application/xhtml+xml', '*/*', undefined]) {
    const res = call('/', accept);
    assert.equal(res.headers.get('x-middleware-next'), '1');
    assert.equal(res.headers.get('x-middleware-rewrite'), null);
  }
});

test('q=0 for Markdown and unknown paths do not rewrite', () => {
  assert.equal(call('/', 'text/markdown;q=0, text/html').headers.get('x-middleware-next'), '1');
  assert.equal(call('/robots.txt', 'text/markdown').headers.get('x-middleware-next'), '1');
});

test('Markdown preference with q > 0 rewrites', () => {
  const res = call('/projects/asr.html', 'text/markdown;q=0.9, text/html;q=0.8');
  assert.equal(res.headers.get('x-middleware-rewrite'), 'https://example.test/projects/asr.md');
});
