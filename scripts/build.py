"""Render the editable website wording. Uses Python's standard library only."""
from pathlib import Path
import html
import hashlib
import re

ROOT = Path(__file__).resolve().parents[1]

def read_copy(text):
    chunks = re.split(r'^## (.+)\s*$', text, flags=re.M)
    values = {}
    for index in range(1, len(chunks), 2):
        key = chunks[index].strip()
        if key in values:
            raise ValueError(f'Duplicate copy label: {key}')
        values[key] = chunks[index + 1].strip()
    return values

def render_text(value):
    escaped = html.escape(value, quote=False)
    escaped = re.sub(r'\*\*([^*\n]+)\*\*', r'<strong>\1</strong>', escaped)
    escaped = re.sub(r'\*([^*\n]+)\*', r'<em>\1</em>', escaped)
    escaped = re.sub(
        r'\[([^\]\n]+)\]\((https://[^\s)]+)\)',
        lambda m: '<a href="' + html.escape(html.unescape(m.group(2)), quote=True) + '">' + m.group(1) + '</a>',
        escaped,
    )
    return escaped.replace('\n', '<br>')

def build():
    values = read_copy((ROOT / 'website-copy.md').read_text())
    for template in (ROOT / 'templates').glob('*.html'):
        def substitute(match):
            key = match.group(1)
            if key not in values:
                raise ValueError(f'Missing copy label: {key}')
            return render_text(values[key])
        output = re.sub(r'\{\{([^{}]+)\}\}', substitute, template.read_text())
        css_version = hashlib.sha256((ROOT / 'styles.css').read_bytes()).hexdigest()[:12]
        output = output.replace('href="styles.css"', f'href="styles.css?v={css_version}"')
        (ROOT / template.name).write_text(output)
    print('Website built from website-copy.md.')

if __name__ == '__main__':
    build()
