# Como escrever uma skill do catálogo

Cada skill é um arquivo `skills-src/<id>/SKILL.md`, com o mesmo `id` de `lib/skills.ts`. A pasta é ignorada pelo git deste site: o produto final pertence ao repositório privado de skills.

## Formato

```md
---
name: <id>
description: <quando usar, em uma frase, sem "esta skill">
---

# <Nome exibido>

Uma abertura de duas ou três frases dizendo que trabalho a skill faz e qual erro ela evita.

## Quando usar

- Situações concretas, com o sinal que indica a skill.

## Entrada

- O que a pessoa precisa fornecer.
- O que deve ser pedido se faltar.

## Procedimento

1. Passos numerados, cada um com uma ação verificável.
2. O que ler antes de decidir.
3. Onde parar e pedir confirmação.

## Regras

- Restrições que mudam a decisão, não preferências.

## Saída

- Formato do entregável.
- O que sempre acompanha o resultado (evidência, limitação, próximo passo).

## Verificação

- Como saber que ficou certo antes de entregar.
- Uma pergunta de autocrítica que pegue o erro mais provável.
```

## Barra de qualidade

- 70 a 140 linhas por skill.
- Português do Brasil, sem travessão, sem emoji, sem frase de marketing.
- Instrução específica e testável. "Verifique o plano da consulta antes e depois" vale; "faça um bom trabalho" não vale.
- Nada de fato inventado sobre o usuário, cliente ou empresa.
- Nada de cópia de skill de terceiro. O texto é original.
- Se a skill depende de ferramenta, diga o nome real e o que fazer quando ela não existe.
- Todo passo que pode causar efeito externo tem ponto de confirmação.

## Checklist antes de salvar

- [ ] O nome do frontmatter é o id do catálogo.
- [ ] A descrição diz quando usar.
- [ ] O procedimento tem ordem e critério de parada.
- [ ] A saída tem formato definido.
- [ ] A verificação permite reprovar o próprio resultado.
- [ ] Não há travessão nem emoji.
