// Formato de cada unidade (copie e troque pelo seu idioma):
// t: título no idioma estudado · pt: título em português · insp: série/filme de inspiração
// topic: tema · col: cor da faixa (hex) · ic: ícone (tower, cup, phone, hat, note, pot, cloud, ticket,
//   spy, med, house, loupe, sun, dress, cake, car, rings, gift, phone2, brief, chef, badge, plate)
// ph: 12 frases [frase no idioma, tradução, dica de uso]
// w: 8 palavras-chave [palavra, tradução]
// ex: 4 trocas [fala, tradução da fala, resposta certa, resposta errada 1, resposta errada 2]
// gr: 3 notas de gramática [título, texto] · tela: nota "Na tela" sobre a obra
// story: {t: título, d: descrição, l: falas}
//   fala: {s: personagem, f: frase, p: tradução} · narração: {n: texto em português}
//   pergunta: {q: pergunta, o: [opções], a: índice certo}
//   escolha de fala: {pick: [frases], a: índice certo, s: personagem, p: tradução da certa}
// IMPORTANTE: os ids das frases dependem da posição (u{unidade}p{frase}).
// Para não apagar o progresso salvo, só acrescente unidades no fim e não reordene frases.
const UNITS=[
{t:"Premier jour à Paris",pt:"Primeiro dia em Paris",insp:"Emily in Paris",topic:"Cumprimentar, se apresentar e pedir para repetir",col:"#2633d9",ic:"tower",
ph:[
["Bonjour, je m'appelle Bia.","Olá, meu nome é Bia.","\"Je m'appelle\" = literalmente \"eu me chamo\". O \"je\" vira \"j'\" ou \"m'\" antes de vogal: m'appelle, j'habite."],
["Enchantée.","Prazer.","Mulher escreve enchantée, homem escreve enchanté. A pronúncia é a mesma."],
["Je suis brésilienne.","Eu sou brasileira.","Nacionalidade muda com o gênero: brésilien (ele), brésilienne (ela). Em francês não vai maiúscula."],
["J'habite à Paris.","Eu moro em Paris.","Com cidades usa-se \"à\": à Paris, à Lyon. Com países femininos, \"en\": en France."],
["Vous parlez anglais ?","Você fala inglês?","\"Vous\" é o tratamento formal (ou plural). Use com desconhecidos, atendentes e chefes."],
["Je parle un peu français.","Eu falo um pouco de francês.","Com o verbo parler, o idioma vem sem artigo: je parle français, je parle un peu anglais."],
["Pardon, je ne comprends pas.","Desculpe, eu não entendo.","A negação abraça o verbo: ne + verbo + pas. Na fala rápida o \"ne\" quase some: \"je comprends pas\"."],
["Vous pouvez répéter, s'il vous plaît ?","Pode repetir, por favor?","Frase de sobrevivência número 1. \"S'il vous plaît\" (formal) / \"s'il te plaît\" (informal)."],
["Ça va ?","Tudo bem?","Serve para perguntar e para responder: \"Ça va ?\" \"Ça va !\"."],
["Ça va bien, merci. Et toi ?","Tudo bem, obrigada. E você?","\"Et toi ?\" é informal. Com alguém que você trata por vous, diga \"Et vous ?\"."],
["Bonne journée !","Tenha um bom dia!","Dito ao se despedir durante o dia. À noite, \"Bonne soirée !\"."],
["À demain !","Até amanhã!","Outras despedidas úteis: à bientôt (até breve), à plus (até mais, bem informal)."]],
w:[["bonjour","olá / bom dia"],["merci","obrigado"],["pardon","desculpe"],["oui","sim"],["non","não"],["demain","amanhã"],["un peu","um pouco"],["s'il vous plaît","por favor"]],
ex:[["Bonjour ! Vous êtes la nouvelle ?","Olá! Você é a nova?","Oui, bonjour ! Je m'appelle Bia.","C'est trop salé.","Je descends à la prochaine."],
["Ça va ?","Tudo bem?","Ça va bien, merci. Et toi ?","Tournez à gauche.","Un kilo de tomates."],
["Vous parlez français ?","Você fala francês?","Je parle un peu français.","Il fait froid aujourd'hui.","L'addition, s'il vous plaît."],
["Bon, à demain, Bia !","Bom, até amanhã, Bia!","À demain ! Bonne soirée !","Enchantée, je suis en retard.","Je voudrais un café."]],
gr:[["Tu ou vous?","Use \"vous\" com desconhecidos, atendentes, chefes e com mais de uma pessoa. Use \"tu\" com amigos, família e colegas que propõem: \"On se tutoie ?\" (vamos nos tratar por tu?)."],
["Je, j', m'","Antes de vogal ou h mudo, o \"e\" cai: je + habite = j'habite; me + appelle = m'appelle. Isso se chama elisão e acontece o tempo todo."],
["Masculino e feminino","Muitos adjetivos ganham -e no feminino: enchanté/enchantée, content/contente. Nacionalidades em -ien viram -ienne: brésilien/brésilienne."]],
tela:"Em séries que se passam em escritórios parisienses, ninguém entra numa loja ou elevador sem dizer \"Bonjour\". Pular o bonjour soa grosseiro, mesmo se você só quer fazer uma pergunta.",
story:{t:"La nouvelle",d:"Bia chega no primeiro dia de trabalho numa agência de marketing em Paris.",l:[
{n:"Segunda-feira, 9h. Bia entra na agência de marketing. Uma mulher sorri na recepção."},
{s:"Margaux",f:"Bonjour ! Vous êtes la nouvelle ?",p:"Olá! Você é a nova?"},
{s:"Bia",f:"Oui, bonjour ! Je m'appelle Bia.",p:"Sim, olá! Meu nome é Bia."},
{s:"Margaux",f:"Enchantée, Bia. Moi, c'est Margaux.",p:"Prazer, Bia. Eu sou a Margaux."},
{q:"Quem é Margaux?",o:["Uma colega da agência","A chefe de Bia","Uma turista"],a:0},
{s:"Bia",f:"Enchantée ! Pardon, je parle un peu français...",p:"Prazer! Desculpe, eu falo um pouco de francês..."},
{s:"Margaux",f:"Pas de problème. Vous êtes américaine ?",p:"Sem problema. Você é americana?"},
{pick:["Non, je suis brésilienne.","Oui, une table pour deux.","Il pleut encore !"],a:0,s:"Bia",p:"Não, sou brasileira."},
{s:"Margaux",f:"Ah, super ! Bienvenue à l'agence !",p:"Ah, que ótimo! Bem-vinda à agência!"},
{s:"Margaux",f:"Ici, tout le monde se tutoie. D'accord ?",p:"Aqui todo mundo se trata por \"tu\". Combinado?"},
{q:"O que Margaux diz sobre a agência?",o:["Todos se tratam de forma informal (tu)","Todos falam inglês","Todos chegam atrasados"],a:0},
{s:"Bia",f:"D'accord ! Alors... ça va, Margaux ?",p:"Combinado! Então... tudo bem, Margaux?"},
{s:"Margaux",f:"Ça va bien, merci. Et toi ?",p:"Tudo bem, obrigada. E você?"},
{s:"Bia",f:"Ça va ! Un peu nerveuse, mais ça va.",p:"Tudo! Um pouco nervosa, mas tudo bem."}]}}
];
// Seções futuras mostradas como "em produção": [título, [temas]]
const NEXT=[["Seção 2 · Explorador (A1)",["Tema 1","Tema 2"]]];
