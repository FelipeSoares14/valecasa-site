# Traz do design system (repositório irmão valecasa-design-system) os sprites que o site usa
# e monta o protótipo de novo. Rode depois de mudar ícones no design system:
#   python prototipo/sincronizar-ds.py
import shutil, subprocess, sys, pathlib
aqui = pathlib.Path(__file__).parent
raiz = aqui.parent
ds = raiz.parent / 'valecasa-design-system'
if not ds.exists():
    sys.exit(f'Não achei o design system em {ds}')

for origem in ['icones-tipos/dist/tipos-sprite.svg', 'icones-busca/dist/busca-sprite.svg']:
    destino = raiz / 'assets' / 'sprites' / pathlib.Path(origem).name
    shutil.copyfile(ds / origem, destino)
    print('copiado:', origem)

subprocess.run([sys.executable, str(aqui / 'montar.py')], check=True)
