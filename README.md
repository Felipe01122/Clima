# Clima

Site simples em que você digita o nome de uma cidade e vê a temperatura atual.

## Funcionalidades

- Busca a temperatura atual pelo nome da cidade
- Avisa quando o campo está vazio ou a cidade não é encontrada
- Mostra uma mensagem quando a busca falha

## Tecnologias

- HTML, CSS e JavaScript
- `fetch` com `async/await`
- [API Open-Meteo](https://open-meteo.com/) (geocodificação e previsão)

## Como rodar

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` no navegador.

Não precisa de instalação nem de chave de API. É necessário ter internet.

## Como funciona

1. O nome digitado é enviado à API de geocodificação, que devolve a latitude e a longitude.
2. Com essas coordenadas, a API de previsão devolve a temperatura atual.

## O que aprendi

- Consumir uma API com `fetch`
- Esperar respostas com `async/await`
- Tratar erros com `try/catch`

## Próximos passos

- Escolher entre cidades com o mesmo nome
- Mostrar a previsão dos próximos dias
- Sugerir o melhor horário para correr

## Créditos

Dados meteorológicos por [Open-Meteo.com](https://open-meteo.com/), sob a licença CC BY 4.0.
Parte do código e do estilo foi feita com ajuda de IA.
