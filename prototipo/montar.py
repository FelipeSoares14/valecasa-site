# Monta prototipo/index.html a partir de index.base.html, embutindo os sprites de ícones
# (logo + Heroicons do site anterior, Tipos de imóvel e Busca). Rode de novo depois de mudar um sprite:
#   python prototipo/montar.py
import re, pathlib
aqui = pathlib.Path(__file__).parent
raiz = aqui.parent
base = (aqui / 'index.base.html').read_text(encoding='utf-8')

# sprite do site anterior (logo, Heroicons e ícones próprios), copiado do index.html da raiz
site = (raiz / 'index.html').read_text(encoding='utf-8')
m = re.search(r'<svg width="0" height="0".*?</svg>', site, re.S)
sprites = [m.group(0)]

# cópias dos sprites do design system (repositório valecasa-design-system); atualize com sincronizar-ds.py
for arq in ['assets/sprites/tipos-sprite.svg', 'assets/sprites/busca-sprite.svg']:
    s = (raiz / arq).read_text(encoding='utf-8')
    s = re.sub(r'<\?xml.*?\?>', '', s)
    s = re.sub(r'<metadata.*?</metadata>', '', s, flags=re.S)
    s = s.replace('<svg xmlns="http://www.w3.org/2000/svg">', '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true">', 1)
    sprites.append(s.strip())

html = base.replace('<!-- SPRITES -->', '\n'.join(sprites))
# versão nos arquivos do protótipo, para o navegador não usar cópia antiga
for arq in ['pt.css', 'pt-conta.css', 'pt-data.js', 'pt-core.js', 'pt-pages.js', 'pt-conta.js']:
    v = int((aqui / arq).stat().st_mtime)
    html = html.replace(f'"{arq}"', f'"{arq}?v={v}"')
(aqui / 'index.html').write_text(html, encoding='utf-8')
print('index.html montado:', len(html)//1024, 'KB')
