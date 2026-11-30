# Monta uma pasta pronta para publicar o protótipo como artefato (caminhos sem "../", sem o link para o protótipo antigo).
#   python prototipo/empacotar.py <pasta-de-saida>            (versão normal: abre na Home, sem login)
#   python prototipo/empacotar.py <pasta-de-saida> --marina   (versão que já abre logada na conta da Marina, no Início da área)
import re, sys, shutil, pathlib
aqui = pathlib.Path(__file__).parent; raiz = aqui.parent
marina = '--marina' in sys.argv
out = pathlib.Path([a for a in sys.argv[1:] if not a.startswith('--')][0]); shutil.rmtree(out, ignore_errors=True); (out/'assets').mkdir(parents=True); (out/'img').mkdir()
for f in ['pt-data.js','pt-core.js','pt-pages.js','pt-conta.js','pt.css','pt-conta.css']: shutil.copy(aqui/f, out/f)
for f in (aqui/'img').glob('*.jpg'): shutil.copy(f, out/'img'/f.name)
for f in ['vc.css','bairros.css','comodidades.js','data.js','art.js','avaliacoes.js','core.js','portal.js','bairros.js']: shutil.copy(raiz/'assets'/f, out/'assets'/f)
s = (aqui/'index.html').read_text(encoding='utf-8')
s = re.sub(r'<!doctype html>\s*<html[^>]*>\s*<head>\s*', '', s, flags=re.I)
s = s.replace('<meta charset="utf-8">\n','').replace('<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n','')
s = s.replace('<title>ValeCasa · Protótipo v2</title>','<title>ValeCasa Protótipo v2</title>')
s = re.sub(r'</head>\s*<body>\s*','\n',s); s = re.sub(r'\s*</body>\s*</html>\s*$','\n',s)
s = s.replace('../assets/','assets/'); s = re.sub(r'\?v=\d+','',s)
if marina:
    s = s.replace('<title>ValeCasa Protótipo v2</title>','<title>ValeCasa Conta da Marina</title>')
    s = s.replace('<script src="pt-data.js"></script>','<script>window.PT_MODO="marina";</script>\n<script src="pt-data.js"></script>')
(out/'index.html').write_text(s, encoding='utf-8')
t = (out/'pt-pages.js').read_text(encoding='utf-8')
a = t.find('<a class="pt-btn pt-btn-white pt-btn-sm" href="../index.html#lancamento-8"')
if a > 0: t = t[:a] + t[t.find('</a>',a)+4:]
(out/'pt-pages.js').write_text(t, encoding='utf-8')
print('pronto:', out)
