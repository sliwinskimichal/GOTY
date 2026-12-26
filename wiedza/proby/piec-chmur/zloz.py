# python3 -I zloz.py atlas.webp strona.html wynik.html
import sys, base64
a, s, o = sys.argv[1:4]; t = open(s, encoding='utf8').read()
t = t.replace("/*INFO*/null", open(a + '.json').read()).replace("/*ATLAS*/''", "'" + base64.b64encode(open(a, 'rb').read()).decode() + "'")
open(o, 'w', encoding='utf8').write(t); print(o, len(t))
