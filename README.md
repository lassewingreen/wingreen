# wingreen.dk

Lasse Wingreen's personal website, hosted on GitHub Pages.

## Running and publishing

The site uses plain HTML, CSS and JavaScript. No install, server runtime or build
step is required on GitHub Pages. Keep `CNAME` and `.nojekyll` when publishing.
Archivo and Hanken Grotesk are self-hosted as WOFF2 in `assets/ploy/`; career pages use Manrope from `assets/fonts/`. Font licences are kept beside the assets.
The music video loads from Wistia only after the visitor presses Play.

Preview locally with `python3 -m http.server`, then commit and push the reviewed
change using Git or GitHub Desktop. Update Danish and English pages together.
Use content hashes in asset and CV query strings after changing those files.
GitHub Pages will publish using the repository's configured deployment settings.

## Public and private documents

- `/career/` is a public professional overview, with no application list.
- `/career/cv.html` and the CV PDF are public.
- `/career/application.html` is a privately shared, password-encrypted application.
- The old application HTML URL redirects to the password page.

The encrypted letter and PDF use AES-256-GCM with PBKDF2-SHA256 (600,000
iterations), random salt and IV. Decryption happens in the visitor's browser.
No password, decryption key or plaintext private source belongs in this repository.
The private rebuild tool, original letter and generated password are kept outside
the repository. Use that private tool to rebuild the encrypted page after edits.

The encrypted page works over HTTPS and localhost; direct file access depends on
the browser's Web Crypto support. A noindex directive is not access control.

The previous application was already published in this public repository. These
changes protect the current encrypted files after deployment. They do not remove
the earlier plaintext from Git history or from previously downloaded copies.

## Review: 2 December 2026

- Footer invitation links to LinkedIn and wraps within the mobile sticker.
- Main webfonts use WOFF2 delivery with matching glyphs and metrics.
- Scroll effects batch layout reads and skip unchanged style values.
- Career text uses a readable screen size while retaining print rules.
- Both public LaTeX CVs include current personal AI projects, explicitly in development.

The site remains buildless and compatible with GitHub Pages. Preserve the tuned
hero collage geometry when maintaining animations.
