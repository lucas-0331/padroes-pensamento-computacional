<script>
export const padrao = {
  id: 'P6',
  numero: 6,
  slug: 'parceiro-na-escola',
  nome: 'Parceiro na escola',
  fase: 'antes',
  icone: 'P6',
  resumo:
    "Convide alguém da escola para planejar e conduzir a aula com você. A proposta combina o conhecimento do professor sobre a disciplina e a turma com o apoio de quem tem experiência com a ferramenta ou a atividade.",

  problema: {
    frase: "Entre a ideia para a aula e sua aplicação, podem surgir dúvidas sobre a ferramenta ou a atividade sem que haja apoio disponível naquele momento.",
    explicacao:
      "Quem dá aula de Matemática, Língua Portuguesa ou Ciências conhece o conteúdo e a turma. Um colega com experiência em Computação pode ajudar a transformar esse conteúdo em uma atividade. Na rotina da escola, esses profissionais nem sempre têm horários em comum para preparar e testar a proposta.",
    naSala: [
      "Depois de uma formação, surge a ideia de usar uma ferramenta em aula, mas falta um horário para testá-la com alguém da escola.",
      "A atividade está planejada, mas ainda falta combinar quem pode ajudar se surgir uma dúvida sobre a ferramenta.",
      'O laboratório é usado para atividades que não têm relação com o conteúdo das disciplinas.',
    ],
  },

  forcas: [
    {
      titulo: 'Cada um domina uma metade',
      texto: 'O professor da disciplina sabe o conteúdo e conhece a turma. O colega de Informática sabe a ferramenta. Nenhum dos dois, sozinho, tem o conjunto completo.',
    },
    {
      titulo: 'Os horários raramente coincidem',
      texto: 'Os professores têm pouco tempo livre em comum na escola. Por isso, a parceria precisa de um combinado curto, e não de longas reuniões de planejamento.',
    },
    {
      titulo: 'Depender de outra pessoa tem um custo',
      texto: 'Se o colega faltar ou mudar de escola, a aula pode cair. Por isso, a ideia é aprender durante a parceria, e não entregar a aula inteira para o outro.',
    },
  ],

  solucao: {
    frase: 'Combine com alguém da escola uma aula conjunta: você traz o problema da sua matéria, e a outra pessoa ajuda na parte de Computação.',
    explicacao:
      'A divisão mais simples é aquela em que o professor da disciplina propõe o problema e o colega ajuda a transformá-lo em uma solução. O parceiro ideal é o professor de Informática ou do laboratório, mas não é a única opção: pode ser o monitor de Informática, um técnico da escola ou a equipe do AEE, cada um contribuindo com o que sabe. Dar a aula junto é o formato mais completo, mas não é obrigatório. Se os horários não permitirem, uma conversa de 15 minutos para preparar a atividade já tira boa parte da insegurança. A escolha por alguém de dentro da escola é importante porque essa pessoa conhece os alunos, os equipamentos e a rotina, e continua por perto depois da primeira aula.',
  },

  analogia: {
    titulo: 'A dupla de professores em uma aula de campo',
    texto:
      'Pense em uma visita ao rio da cidade feita pelos professores de Geografia e de Ciências. A professora de Geografia explica o relevo e a ocupação das margens. O professor de Ciências explica a qualidade da água e os seres vivos.\n\nNenhum deles precisa dominar a matéria do outro, e os alunos saem com uma visão mais completa do que teriam com apenas um professor.',
    ligacao: 'A parceria deste padrão funciona do mesmo jeito: você não precisa virar especialista em Computação, porque a outra pessoa cuida dessa parte enquanto você cuida do conteúdo da sua disciplina.',
  },

  passos: [
    {
      titulo: 'Descubra quem pode ajudar',
      texto: 'Liste quem existe na sua escola: professor de Informática, responsável pelo laboratório, monitor, técnico, equipe do AEE. Comece por quem já tem contato com a sua turma, porque a conversa fica mais fácil.',
    },
    {
      titulo: 'Leve um pedido concreto',
      texto: 'Diga qual conteúdo você está ensinando, em qual turma e em que data. Um pedido específico é mais fácil de aceitar do que um convite genérico para "fazer algo de Computação".',
    },
    {
      titulo: 'Combine quem faz o quê',
      texto: 'Em uma conversa de 15 minutos, definam quem propõe o problema, quem cuida da ferramenta, quem circula pela sala e o que fazer se algo der errado. Escreva isso em poucas linhas, para que ninguém dependa da memória.',
    },
    {
      titulo: 'Dê a primeira aula junto, se for possível',
      texto: 'Estar na sala ao mesmo tempo é a melhor forma de aprender vendo o colega trabalhar. Se os horários não baterem, peça que ele teste a atividade com você antes da aula.',
    },
    {
      titulo: 'Assuma uma parte maior na segunda vez',
      texto: 'Na aula seguinte, conduza mais etapas e deixe o colega como apoio. Isso reduz a dependência e protege o trabalho caso ele não possa estar presente em outro momento.',
    },
  ],

  exemplo: {
    titulo: 'Convite ao colega de Informática para uma aula de média',
    contexto: 'A professora de Matemática do 7º ano está ensinando média aritmética. Ela quer que a turma monte, no Scratch, um pequeno programa que recebe três notas e calcula a média, mas nunca usou o Scratch. A escola tem um professor responsável pelo laboratório de Informática.',
    materiais: 'Computadores com Scratch, quadro ou projetor para mostrar os blocos e caderno para conferir as médias',
    preparo: "No Scratch, crie quatro variáveis: Nota 1, Nota 2, Nota 3 e Média. Em cada pergunta, guarde a resposta na variável correspondente. Some as três notas entre parênteses, divida por 3 e exiba o resultado.",
    comparacao: {
      fraca: {
        rotulo: 'Pedido genérico',
        texto: 'Oi, você poderia dar uma aula de Computação para a minha turma qualquer dia desses? Eu não entendo nada disso.',
      },
      forte: {
        rotulo: 'Pedido com conteúdo, data e divisão de tarefas',
        texto:
          'Oi! Estou ensinando média aritmética no 7º B e queria que os alunos montassem no Scratch um programa que recebe três notas e mostra a média.\n\nVocê consegue me ajudar na aula de quinta-feira, às 8h?\n\nEu explico a conta e proponho o problema. Você mostra como fazer no Scratch e me ajuda a circular entre as duplas.\n\nPodemos conversar 15 minutos no intervalo de terça para combinar?',
      },
      porque:
        'A segunda mensagem é melhor porque o colega sabe exatamente o que está sendo pedido, quanto tempo vai gastar e qual parte será dele. A primeira passa toda a responsabilidade para ele, sem dizer para qual conteúdo, turma ou data. Além disso, a segunda mantém a professora à frente da aula, e assim a Computação fica ligada ao conteúdo de Matemática.',
    },
    roteiro: [
      'No intervalo, os dois testam juntos o programa, para que a professora veja como ele funciona antes da aula.',
      'Na aula, a professora retoma o cálculo da média e pergunta: "O que o computador precisa saber para fazer essa conta por nós?".',
      'O colega demonstra como pedir as notas e fazer o cálculo no Scratch. Se houver projetor, mostra os blocos na tela; se não, desenha a sequência no quadro.',
      'As duplas montam o programa. Os dois professores circulam: ela confere a conta, e ele ajuda com os blocos.',
      'No fechamento, a professora pede que cada dupla teste com três notas e confira o resultado no caderno.',
    ],
    origem: 'Exemplo e passos propostos pelo autor, a partir da divisão de papéis relatada no C19, em que professores de Matemática propunham o problema e os de Informática ajudavam a montar a solução no Scratch.',
  },

  funcionou: {
    frase: 'Funcionou quando a atividade ensinou o conteúdo da disciplina e o professor passou a assumir mais etapas da aula, com menos ajuda do colega.',
    verificacao: {
      proponha: "Teste com 6, 7 e 8. Depois troque a última nota por 5 e peça que a dupla compare a saída do Scratch com o cálculo no caderno. Na próxima aula, combine uma etapa que o professor da disciplina possa conduzir.",
      procure: "A dupla obtém média 7 no primeiro teste e 6 no segundo, e sabe explicar por que o programa precisa de três entradas. A parceria ganha continuidade quando o professor assume uma etapa combinada.",
      ajuste: "Se a média sair diferente da conta no papel, confira junto à dupla se a soma inteira ficou dentro do bloco de divisão.",
    },
    sinais: [
      {
        observe: 'Peça aos alunos que expliquem a ligação entre o que fizeram na tela e o conteúdo da sua matéria.',
        significa: 'Se eles conseguem, a Computação serviu à disciplina. Se não conseguem, a parte técnica ficou separada do conteúdo.',
      },
      {
        observe: 'Compare as duas aulas: quantas etapas você conduziu na primeira e quantas conduziu na segunda.',
        significa: 'Se o número aumentou, a parceria está transferindo conhecimento, e não apenas dividindo tarefas.',
      },
      {
        observe: 'Veja se você consegue resolver sozinho uma dúvida simples que antes levaria ao colega.',
        significa: 'Isso mostra que a sua segurança cresceu e que a aula depende menos de outra pessoa.',
      },
    ],
    alerta: "Se a primeira aula depender mais do colega, combinem uma etapa que o professor da disciplina queira conduzir na próxima aplicação, com o apoio de que precisar.",
  },


  evidencia: {
    resumo: 'Cinco relatos independentes dividiram o trabalho com pessoas que já atuavam na escola: colegas de Informática, monitores, técnicos ou equipe do AEE.',
    ressalva:
      'Este padrão depende de existir outra pessoa na escola, o que nem sempre acontece. Apenas C19 e C126 mostram dois professores da própria escola trabalhando juntos. O apoio dos pais com equipamentos e solda em C126 é citado à parte como adaptação. No C10 e no C110, quem conduziu foram pesquisadores, com apoio de profissionais da escola. O C64 mostra professores articuladores e monitores atuando juntos, mas não descreve como dividiram as tarefas nem envolve o professor de uma disciplina. Apoio vindo de fora da escola não foi contado. O C83 saiu da lista: o trecho encontrado mostra apenas uma sugestão pontual de um professor de Informática para resolver uma peça, e não uma aula dividida. Nenhum artigo mediu o efeito da parceria sobre a autonomia do professor.',
    itens: [
      {
        artigo: 'C19',
        oQueMostra: 'Professores de Matemática propunham os problemas, e os de Informática ajudavam a construir a solução no Scratch.',
        trecho: 'Os de Matemática propunham problemas de suas disciplinas e os de Informática participavam da elaboração de soluções, trabalhando colaborativamente na implementação no Scratch.',
        pagina: 7,
      },
      {
        artigo: 'C126',
        oQueMostra: 'A professora de Ciências e a do laboratório de informática acompanharam juntas o projeto dos alunos.',
        trecho: 'A professora de Ciências e a do laboratório de informática foram as duas pessoas principais em acompanhamento das ações desenvolvidas pelos alunos.',
        pagina: 1,
      },
      {
        artigo: 'C64',
        oQueMostra: 'Professores articuladores de tecnologia e monitores de Informática das escolas fizeram a atividade antes, para conduzi-la com os estudantes.',
        trecho: 'os respectivos professores e monitores realizaram as atividades previamente como forma de preparação para a condução dos trabalhos com os estudantes',
        pagina: 4,
      },
      {
        artigo: 'C110',
        oQueMostra: 'A oficina foi planejada com o apoio das especialistas do AEE da própria escola.',
        trecho: 'O planejamento da oficina foi realizado com o apoio de duas especialistas do AEE da escola parceira.',
        pagina: 3,
      },
      {
        artigo: 'C10',
        oQueMostra: 'Técnicos agrícolas que já atuavam nas escolas supriram o conhecimento que faltava ao grupo.',
        trecho: 'Essa necessidade foi sanada com a participação contínua dos técnicos agrícolas que já realizam atividades sistemáticas formalizadas nas escolas em foco.',
        pagina: 4,
      },
    ],
  },

  relacionados: [
    { id: 'P1', porque: 'A parceria ajuda a colocar a Computação dentro de uma aula que você já dá.' },
    { id: 'P2', porque: 'Uma aula com plano pronto é o melhor ponto de partida para a conversa com o colega e serve de apoio quando ele não está presente.' },
    { id: 'P15', porque: 'Na sala, alunos que terminam antes podem ajudar os colegas e aliviar o trabalho dos dois professores.' },
  ],
}
</script>

<script setup>
import PadraoTela from '../../components/PadraoTela.vue'
</script>

<template>
  <PadraoTela :padrao="padrao" />
</template>
