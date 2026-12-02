# Sorteador de Grupos · UNIDEV

Mini projeto da UNIDEV, célula de aprendizagem cooperativa do Programa FOCCO na UNEMAT Sinop. A ideia é organizar equipes em aula ou oficina e mostrar como publicar uma ferramenta estática.

**[Abrir o sorteador no navegador](https://joao-cost.github.io/unidev/projetos/sorteador-de-grupos/)**

## Como usar

1. Digite um nome por linha ou clique em **Usar exemplo**.
2. Informe quantos grupos quer montar e clique em **Sortear grupos**.
3. Confira as equipes e use **Copiar grupos** para compartilhar o resultado.

Os nomes ficam no navegador. A página funciona sem servidor de aplicação, banco de dados ou instalação de dependências.

## Como foi feito

| Arquivo | O que faz |
| --- | --- |
| `index.html` | Estrutura o formulário e reserva a área de resultado. |
| `style.css` | Aplica a identidade visual da UNIDEV e adapta o layout para celular. |
| `script.js` | Lê os nomes, valida a quantidade de grupos, embaralha a lista e mostra o resultado. |
| `unidev.svg` | Exibe o símbolo oficial da célula. |

O JavaScript remove as linhas vazias e embaralha uma cópia da lista com **Fisher–Yates**. Em seguida, coloca cada pessoa no próximo grupo. Ao chegar ao último, volta para o primeiro. Assim, os tamanhos diferem por no máximo uma pessoa. Com cinco participantes e dois grupos, por exemplo, sempre saem equipes de três e dois.

Para abrir localmente, salve os quatro arquivos na mesma pasta e abra o `index.html`. Para publicar, envie os arquivos ao GitHub e use o GitHub Pages. A [oficina da UNIDEV](https://joao-cost.github.io/unidev/temporada-2/slides/04-github-pages.html) mostra o processo.

## Apresentação em 30 segundos

> Meu projeto resolve uma situação comum em sala: dividir pessoas em grupos sem escolher manualmente. Usei HTML para o formulário, CSS para a interface e JavaScript para embaralhar e distribuir os nomes. Vou testar com cinco pessoas e dois grupos para mostrar como a distribuição fica equilibrada.
