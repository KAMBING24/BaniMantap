"""Konverter HTML -> JSX sekali-pakai untuk memindahkan markup web N8N ke komponen React.

Pemakaian: python scripts/html2jsx.py <file.html> <baris_awal> <baris_akhir>
Hasil JSX ke stdout. Atribut event (onclick, dll.) DIBUANG: perilakunya ditulis ulang di React.
"""
import re
import sys
from html.parser import HTMLParser

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
ATTR_MAP = {
    "class": "className", "for": "htmlFor", "tabindex": "tabIndex", "maxlength": "maxLength",
    "minlength": "minLength", "autocomplete": "autoComplete", "readonly": "readOnly",
    "colspan": "colSpan", "rowspan": "rowSpan", "playsinline": "playsInline", "allowfullscreen": "allowFullScreen",
    "fetchpriority": "fetchPriority", "referrerpolicy": "referrerPolicy", "crossorigin": "crossOrigin",
    "srcset": "srcSet", "viewbox": "viewBox", "xlink:href": "xlinkHref", "novalidate": "noValidate",
    "enterkeyhint": "enterKeyHint", "inputmode": "inputMode", "datetime": "dateTime",
}
BOOL = {"required", "disabled", "checked", "selected", "readonly", "playsinline", "allowfullscreen",
        "loop", "muted", "autoplay", "controls", "hidden", "novalidate", "multiple"}


def camel(name: str) -> str:
    if name.startswith("aria-") or name.startswith("data-"):
        return name
    if name in ATTR_MAP:
        return ATTR_MAP[name]
    return re.sub(r"[-:]([a-z])", lambda m: m.group(1).upper(), name)


def style_obj(css: str) -> str:
    parts = []
    for decl in css.split(";"):
        if ":" not in decl:
            continue
        k, v = decl.split(":", 1)
        k, v = k.strip(), v.strip().replace("\\", "\\\\").replace("'", "\\'")
        if not k:
            continue
        key = f"'{k}'" if k.startswith("--") else re.sub(r"-([a-z])", lambda m: m.group(1).upper(), k)
        if key.startswith("Ms"):
            key = "ms" + key[2:]
        parts.append(f"{key}: '{v}'")
    return "{{ " + ", ".join(parts) + " }}"


def esc_text(t: str) -> str:
    return t.replace("{", "{'{'}").replace("}", "{'}'}")


class Conv(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.out = []
        self.stack = []  # nama tag keluaran, untuk menutup <Link> hasil konversi tombol

    def attrs(self, attrs):
        res = []
        for k, v in attrs:
            if k.startswith("on"):
                continue  # event handler HTML -> ditulis ulang di React
            name = camel(k)
            if k == "style" and v is not None:
                res.append(f"style={style_obj(v)}")
            elif v is None or (k in BOOL and v in ("", k)):
                res.append(name)
            else:
                res.append(f'{name}="{v.replace(chr(34), "&quot;")}"')
        return (" " + " ".join(res)) if res else ""

    def handle_starttag(self, tag, attrs):
        # <button onclick="window.switchTab('x')"> -> <Link href="/x"> (navigasi antar halaman)
        onclick = dict(attrs).get("onclick") or ""
        m = re.search(r"switchTab\('([\w-]+)'\)", onclick)
        if tag == "button" and m:
            href = "/" if m.group(1) == "beranda" else "/" + m.group(1)
            self.out.append(f'<Link href="{href}"{self.attrs(attrs)}>')
            self.stack.append("Link")
            return
        close = " />" if tag in VOID else ">"
        self.out.append(f"<{tag}{self.attrs(attrs)}{close}")
        if tag not in VOID:
            self.stack.append(tag)

    def handle_startendtag(self, tag, attrs):
        self.out.append(f"<{tag}{self.attrs(attrs)} />")

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        name = self.stack.pop() if self.stack else tag
        self.out.append(f"</{name}>")

    def handle_data(self, data):
        self.out.append(esc_text(data))

    def handle_entityref(self, name):
        self.out.append(f"&{name};")

    def handle_charref(self, name):
        self.out.append(f"&#{name};")

    def handle_comment(self, data):
        self.out.append("{/* " + data.strip().replace("*/", "* /") + " */}")


if __name__ == "__main__":
    path, a, b = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
    lines = open(path, encoding="utf-8").read().split("\n")[a - 1 : b]
    c = Conv()
    c.feed("\n".join(lines))
    c.close()
    sys.stdout.reconfigure(encoding="utf-8")
    print("".join(c.out))
