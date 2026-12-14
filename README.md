# Pixabay API Gallery

Galeria de imagens criada para praticar consumo de APIs e JavaScript no navegador.

O projeto utiliza a API do Pixabay para pesquisar imagens por palavra-chave e apresenta os resultados em uma galeria responsiva. É possível navegar entre páginas e buscar novamente clicando em uma das tags exibidas sobre cada imagem.

## Demonstração

[Acessar o projeto](https://maria-elane7.github.io/pixabay-api/)

## Funcionalidades

- Busca de imagens pela API do Pixabay
- Exibição dos resultados em cards
- Navegação entre páginas
- Controles de página anterior e próxima
- Pesquisa direta por tags
- Contadores de curtidas e comentários
- Layout responsivo
- Links para a página original de cada imagem

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Fetch API
- API do Pixabay
- Font Awesome

## Como executar

1. Clone ou baixe este projeto.
2. Abra o arquivo `index.html` em um navegador.
   - Também é possível iniciar um servidor local, por exemplo:

```bash
python -m http.server 8000
```

3. Acesse `http://localhost:8000`.
4. Digite um termo no campo de busca e pressione `Enter`.

## Uso

- **Pesquisar:** digite um termo no campo principal e pressione `Enter`.
- **Mudar de página:** informe o número da página e pressione `Enter`.
- **Próxima página:** clique na seta para a direita.
- **Página anterior:** clique na seta para a esquerda.
- **Pesquisar por tag:** clique em uma das tags exibidas ao passar o mouse sobre uma imagem.

## Estrutura do projeto

```text
pixabay-api/
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
├── index.html
└── Pixabay_logo.webp
```

## API utilizada

Os dados das imagens são obtidos por meio da [API do Pixabay](https://pixabay.com/api/docs/).

Como este projeto usa JavaScript no navegador, a chave da API está presente no arquivo `assets/js/script.js`. Para uso público ou em produção, recomenda-se proteger a chave por meio de um backend ou de um mecanismo seguro de variáveis de ambiente.
# pixabay-api
