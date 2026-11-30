# Vale Casa · Site

Site e protótipo do portal imobiliário Vale Casa (imóveis em Guaratinguetá e região).

## Onde fica o projeto
- Esta pasta (`C:\Users\felip\ProjetosClaude\valecasa-site`) é a cópia oficial do site e do protótipo, ligada ao GitHub.
- O design system (página `design-system/`, ícones `icones-*`, `ilustracoes/`, estudos) fica no repositório irmão `C:\Users\felip\ProjetosClaude\valecasa-design-system`. Mudanças de ícone, token ou documentação do sistema são feitas lá, não aqui.
- O site guarda só uma cópia dos sprites que usa em `assets/sprites/`. Depois de mudar ícones no design system, rode `python prototipo/sincronizar-ds.py`.
- Os arquivos de design (Figma, PSD, AI, fotos, 3D, fontes, briefing e manual de marca) ficam no Drive, em `G:\Outros computadores\Meu laptop (1)\Área de Trabalho\valecasa campanha`. Use-os só como referência e não copie arquivos pesados para cá.
- Ao terminar uma alteração, lembre-me de fazer Commit e Push no GitHub Desktop.

## Pastas
- `prototipo/`: protótipo atual (v2). `index.html` é gerado por `python prototipo/montar.py` a partir de `index.base.html`; para publicar, `python prototipo/empacotar.py <pasta>` (veja o `LEIAME.md`)
- `index.html`, `assets/`, `img/`: protótipo anterior (v1), cujos scripts e imagens o v2 reaproveita
- `assets/sprites/`: cópia dos sprites de Tipos de imóvel e Busca do design system
- `3d/`: scripts do Blender que geram os modelos do espelho de vendas 3D (`alto-do-pedregulho.py`, prédio; `bosque-dos-pinheiros.py`, loteamento). Cada um exporta para `img/<nome>.gltf.json` (o arquivo que o site carrega) e salva o `.blend` no Drive. Unidades se chamam `U_<andar><final>` e lotes `L_<quadra><lote>`

## Idioma
- Interface e respostas em português do Brasil.
