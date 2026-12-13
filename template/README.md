# Template: app de idiomas com séries e filmes

Esta é a mesma base do Ciné Français, sem nada preso ao francês. O idioma, a voz, o título, os textos de comemoração e as seções ficam todos em `config.json`. O conteúdo das unidades fica em `content.js`.

## Como criar o app de outro idioma

1. Copie esta pasta para um repositório ou projeto novo.
2. Edite o `config.json`:
   - `title`: nome do app (aparece no topo e na aba do navegador)
   - `langName`: nome do idioma em português, em minúsculas ("espanhol", "italiano"…). Aparece em frases como "Traduza para o espanhol".
   - `voice`: código da voz do navegador (`es-ES`, `it-IT`, `de-DE`, `ja-JP`…)
   - `storageKey`: chave única de salvamento, por exemplo `cinees_v1`. Use uma chave diferente em cada app.
   - `voiceTest`: frase do botão "Testar voz"
   - `praise`, `cheers`, `legendary`, `theEnd`: comemorações no idioma estudado ("¡Muy bien!", "¡Legendario!", "Fin."…)
   - `names`: nomes próprios que aparecem nas frases. Eles nunca viram minúscula nas peças dos exercícios.
   - `sections`: `[índice da primeira unidade, "título da seção"]`. Com 8 unidades por seção, os índices são 0, 8, 16, 24.
   - `contentFiles`: arquivos de conteúdo, na ordem (ex.: `["content.js", "content2.js"]`)
3. Troque a unidade de exemplo do `content.js` pelas suas. O formato está comentado no topo do arquivo. As próximas seções podem ir em arquivos separados com `UNITS.push({...}, {...});`.
4. Gere a página:

   ```
   python3 build.py
   ```

   O resultado é um `index.html` único e autossuficiente.
5. Publique o `index.html` como artifact. Para salvar o progresso na conta, declare as capacidades `db` e `user`. Sem elas, o progresso fica só no navegador.

> **Regra de ouro:** os ids das frases dependem da posição (`u{unidade}p{frase}`). Só acrescente unidades no fim e não reordene as frases de unidades já publicadas, senão o progresso salvo se embaralha.

## Brief do app

**App pessoal de estudo de [IDIOMA] (um usuário só, sem recursos sociais)**

**Ideia central:** ensinar frases úteis do dia a dia, sempre em contexto, nunca palavras soltas. Cada unidade tem como tema uma série ou filme da cultura do idioma. Os diálogos e personagens são originais, inspirados no cenário, sem copiar falas nem arte. Uma protagonista recorrente (uma brasileira morando fora) amarra as histórias. A interface é em português do Brasil.

**Trilha**
- **Seções** seguem o CEFR (S1 e S2 no A1, S3 no A2, S4 no B1). Cada uma abre quando a anterior termina.
- **Unidades:** 8 por seção, cada uma com um tema (pedir comida, rotina, médico, entrevista…) e uma obra de inspiração. Cada unidade tem 12 frases (frase, tradução, dica de uso), 8 palavras-chave, 4 trocas de diálogo, 3 notas de gramática, uma nota "Na tela" e uma história.
- **Etapas por unidade (6):** 3 lições (cada uma feita 2 vezes), 1 história interativa (diálogo com perguntas de compreensão), 1 prática personalizada (com base nos erros recentes) e 1 desafio lendário (3 chances).
- **Exercícios:** montar a tradução com peças, escuta, ditado, completar lacuna, pares e "escolha a melhor resposta" para uma fala. As frases erradas voltam no fim da lição.

**Gramática:** acompanha o nível e o tema de cada unidade. Primeiro presente e verbos de rotina, depois os passados, depois futuro, condicional e um primeiro contato com o subjuntivo.

**Motivação (mínima):** ofensiva, XP com meta diária e 3 missões do dia que se completam sozinhas. Sem liga, gemas, loja, vidas ou baú.

**Abas:** Trilha, Prática (erros, frases fracas, escuta, revisão geral, vocabulário) e Perfil (meta, missões, estatísticas, conquistas, onde o progresso é salvo). O guia da unidade mostra frases-chave, gramática e a nota "Na tela".

**Técnica:** página web única publicada como artifact. O áudio usa a Web Speech API do navegador com a voz do idioma. O progresso é salvo na conta (com `localStorage` como reserva), e os ids estáveis garantem que atualizações nunca apaguem o progresso.
