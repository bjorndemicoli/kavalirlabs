"""Step 2: turn the built website into one plain-text file the chatbot can read."""
from pathlib import Path

from bs4 import BeautifulSoup

HERE = Path(__file__).parent
SITE = HERE.parent / "dist"  # the built site, made by `npm run build`


def page_text(html):
    """Return the words a visitor can read on one page."""
    page = BeautifulSoup(html, "html.parser")
    title = page.title.get_text()

    # 1. Remove what a visitor never reads: code, icons, the menu, the form, hidden parts.
    for part in page.select("script, style, svg, header, form, .sr-only, .hidden, [aria-hidden=true]"):
        part.decompose()

    # 2. Plain text has no links, so write each outside address after the link's words.
    for link in page.select('a[href^="http"]'):
        link.append(f" ({link['href']})")

    # 3. Remove the tags that sit inside a sentence (highlighted words, and links in a
    #    paragraph), so each sentence stays on one line.
    for inline in page.select("span, strong, em, p a"):
        inline.unwrap()
    page.smooth()

    # 4. Keep the words that are left, one line per heading, paragraph or list item.
    lines = [" ".join(piece.split()) for piece in page.body.stripped_strings]
    return f"# {title}\n" + "\n".join(lines)


files = [file for file in sorted(SITE.rglob("*.html")) if file.name != "404.html"]
if not files:
    raise SystemExit("No pages found. Run `npm run build` in the site folder first.")

text = "\n\n".join(page_text(file.read_text(encoding="utf-8")) for file in files)
(HERE / "site.txt").write_text(text, encoding="utf-8")

print(f"Saved site.txt: {len(files)} pages, {len(text):,} characters (about {len(text) // 4:,} tokens)")
