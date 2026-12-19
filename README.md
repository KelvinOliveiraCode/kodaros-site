# Kodaros

Site da Kodaros em Next.js 16 (App Router), em português com versão em inglês: catálogo de skills, checkout pela Stripe ou Hotmart, área da conta, newsletter e notícias.

## Rodar localmente

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre em http://localhost:3000. Sem as variáveis configuradas, as páginas de leitura funcionam e as rotas de compra, login e assinatura respondem com uma mensagem de configuração.

## Variáveis de ambiente

`STRIPE_SECRET_KEY`: checkout, verificação de sessão paga e webhook da Stripe.
`STRIPE_WEBHOOK_SECRET`: assinatura do webhook da Stripe.
`HOTMART_HOTTOK`: validação do postback da Hotmart.
`PAYMENT_PROVIDER`: opcional, `stripe` ou `hotmart`, para forçar o provedor.
`BLOB_READ_WRITE_TOKEN`: upload dos pacotes de skills para o Vercel Blob.
`DATABASE_URL`: Postgres de contas, compras, tokens de download e assinantes.
`NEXT_PUBLIC_SITE_URL`: origem usada no retorno do checkout e na checagem de origem.

## Banco de dados

```bash
npm run db:migrate
```

O schema fica em `db/schema.sql` e cria `users`, `sessions`, `purchases`, `download_tokens`, `processed_events` e `newsletter_subscribers`.

## Skills

O catálogo é `lib/skills.ts`. O id de cada skill é o contrato com o pacote privado e com o caminho no Blob (`private/skills/<id>.zip`). O preço é R$ 9,99 em centavos (999), moeda BRL.

Para publicar pacotes já zipados:

```bash
npm run skills:upload -- ./skills-dist
```

Cada arquivo deve se chamar `<id>.zip` com o id presente no catálogo.

## Stripe

1. Configure `STRIPE_SECRET_KEY` e `NEXT_PUBLIC_SITE_URL`.
2. Crie o endpoint do webhook em `/api/webhooks/stripe` ouvindo `checkout.session.completed` e `checkout.session.async_payment_succeeded`.
3. Copie o segredo do endpoint para `STRIPE_WEBHOOK_SECRET`.
4. Em desenvolvimento: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`.

O checkout usa `price_data` inline, então não é preciso criar produto no painel da Stripe. A conta é ligada à compra pelo email do pagamento.

## Hotmart

O checkout pode ser da Hotmart em vez da Stripe. O mapeamento fica em `content/commerce/hotmart-products.json` e o postback é recebido em `/api/webhooks/hotmart`. O passo a passo, incluindo o registro dos produtos e o Supabase, está em `docs/hotmart.md`.

```bash
node --experimental-strip-types scripts/hotmart-products.mjs
```

O script mostra quantas skills já estão mapeadas e gera o CSV do catálogo.

## Newsletter e notícias

As edições ficam em `content/newsletter/issues/<pasta>/final.md` e `meta.json`. O índice e a leitura estão em `/newsletter` e `/newsletter/[slug]`, e a área de notícias em `/noticias` deriva os recortes das edições publicadas. A coleta diária e a edição de sábado estão descritas em `docs/newsletter-automation.md`.

## Mostruário

O mostruário de modelos de site fica em https://kodarosmostruario.vercel.app e o código em https://github.com/KelvinOliveiraCode/kodaros-mostruario.

## Idiomas

O site é português por padrão, com botão EN no cabeçalho. A escolha fica salva no navegador e `?lang=en` abre direto em inglês. As convenções para escrever texto bilíngue estão em `docs/i18n.md`.

## Verificação

```bash
npm run typecheck
npm run build
```

## Deploy

O projeto roda na Vercel. Antes do deploy, configure as variáveis acima no ambiente de produção e rode a migração no banco.
