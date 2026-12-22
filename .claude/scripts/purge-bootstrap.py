#!/usr/bin/env python3
"""Toglie da bootstrap.min.css le regole con classi che il sito non usa.

Uso (lo chiama build-plugins-css.sh):  python3 -I purge-bootstrap.py <radice-sito> <bootstrap.min.css>
Stampa il CSS ridotto su stdout.

Una regola resta se TUTTE le classi del suo selettore compaiono come parola
in almeno uno di questi file: pagine *.html nella radice (frammenti compresi),
js/*.js e i plugin che aggiungono classi da JS (bootstrap, owl, wow).
Restano sempre: :root/variabili, tag e attributi senza classi, @keyframes, @font-face.
Se in una pagina usi una classe Bootstrap nuova (es. "d-flex"), rilancia
bash .claude/scripts/build-plugins-css.sh.
"""
import glob, os, re, sys

root, css_in = sys.argv[1], sys.argv[2]
os.chdir(root)
srcs = sorted(glob.glob("*.html")) + sorted(glob.glob("js/*.js")) + [
    "js/plugins/bootstrap.min.js", "js/plugins/owl.carousel.min.js", "js/plugins/wow.js"]
used = set()
for f in srcs:
    with open(f, encoding="utf-8", errors="ignore") as fh:
        used |= set(re.findall(r"[A-Za-z_][\w-]*", fh.read()))

css = open(css_in, encoding="utf-8").read()
css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)


def split_selectors(s):
    out, depth, cur = [], 0, ""
    for ch in s:
        if ch in "([":
            depth += 1
        elif ch in ")]":
            depth -= 1
        if ch == "," and depth == 0:
            out.append(cur)
            cur = ""
        else:
            cur += ch
    out.append(cur)
    return out


def keep(sel):
    sel = re.sub(r":not\([^)]*\)", "", sel)  # le classi dentro :not() non contano
    for c in re.findall(r"\.((?:\\.|[\w-])+)", sel):
        if c.replace("\\", "") not in used:
            return False
    return True


GROUPS = ("@media", "@supports", "@layer", "@container")


def parse(s, i=0):
    out = []
    while i < len(s):
        j, k = s.find("{", i), s.find("}", i)
        if k != -1 and (j == -1 or k < j):
            return "".join(out), k + 1
        if j == -1:
            break
        prelude = s[i:j].strip()
        if prelude.startswith(GROUPS):
            inner, i = parse(s, j + 1)
            if inner.strip():
                out.append(prelude + "{" + inner + "}")
            continue
        depth, m = 1, j + 1
        while depth:
            depth += {"{": 1, "}": -1}.get(s[m], 0)
            m += 1
        body, i = s[j:m], m
        if prelude.startswith("@"):
            out.append(prelude + body)
            continue
        sels = [x.strip() for x in split_selectors(prelude) if keep(x)]
        if sels:
            out.append(",".join(sels) + body)
    return "".join(out), i


sys.stdout.write(parse(css)[0])
