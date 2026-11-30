# Vale Casa · Site

Site e protótipo do portal imobiliário Vale Casa. O design system (ícones, ilustrações, tokens e a página de documentação) fica no repositório irmão `valecasa-design-system`.

| Pasta / arquivo | O que é |
|---|---|
| `prototipo/` | Protótipo atual (v2), feito das telas "Refeito" do Figma. Publicado em https://claude.ai/artifact/XK2uz7xXrb6PLEnfwSeRMZ |
| `index.html`, `assets/`, `img/` | Protótipo anterior (v1). O v2 reaproveita os scripts e as imagens dele |
| `assets/sprites/` | Cópia dos sprites do design system que o protótipo usa (Tipos de imóvel e Busca) |
| `3d/` | Scripts do Blender que geram os modelos 3D do espelho de vendas e exportam para `img/` |
| `DESIGN.md`, `PRODUCT.md` | Resumo do sistema visual e do produto |

Os arquivos de design (Figma, PSD, AI, fotos, 3D, fontes e documentos da marca) ficam no Drive, na pasta `valecasa campanha`.

## Como abrir

Abra `prototipo/index.html` (v2) ou `index.html` (v1) no navegador.

## Quando o design system mudar

Com o `valecasa-design-system` na pasta ao lado, rode:

```
python prototipo/sincronizar-ds.py
```

Ele copia os sprites novos para `assets/sprites/` e monta o `prototipo/index.html` de novo.
