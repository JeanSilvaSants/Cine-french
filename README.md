# Ciné Français

App de estudo de francês em trilha gamificada, com frases do dia a dia sempre em contexto. Cada unidade se passa num cenário inspirado numa série ou filme francês. Os diálogos e personagens são originais: nenhuma fala foi copiada das obras.

## Conteúdo

- **Seção 1 · Fundamentos (A1):** 8 unidades. Temas inspirados em Emily in Paris, Amélie, Dix pour cent, Lupin, Intocáveis, Ratatouille, A Riviera Não é Aqui e comédias românticas.
- **Seção 2 · Explorador (A1):** 8 unidades. Temas inspirados em Le Bureau des légendes, Hippocrate, Albergue Espanhol, Astrid et Raphaëlle, Camping, Coco Antes de Chanel, Le Sens de la fête e Les Choristes.
- **Seção 3 · Viajante (A2):** 8 unidades. Temas inspirados em Táxi, Que Mal Eu Fiz a Deus?, filmes de Natal, Skam France, Family Business, O Chef, os policiais de Marseille e O Jantar dos Malas.
- **Seção 4 · Conversador (B1):** 8 unidades. Temas inspirados em Qual é o Nome do Bebê? (Le Prénom), O Pequeno Nicolau, Scènes de ménage, Asterix, O Novíssimo Testamento, Plan Cœur, Baron Noir e Até a Eternidade (Les Petits Mouchoirs).
- **Seção 5 · Fluente no dia a dia (B1):** 8 unidades. Temas inspirados em Caméra Café, Um Doutor no Campo, Les Seigneurs, Belle Époque, Le Grand Bain, Tanguy, Kaamelott e o Festival de Cannes.
- Cada unidade traz 12 frases com dica de uso, 8 palavras-chave, 4 trocas de diálogo, 3 notas de gramática, uma nota "Na tela" e uma história interativa.
- No fim de cada seção há um botão **Revisar no Anki**: baixa um .txt (separado por tab, com tags `cine::secaoN`) com as frases e palavras da seção. No Anki: Arquivo › Importar.
- Cada unidade tem 6 etapas: 3 lições, história, prática personalizada e desafio lendário.

## Recursos

É um app pessoal, para uma pessoa só. Tem ofensiva diária, XP, meta diária com três missões do dia, central de prática (erros, frases fracas, escuta, vocabulário), guia da unidade e desafio lendário por unidade. Não há vidas, gemas, loja nem liga. O áudio em francês usa a síntese de voz do navegador (fr-FR). Sem voz francesa (ex.: WebView do Android no APK), toca MP3 da função `api/tts.js` (Vercel).

## Template para outros idiomas

A pasta [`template/`](template/) traz a mesma base sem nada preso ao francês: idioma, voz e textos configuráveis em `config.json`, uma unidade de exemplo e um guia de como montar o app de outro idioma.

## Estrutura

- `src/app.html`: interface e lógica, com o marcador `/*CONTENT*/`
- `src/content.js`: dados da Seção 1 (`UNITS`, `NEXT`)
- `src/content2.js`: dados da Seção 2 (`UNITS.push(...)`)
- `src/content3.js`: dados da Seção 3
- `src/content4.js` e `src/content5.js`: dados das Seções 4 e 5 (B1)
- `build.py`: gera `index.html`, uma página única e autossuficiente

```
python3 build.py
```

## Progresso

O progresso fica salvo no `localStorage` (chave `cinefr_v1`). Quando o app roda como artifact do Claude, ele também é sincronizado com a conta do usuário, no documento `data/users/<id>/progress`. Fora do Claude (Vercel, APK do Median), o usuário entra com email + senha na aba Perfil e o progresso sincroniza com o Supabase (projeto `cine-francais`, tabela `public.progress`, RLS: cada usuário só lê e grava a própria linha). Para isso, em Auth > Sign In / Providers > Email, "Confirm email" precisa estar desligado. Unidades novas devem ser **acrescentadas ao fim** de `UNITS`, porque os ids das frases dependem da posição (`u{unidade}p{frase}`).
