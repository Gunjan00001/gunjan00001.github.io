# Schlüsselbild · Gunjan Pal

Canonical: https://gunjan-portfolio-zeta.vercel.app/projects/schluesselbild.html
Repo: https://github.com/Gunjan00001/Schl-sselbild

In plain words: a secret printed on paper normally means anyone walking by can read it. Here the page is encrypted noise, and only someone wearing a Quest 3 headset sees the real message float on top of it.

Schlüsselbild is German for key picture. A secret is encrypted with AES 256 GCM, printed as segmented QR codes, scanned by the Meta Quest 3 passthrough camera, decrypted on the headset and shown as a spatial AR overlay.

## How it works

* Author side: type the secret in the in world keypad, encrypt on the headset, split the ciphertext into segmented QR pages and view or export them as PNG.
* Viewer side: the passthrough camera watches the page, ZXing decodes every visible fragment, the app waits for the full set, decrypts on the headset and draws the plaintext as a spatial panel over the paper.
* All crypto and display stay on the headset; the page carries only ciphertext fragments and there is no backend or account.

## Stack and status

* Stack: Unity, C#, Meta Quest 3 passthrough, ZXing, AES 256 GCM, EditMode test suite (111 tests), Python reference oracle Kitsune.
* Status: feature complete MVP v0.7.0 building a Quest 3 APK; 111/111 EditMode tests pass and are byte compatible with the Python oracle in both directions. Real passthrough scanning and controller clicks still need hardware confirmation. A proof of concept, not a hardened security product.

## References

NIST SP 800 38D (GCM), ISO/IEC 18004 (QR code), ZXing library.
