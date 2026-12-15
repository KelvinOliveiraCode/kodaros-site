# Vendas pela Hotmart

O site usa a Hotmart como checkout hospedado e recebe a confirmação por postback. A Stripe continua disponível como alternativa.

## O que o código já faz

- `lib/hotmart.ts` lê o mapeamento de produtos, monta o link de checkout e valida o `hottok`.
- `app/api/checkout/route.ts` redireciona para `https://pay.hotmart.com/<checkoutCode>` quando a skill está mapeada.
- `app/api/webhooks/hotmart/route.ts` recebe `PURCHASE_APPROVED` e `PURCHASE_COMPLETE`, valida o token, identifica a skill pelo produto e registra a compra no banco pelo e-mail do comprador.
- `app/obrigado/page.tsx` explica os próximos passos para o comprador.

A escolha do provedor é automática: se houver produto mapeado, o checkout usa a Hotmart. `PAYMENT_PROVIDER=stripe` força a Stripe, e `PAYMENT_PROVIDER=hotmart` exige o mapeamento.

## Variáveis

```bash
HOTMART_HOTTOK=
PAYMENT_PROVIDER=
```

O `hottok` fica em Hotmart, Ferramentas, Webhook, aba de autenticação. Ele chega no cabeçalho `X-HOTMART-HOTTOK` e é conferido em tempo constante pelo site.

## Registrar as skills na Hotmart

O MCP da Hotmart conectado a esta sessão serve para leitura de catálogo, vendas e assinaturas. Ele não cria produto. A criação precisa ser feita no painel da Hotmart, com login no navegador, ou por uma API/credencial de escrita.

Para cada skill do catálogo:

1. Crie um produto digital com o nome da skill, por exemplo "Skill: Revisão de código".
2. Defina o preço em R$ 9,99.
3. Publique a oferta e copie o código do link de checkout.
4. Configure o postback em `https://kodaroslanding.vercel.app/api/webhooks/hotmart`, com os eventos de compra aprovada e completa.
5. Configure a página de obrigado do produto para `https://kodaroslanding.vercel.app/obrigado`.
6. Preencha `content/commerce/hotmart-products.json`:

```json
{
  "products": [
    {
      "skillId": "code-review",
      "productId": 123456,
      "ucode": "00000000-0000-0000-0000-000000000000",
      "checkoutCode": "W12345678X",
      "offerCode": null
    }
  ]
}
```

O `skillId` é o id de `lib/skills.ts`. `productId` e `ucode` vêm do postback do produto, e `checkoutCode` é o trecho que aparece em `pay.hotmart.com`.

Depois de editar o mapeamento:

```bash
node --experimental-strip-types scripts/hotmart-products.mjs
```

O script valida os ids, mostra quantas skills estão mapeadas e gera `content/commerce/hotmart-products.csv` com o catálogo completo.

## Banco de dados no Supabase

1. Crie o projeto no Supabase.
2. Copie a connection string do pooler em Project Settings, Database, Connection string.
3. Coloque em `DATABASE_URL` na Vercel e no `.env.local`.
4. Rode `npm run db:migrate`.

Com a URL em mãos, o schema de `db/schema.sql` cria contas, compras, tokens de download e assinantes da newsletter.

## Checklist de cada produto no painel

O assistente de criação tem três passos e depois uma lista de pendências na página do produto:

1. Formato: Arquivos para baixar.
2. Informações básicas: nome, descrição com detalhe suficiente, imagem 600x600, categoria Apps & Software, idioma e país.
3. Precificação: moeda Real brasileiro, prazo de reembolso, Pagamento à vista e valor 9,99.
4. Página de Vendas: URL externa do site, por exemplo a página da skill em `/skills/<id>`, ou página gerada pela Hotmart.
5. Dados pessoais completos do produtor.
6. Conteúdo do Produto: envie o zip da skill.
7. Finalizar cadastro.

O checkout só existe depois de finalizar. Copie o código do link e preencha o mapeamento.

Sem o zip de cada skill, o produto fica em rascunho. Gere os pacotes com `npm run skills:package` e valide o conteúdo com `npm run skills:validate`.
