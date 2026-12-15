#!/usr/bin/env python3
"""Régénère la liste de fichiers à mettre en cache et la version du service worker.
À lancer avant chaque mise en ligne :  python3 tools/build.py"""
import hashlib, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
files = sorted(str(p.relative_to(root)) for p in root.rglob('*')
               if p.is_file() and not any(x in p.parts for x in ('tools', 'android', '.git', '.github'))
               and p.suffix in {'.html', '.css', '.js', '.png', '.ico', '.webmanifest'} and p.name != 'sw.js')
h = hashlib.sha1(b''.join(( root / f).read_bytes() for f in files)).hexdigest()[:8]
sw = (root / 'sw.js').read_text()
sw = re.sub(r"const V='[^']*',SHELL=\[.*?\];", "const V='tx-%s',SHELL=['./',%s];" % (h, ','.join(f"'{f}'" for f in files)), sw, flags=re.S)
(root / 'sw.js').write_text(sw)
print(f"sw.js : version tx-{h}, {len(files)} fichiers en cache")
