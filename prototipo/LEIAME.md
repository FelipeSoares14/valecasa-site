# Protótipo v2 (telas refeitas no Figma)

Abra `prototipo/index.html` no navegador. Não é o site final, só um protótipo navegável com dados de exemplo.

## Mapa
- Home › Busca › Imóvel
- Home › Lançamentos › Lançamento
- Home › Bairros (página inicial nova) › Bairro (a página de bairro do protótipo anterior, `assets/bairros.js`)
- Home › Coleções › Coleção › Imóvel
- Home › Vídeos › Vídeo › Anúncio do imóvel

## Uma cidade por vez
O seletor de cidade (no cabeçalho e nas barras de busca) troca o site inteiro: nomes, bairros, preços, lançamentos e a quantidade de anúncios. A escolha fica salva no navegador.
As outras cidades usam os 15 bairros de Guaratinguetá como molde (mesma ordem, nomes trocados). Na página de bairro, pontos de referência do mapa ilustrativo (Buriti Shopping, Santa Casa) continuam os de Guará.

## Arquivos
- `index.base.html`: o HTML. Depois de mexer nele ou num sprite de ícones, rode `python prototipo/montar.py` para gerar o `index.html` (embute os sprites e põe versão nos arquivos).
- `pt-data.js`: cidades, lançamentos, coleções, vídeos, corretores (fictícios).
- `pt-core.js`: cidade escolhida, cabeçalho e rodapé, busca com sugestões, cards.
- `pt-pages.js`: as páginas e as rotas.
- `pt.css`: estilos (usa os tokens de `assets/vc.css`).
- `img/`: fotos tiradas do Figma (página "Refeito"), comprimidas.

Reaproveita `assets/` do protótipo anterior (núcleo, dados de Guará, avaliação de bairros). Logos de construtoras e imobiliárias são monogramas fictícios, não as marcas reais do Figma.
