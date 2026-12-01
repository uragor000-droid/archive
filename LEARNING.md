# What you'd learn from each page

The whole site is plain files: three `.html` pages share one `style.css` and one `site.js`. No build step, no framework. Open `index.html` in a browser to see it.

## Shared across every page (`style.css`, `site.js`)
- **CSS variables for theming.** Colours live in `:root { --bg: ...; --text: ...; }`. The light theme is a second block, `:root[data-theme="light"]`, that only re-defines those variables. JS flips one attribute (`data-theme`) and the whole site re-colours. Every rule just says `var(--text)`.
- **`@font-face`** loads Source Sans 3 from the `fonts/` folder, so no request goes to Google. `font-display: swap` shows text straight away.
- **`clamp()`** (`h1`) makes the heading size scale between a minimum and a maximum with the screen width.
- **Flexbox** for the header and footer: `display: flex; flex-wrap: wrap; gap` puts items in a row and lets them drop to the next line on a phone. `margin-right: auto` on the nav pushes the theme button to the far right.
- **Mobile first.** The base CSS is the phone layout (one column, 16px side padding). `@media (min-width: ...)` blocks add columns on wider screens.
- **`:focus-visible`** gives keyboard users a clear outline: basic accessibility.
- **Theme toggle JS.** Reads a saved choice from `localStorage` (inside `try/catch`, because it can be blocked), sets `data-theme`, and runs in `<head>` before the page paints so it does not flash the wrong theme.

## `index.html` (home)
- **Semantic HTML:** `header`, `nav`, `main`, `article`, `footer` instead of a pile of `div`s. Screen readers use these.
- **CSS Grid** for the feature cards: `grid-template-columns: repeat(3, 1fr)` on wide screens, 2 on medium, 1 on phones, via two media queries.
- **OS-detection JS:** `navigator.userAgent` is matched with a regular expression (`/Windows/i`). If it finds Windows or Linux, the big button's `href` and text are changed. If JS is off or the system is unknown, the button still links to `download.html`. That is *progressive enhancement*: the page works without JS, and JS improves it.
- **Dashed placeholder box** marks where the screenshot goes (`.shot`, a grid that centres its text).

## `download.html`
- **Two cards side by side** with `.grid.dl`: one column on phones, two from 40rem.
- **`<dl>` / `<dt>` / `<dd>`** (description list) is the right tag for label and value pairs such as File, Size, SHA-256.
- **`min-width: 0` on grid items.** A grid item will not shrink below its content, so a long hash or code block made the page scroll sideways on phones. This one line fixes it. `overflow-wrap: anywhere` lets the hash wrap; `overflow-x: auto` on `<pre>` scrolls long commands.
- **Plain links as downloads:** `<a href=".../releases/latest/download/FILE">`. GitHub redirects `latest` to the newest published release, so the links never need editing.

## `about.html`
- Mostly **headings and paragraphs**: heading order (`h1` then `h2`) gives the page an outline for readers and search engines.
- **Relative links** (`THIRD-PARTY-LICENSES.html`, `fonts/OFL.txt`) between files in the same folder, and an absolute link for slint.dev.
- Shows why the footer is repeated on each page: with no build step, shared parts are copied (a small generator script did that for these pages). A static-site tool would remove the copying; for three pages that is not worth it.
