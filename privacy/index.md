# Privacy · Gunjan Pal

Canonical: https://gunjan00001.github.io/privacy/
HTML: https://gunjan00001.github.io/privacy/

In plain words: this portfolio is a static site. It has no accounts, no forms, no cookies and no analytics, and it loads no third party scripts, fonts or images at runtime.

## 01 What the site collects

Nothing by design. Every page is a static file served from this domain. The site does not set cookies, does not use local storage or session storage, does not fingerprint visitors and does not run analytics or advertising code. Fonts, scripts, styles and images all come from this same domain, so opening a page sends no requests to third parties. The only storage the site uses is a local service worker cache of its own files.

## 02 Hosting

The canonical site is served by GitHub Pages. Like any web host, GitHub may process standard request information such as IP address, user agent, requested path and time when a browser fetches a page, under the GitHub privacy statement (https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). This site does not receive or keep those server logs. If the same static files are served through another host, the site code is the same and that provider's own request log policy applies.

## 03 Service worker

On HTTPS, the shared script registers sw.js, a same origin service worker that keeps local copies of this site's pages, styles, script, fonts, images and resume PDF so the site still opens offline. Cached files stay in the browser for up to 48 hours before they refresh. The worker makes no cross origin requests and sends no information to the site owner. It can be removed at any time by clearing site data for this domain in the browser.

## 04 Email and outbound links

On the home page, the email button copies gunjanp520@gmail.com to the clipboard on the visitor's device, and the mail link opens the visitor's own mail app. Nothing is sent until the visitor sends it. If a visitor emails, the address and message are used only to reply and keep the thread for follow up. Links to GitHub, LinkedIn, X, arXiv, Hugging Face, NIST, ISO and other sites leave this portfolio and follow those sites' own privacy policies. The public resume PDF (https://gunjan00001.github.io/resume.pdf) is shared on purpose and contains the phone number and email supplied for recruiting.

## 05 Changes

This page lives in the public site source. If the site ever adds analytics, cookies or third party embeds, this page will be updated before that change ships.

Last updated: December 21, 2026. Questions: gunjanp520@gmail.com
