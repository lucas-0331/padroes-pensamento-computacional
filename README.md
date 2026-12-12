# PAEPC: Padrões de Apoio ao Ensino de Pensamento Computacional

Catálogo de padrões educacionais para professores do 6º ao 9º ano que precisam trabalhar Pensamento
Computacional em sala. Cada padrão descreve um problema recorrente da aula, a solução adotada em
escolas brasileiras, um exemplo prático e os trechos dos artigos que a sustentam.

**Site:** https://lucascostasilva.com/padroes/

Produto do Trabalho de Conclusão de Curso *Uma Linguagem de Padrões para o Ensino do Pensamento
Computacional*, de Lucas Costa Silva, orientado pela Profa. Aline Regina de Oliveira (Ciência da
Computação, IFSULDEMINAS, Câmpus Muzambinho, 2026).

## Conteúdo do repositório

| Pasta | O que tem |
|---|---|
| `src/` | Código do site (Vue 3 e Vite) e o texto dos 10 padrões publicados |
| `scripts/` | Geração do catálogo e conferência das citações |
| `dados/` | Tabelas da pesquisa: busca, triagem, leitura e ligação de cada estudo aos padrões |
| `public/` | Arquivos estáticos, incluindo o anexo da BNCC Computação |

## Como o site funciona

Todas as páginas de padrão usam a mesma tela. O que muda entre elas é apenas o conteúdo.

- Cada padrão é um arquivo em `src/views/padroes/` com um objeto `padrao` (problema, forças,
  solução, exemplo, evidências) e uma linha que entrega esse objeto à tela.
- A tela `src/components/PadraoTela.vue` monta a página a partir do objeto, usando as partes em
  `src/components/padrao/`.
- O plugin `scripts/catalogo-vite.mjs` lê a pasta de padrões durante o build e gera a lista usada
  na página inicial, na barra lateral e nas rotas. Não há banco de dados: o site é gerado como
  páginas estáticas.

Para criar um padrão, copie um arquivo de `src/views/padroes/`, troque `id`, `numero`, `slug` e os
textos. A rota e a entrada na lista são criadas automaticamente.

```
src/
  main.js                 rotas
  padroes.js              catálogo dos padrões e momentos da aula
  views/                  página inicial, página da BNCC e um arquivo por padrão
  components/             cabeçalho, barra de padrões, ícones e a tela do padrão
  components/padrao/      seções da tela do padrão (exemplo, BNCC, evidências, régua)
  composables/            título da página e seção visível
  estado/                 preferências guardadas no navegador
  dados/                  habilidades da BNCC, situações da turma e metadados dos artigos
```

## Como rodar

Requer Node.js 20 ou superior e pnpm.

    pnpm install
    pnpm dev

Para gerar a versão final: `pnpm build`.

## Conferência das citações

Cada evidência de um padrão traz o código do artigo, um trecho literal e a página do PDF. O comando
abaixo baixa os PDFs do site, extrai o texto com `pdftotext` (pacote poppler) e confere se cada trecho
aparece na página indicada:

    pnpm verificar

Resultado esperado: `80 trechos conferidos, 0 problemas`.

## Dados da pesquisa

Os arquivos de `dados/` estão em CSV (UTF-8) e abrem direto no GitHub ou em qualquer planilha.

### Fluxo de seleção

| Etapa | Registros |
|---|---|
| Registros identificados (três rodadas de busca) | 2.807 |
| Após filtros automáticos (duplicatas, ano anterior a 2019, título fora do tema) | 616 |
| Selecionados por título e resumo | 169 |
| Com texto completo gratuito, lidos na íntegra | 160 |
| Incluídos | 62 |
| Talvez (consultados, fora da contagem) | 30 |
| Excluídos após a leitura | 68 |

As três rodadas de busca foram:

1. **Panorama:** as 82 referências de Izidio et al. (2025), panorama da produção brasileira sobre
   Pensamento Computacional na Educação Básica.
2. **Encadeamento:** estudos citados por esses trabalhos e estudos que os citaram, na base OpenAlex.
3. **Busca direta:** 18 consultas na base Crossref, restritas às publicações da SBC e da RENOTE,
   de 2019 em diante (`consultas.csv`).

### Critérios

Inclusão: escola brasileira; ao menos um ano do 6º ao 9º; publicação de 2019 a 2026; atividade
aplicada e documentada; texto integral gratuito.

Exclusão: proposta sem aplicação; outra etapa de ensino; fora do Brasil; menos de quatro páginas;
duplicata. Na dúvida sobre algum critério, o estudo ficou como "talvez".

### Tabelas

**`triagem.csv`:** os 616 registros que passaram pelos filtros automáticos.

| Coluna | Significado |
|---|---|
| Rodada | Em qual das três rodadas o registro apareceu |
| Selecionado por título e resumo | Sim, se seguiu para a leitura do texto completo |
| Código do estudo | Código usado em `estudos.csv` e no site, quando selecionado |

**`estudos.csv`:** os 169 estudos selecionados, com o resultado da leitura.

| Coluna | Significado |
|---|---|
| Código | Identificador do estudo (C01 a C169) |
| Texto completo | Obtido, Pago ou Não localizado |
| Lido pelo autor | Sim para os 160 com texto obtido |
| Decisão após a leitura | Incluído, Talvez, Excluído ou Não lido (sem texto gratuito) |
| Padrões que sustenta | Padrões cuja evidência cita o estudo |

**`padroes.csv`:** os 16 padrões candidatos que resultaram do agrupamento das dificuldades. Virou
candidato o grupo em que a mesma dificuldade e a mesma resposta apareceram em pelo menos três fontes
independentes. Dez foram refinados e publicados no site. Os outros seis ficaram como candidatos não
publicados, porque a ligação com a dificuldade de origem ainda não foi conferida, e por isso não
estão no código.

**`consultas.csv`:** as 18 consultas da busca direta.

### Observações

- Os estudos C03, C18 e C45 vieram das referências do panorama (rodada 1), mas não constam na
  planilha de triagem dos 616. Por isso aparecem apenas em `estudos.csv`.
- Os PDFs dos artigos não fazem parte deste repositório, porque pertencem aos seus autores e
  editoras. As tabelas trazem o DOI ou o link de cada estudo. No site, o botão de cada evidência abre
  o PDF na página citada.

## Licença

O código está sob a licença MIT (`LICENSE`). Os textos dos padrões e as tabelas estão sob a licença
CC BY 4.0 (`LICENSE-CONTEUDO.md`).
As fontes em `src/assets/fonts/` (Archivo, Atkinson Hyperlegible e Kalam) são distribuídas sob a SIL
Open Font License 1.1.
