# Automação da newsletter

Duas automações do opencode operam O Sinal Semanal com o modelo `k4/meta/muse-ember-1.1:free` no agente `k4-muse-ember`. O projeto é `C:\Users\Kelvin\Desktop\github\kodaros-next`.

## Rotina diária (segunda a sexta, 06:30, America/Sao_Paulo)

1. Calcule a data de hoje e a semana ISO (ex.: 2026-W51).
2. Se já existe `content/newsletter/issues/<semana>/daily/<data>.md`, pare e reporte que o dia já foi coletado.
3. Pesquise nas frentes: agentes e governança, modelos e pesos abertos, segurança, ferramentas e engenharia, avaliação, infraestrutura e dados, pesquisa, regulação, código aberto, produtos, IA multimodal.
4. Abra cada URL candidata antes de escrever. Descarte o que não abre, o que é paywall sem conteúdo e o que não tem autoria ou data identificável.
5. Escreva no máximo 12 itens, cada um neste formato:

```md
## 1. Título curto e específico
Data: 2026-12-14 | Fonte: Nome da publicação
URL: https://exemplo.com/pagina
Resumo tecnico: O que aconteceu, qual o número declarado e por quem, e o impacto operacional para quem constrói ou opera agentes.
```

6. Sem invenção de número, data, nome ou citação. Número de fabricante é atribuído a quem publicou. Preprint é relato dos autores.
7. Não mexa em git e não edite `final.md` nem `meta.json`.

## Rotina de sábado (09:00, America/Sao_Paulo)

1. Leia todos os arquivos `daily/*.md` da semana ISO corrente.
2. Deduplique por assunto, reabra os links que entrarão e descarte o que não sustenta afirmação.
3. Escreva `final.md` com o mesmo formato das edições anteriores:
   - Título `# O Sinal Semanal <semana>`.
   - Parágrafo de período e fuso.
   - Parágrafo "Critério de seleção" com contagem de candidatos, duplicados removidos, itens descartados na checagem e fontes restantes.
   - Seções `##` por tema, com links markdown na própria frase.
   - Afirmação de fabricante atribuída. Inferência só na seção Conclusões, com rótulo.
   - Seção final de fontes por tema.
4. Escreva `meta.json`:

```json
{
  "slug": "2026-w51",
  "title": "O Sinal Semanal 2026-W51",
  "summary": "Uma frase sobre o que a semana trouxe.",
  "publishedAt": "2026-12-19",
  "kind": "edicao",
  "label": "Semana 51 de 2026"
}
```

5. Rode `npm run build`. Se falhar por causa do conteúdo, corrija o conteúdo. Se falhar por causa de código, não conserte o código: reporte.
6. Commite apenas a pasta da semana e envie para o remoto:

```bash
git add content/newsletter/issues/<semana>
git commit -m "Publish weekly report <semana>"
git push origin master
```

O push dispara o deploy da Vercel. Se o push falhar, não force e reporte o motivo.

## Regras de escrita

- Português do Brasil.
- Sem travessão ou meia-risca, sem emoji, sem "não é apenas X, é Y".
- Cada afirmação factual tem fonte na própria frase ou logo depois.
- O que não foi verificado não entra.
- Título curto descreve o fato, não promete impacto.

## Operação

As automações rodam enquanto a instância do opencode que as criou estiver ativa. Se o app estiver fechado no horário, a execução acontece quando ele voltar ou é pulada, conforme o agendador. O arquivo diário fica no repositório local até o sábado.
