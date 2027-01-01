> Tradução comunitária (rascunho) — política P2-002 da NTARI, Transmissão Multilíngue Global. Fonte: README.md (original em inglês, snapshot de 2026-12-31). Rascunho comunitário assistido por máquina, pendente de revisão do mantenedor regional conforme P2-002 §3.1. As especificações técnicas centrais permanecem em inglês conforme §2.2.
>
> Notou algum erro nesta tradução? Correções de tradução são contribuições
> valiosas e muito bem-vindas: faça um fork do repositório e abra um pull
> request em <https://github.com/NTARI-RAND/fruitful>.

# Fruitful

O Fruitful é um único aplicativo Next.js. Execute-o a partir da raiz do repositório. As
rotas ficam em `app/`, incluindo o chat em `app/chat/`.

O formulário de anúncio aceita rascunhos salvos explicitamente e locais ao navegador.
Consulte [rascunhos de anúncios](docs/listing-drafts.md) para o uso, os limites de
privacidade e as verificações.

## Executar localmente

Instale as dependências com `npm ci`. Para usar um backend específico, crie `.env.local`
na raiz do repositório e defina a URL base da API desse backend.

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Use a base da API do seu backend, incluindo qualquer prefixo de caminho que ele exija, sem
barra no final. O cliente de API compartilhado e as requisições de anúncios da página
inicial recorrem a `http://localhost:5000` quando a variável não está definida.

Inicie o servidor de desenvolvimento com `npm run dev`. Para produção, defina
`NEXT_PUBLIC_API_URL` antes de executar `npm run build`. O build incorpora o valor ao
bundle do navegador, portanto mudar a URL do backend exige um novo build.

Se `NEXT_PUBLIC_API_KEY` estiver definida, o cliente de API compartilhado a envia como o
cabeçalho `X-API-Key`. Os dois valores `NEXT_PUBLIC_*` são visíveis aos usuários do
navegador. Mantenha chaves privilegiadas e outros segredos no servidor.

## Testes do chat no navegador

Instale o navegador Chromium do Playwright antes de executar os testes de navegação do
chat em um checkout novo.

```sh
npm ci
npx playwright install chromium
npm run test:chat
```

## Disponibilidade do marketplace

Requisições de anúncios que falham mostram um erro e uma ação de nova tentativa, em vez de
um estoque de demonstração. Consulte
[carregamento e recuperação do marketplace](docs/marketplace-loading.md) para o
comportamento, os comandos de verificação e o escopo de integração.
