<script>
export const padrao = {
  id: 'P2',
  numero: 2,
  slug: 'aula-pronta-para-quem-nao-e-da-area',
  nome: 'Do roteiro ao teste',
  fase: 'antes',
  icone: 'P2',
  resumo:
    "Use um plano de aula completo e experimente a atividade antes de levá-la à turma. O roteiro ajuda a preparar a aula mesmo quando Pensamento Computacional é um tema novo na sua prática.",

  problema: {
    frase: "Preparar uma atividade de Pensamento Computacional exige tempo quando os materiais disponíveis trazem apenas orientações gerais.",
    explicacao:
      "Uma ideia de atividade ainda precisa virar um plano com objetivo, materiais, etapas e tempo para dúvidas. Quando a Computação é nova na prática do professor, experimentar a proposta também ajuda a identificar onde a turma pode precisar de apoio. Tudo isso precisa caber no tempo de planejamento.",
    naSala: [
      "O material sugere uma atividade, mas deixa em aberto como começar ou quais recursos separar.",
      "Durante a aula, surge uma pergunta que precisa de um teste ou de uma consulta antes de ser respondida.",
      "No meio da atividade, a turma pede uma explicação sobre uma etapa que o roteiro deixou em aberto.",
    ],
  },

  forcas: [
    {
      titulo: "A formação em Computação varia entre professores",
      texto: "Uma etapa nova pode exigir mais preparação que uma atividade já conhecida da própria disciplina.",
    },
    {
      titulo: 'Falta tempo para estudar',
      texto: 'Um curso longo ou a preparação de tudo do zero pesa demais. Em um dos relatos, a professora conta que preparar a proposta custou noites em claro e madrugadas de estudo.',
    },
    {
      titulo: "Experimentar a atividade também exige tempo",
      texto: 'Ler um plano dá uma ideia da aula, mas só fazer a atividade mostra onde ela complica. Por outro lado, esse ensaio também toma tempo, e por isso precisa ser curto.',
    },
  ],

  solucao: {
    frase: 'Trabalhe com um plano que diga o que fazer e o que falar, e faça a atividade você mesmo antes de aplicá-la.',
    explicacao:
      "Um plano completo explicita o objetivo, o material, a sequência da aula e formas de lidar com dúvidas. Use-o como ponto de partida e adapte as etapas às condições da turma. Se houver tempo, teste a atividade antes da aula, por conta própria ou com um colega. Uma dúvida que surgir durante a aula também pode virar um teste feito junto com os alunos.",
  },

  analogia: {
    titulo: 'A experiência de Ciências testada antes',
    texto:
      'Um professor de Ciências que vai fazer uma experiência nova com a turma costuma seguir um roteiro e testar antes, sozinho, no laboratório ou na cozinha de casa.\n\nEle não precisa ser pesquisador da área. Precisa apenas ter visto a experiência funcionar e saber em que momento ela pode dar errado.',
    ligacao: 'O padrão pede o mesmo: um roteiro completo e um teste curto, para que você entre na sala sabendo o que vai acontecer.',
  },

  passos: [
    {
      titulo: 'Escolha um plano completo',
      texto: 'Confira se ele traz objetivo, material, passos, tempo e como saber que funcionou. Se faltar um desses itens, complete antes de seguir, porque é justamente nesses pontos que a aula costuma travar.',
    },
    {
      titulo: 'Faça a atividade como se fosse aluno',
      texto: 'Reserve 15 minutos e faça a tarefa de verdade, sozinho ou com um colega. Olhar apenas não basta, porque a dificuldade só aparece quando se tenta.',
    },
    {
      titulo: 'Anote onde você travou',
      texto: 'Os lugares em que você hesitou costumam ser os mesmos em que a turma vai travar. Escreva neles o que dizer naquele momento.',
    },
    {
      titulo: 'Deixe o material separado na véspera',
      texto: 'Impressões, cartões e folhas prontos evitam perder o início da aula e reduzem a tensão do primeiro uso.',
    },
    {
      titulo: 'Combine uma resposta para o que não sabe',
      texto: 'Tenha pronta a frase: "Não sei, vamos testar para descobrir". Ela não diminui sua autoridade, porque testar é justamente o que a aula ensina.',
    },
  ],

  exemplo: {
    titulo: 'Plano de uma aula de Ciências sobre separação do lixo',
    contexto: 'A professora de Ciências do 6º ano quer dar sua primeira aula com algoritmos. Ela compara duas formas de escrever o plano e usa a segunda.',
    materiais: 'Plano de uma página, 12 cartões com tipos de resíduo e folhas para as instruções',
    preparo: "Prepare 12 cartões por grupo: 3 de papel, 3 de vidro, 3 de restos de comida, 2 de plástico e 1 de pilha. Combine o destino de cada tipo com a turma de acordo com a coleta local.",
    comparacao: {
      fraca: {
        rotulo: 'Plano que só indica o assunto',
        texto: 'Tema: algoritmos e meio ambiente.\n\nObjetivo: desenvolver o pensamento computacional.\n\nExplicar o que é algoritmo. Fazer atividade em grupos. Discutir com a turma.',
      },
      forte: {
        rotulo: 'Plano que dá para seguir',
        texto:
          'Objetivo: escrever instruções que outra pessoa siga sem perguntar nada.\n\nMaterial: 12 cartões por grupo (papel, vidro, resto de comida, pilha e outros) e uma folha.\n\n1. Pergunte como separamos o lixo em casa.\n2. Cada grupo escreve instruções para separar os cartões.\n3. Outro grupo segue as instruções ao pé da letra.\n4. Cada grupo diz qual instrução precisou mudar.\n\nSe travar: quando perguntarem se está certo, responda: \'Vamos testar. Peça ao colega que siga exatamente o que está escrito\'.\n\nFuncionou se: o outro grupo separou os cartões seguindo as regras escritas e indicou o destino da pilha, conforme o combinado.',
      },
      porque:
        "A segunda versão especifica os materiais, a sequência e o que observar no trabalho dos grupos. A primeira oferece um tema geral e deixa para o planejamento a tarefa de transformar a ideia em atividade.",
    },
    roteiro: [
      'Na véspera, a professora separa os cartões de um grupo e escreve instruções para separá-los.',
      'Ela pede a um colega que siga as instruções sem falar nada e anota onde ele hesitou.',
      'Ela percebe que a pilha não tem lugar nas suas instruções e acrescenta essa observação ao plano.',
      'Na aula, ela segue o plano e usa a frase preparada quando os alunos perguntam se está certo.',
      'Depois da aula, ela anota no próprio plano o que mudaria na próxima vez.',
    ],
    origem: 'Exemplo proposto pelo autor, não testado em sala. A estrutura do plano se inspira no livro do professor de C01 e no guia de C41, e o ensaio se inspira em C64.',
  },

  funcionou: {
    frase: "O plano ajudou quando o professor conseguiu conduzir a atividade com os apoios disponíveis e a turma avançou em direção ao objetivo proposto.",
    verificacao: {
      proponha: "Troque as instruções entre dois grupos e entregue o cartão da pilha junto dos demais. Peça ao grupo leitor que marque onde o texto indica o destino de cada cartão.",
      procure: "Outro grupo consegue classificar os cartões pelo texto recebido e identifica a pilha como caso de descarte separado. O grupo autor explica a regra que acrescentou após o teste.",
      ajuste: "Se a pilha for separada por conhecimento prévio, peça que o grupo escreva a regra no texto e teste novamente.",
    },
    sinais: [
      {
        observe: "Anote quais etapas do plano orientaram a aula e quais precisaram de adaptação.",
        significa: 'O plano e o ensaio deram segurança suficiente para conduzir a aula.',
      },
      {
        observe: 'Verifique se os alunos fizeram o que estava em "funcionou se", por exemplo, se um grupo seguiu as instruções do outro.',
        significa: "O teste entre grupos mostra se as instruções ficaram claras para quem as recebe.",
      },
      {
        observe: 'Compare os pontos onde a turma travou com os que você anotou no ensaio.',
        significa: 'Se coincidirem, o ensaio está cumprindo seu papel. Se não, reveja o que a turma já sabe, como em Começar do nível da turma.',
      },
      {
        observe: "Ao fim da aula, anote o que manteria e de que apoio precisaria numa próxima aplicação.",
        significa: "Esse registro ajuda a preparar uma nova aplicação nas condições da escola.",
      },
    ],
    alerta: "Se uma etapa ocupou mais tempo que o disponível ou a turma precisou de um apoio imprevisto, ajuste o roteiro antes de repetir a atividade.",
  },


  evidencia: {
    resumo: 'Dez relatos independentes usaram material pronto para orientar quem dá a aula, ou fizeram a atividade antes com os professores.',
    ressalva:
      'Os dois apoios quase nunca aparecem juntos: a combinação de plano pronto com ensaio é proposta do autor. Só C01, C02 e C121 mostram professor sem formação em Computação nessa situação, e no C121 a professora não recebeu nada pronto: construiu a proposta com mentoria, à custa de muito trabalho, e por isso "pronta" precisa ser literal. Em C41 e C109 quem conduziu foram as autoras e tutores de Computação, e no C07 o material foi usado na disciplina de Informática. O guia para professores do C41 era apenas um esboço. Saíram da lista dois casos da contagem inicial: C72, porque é um jogo aplicado pelos pesquisadores, sem plano e sem mostrar o professor conduzindo, e C126, porque o texto relata estudos com a equipe, e não que os professores tenham feito a atividade antes. Nenhum artigo mediu se o ensaio melhora a aula.',
    itens: [
      {
        artigo: 'C01',
        oQueMostra: 'O livro do professor traz cada aula em um plano detalhado. Também representa o C103, do mesmo grupo.',
        trecho: 'Cada aula é descrita através de um plano de aula detalhado, que serve para orientar e organizar o trabalho do professor',
        pagina: 6,
      },
      {
        artigo: 'C02',
        oQueMostra: 'Professoras de Língua Portuguesa usaram um guia pronto para conduzir as atividades.',
        trecho: 'Quarta HQ é um Guia de Atividades que foi utilizado pelos professores para direcionar o trabalho dos alunos',
        pagina: 4,
      },
      {
        artigo: 'C41',
        oQueMostra: 'Depois de validados com professores, os materiais, entre eles um plano de aula pronto, foram testados com turmas do Fundamental. A aula foi feita junto com uma educadora do colégio (p. 8).',
        trecho: 'Após a validação dos materiais, foram feitos alguns testes pilotos com estudantes do ensino fundamental',
        pagina: 7,
      },
      {
        artigo: 'C17',
        oQueMostra: 'Em um workshop, os próprios professores fizeram uma atividade desplugada: criar um algoritmo para montar um sanduíche.',
        trecho: 'os professores foram desafiados a criar um algoritmo para montar um sanduíche',
        pagina: 6,
      },
      {
        artigo: 'C07',
        oQueMostra: 'As aulas foram apoiadas em material pronto, um livro escolhido antes de começar.',
        trecho: 'foram selecionados e adotados como materiais para condução das aulas e atividades o livro',
        pagina: 5,
      },
      {
        artigo: 'C109',
        oQueMostra: 'Um programa municipal padronizou planos detalhados para todas as escolas. Quem usou foram tutores graduandos em Computação.',
        trecho: 'Os materiais didáticos foram padronizados para todas as escolas. O conjunto incluía plano de aula detalhado',
        pagina: 5,
      },
      {
        artigo: 'C64',
        oQueMostra: 'Professores e monitores fizeram a atividade antes de aplicá-la aos estudantes.',
        trecho: 'os respectivos professores e monitores realizaram as atividades previamente como forma de preparação',
        pagina: 4,
      },
      {
        artigo: 'C15',
        oQueMostra: 'Em uma formação, os professores viveram as atividades antes de preparar as próprias aulas.',
        trecho: 'foram propostos momentos de vivências colaborativas, envolvendo atividades utilizando programação plugada e desplugada',
        pagina: 5,
      },
      {
        artigo: 'C154',
        oQueMostra: 'A equipe às vezes executava a atividade com a direção e os professores antes de levá-la às alunas.',
        trecho: 'às vezes para executar as atividades previstas para ocorrer com as alunas junto à direção e ao corpo docente',
        pagina: 3,
      },
      {
        artigo: 'C121',
        oQueMostra: 'Antes de preparar suas aulas, os professores passaram por estudos e experimentações.',
        trecho: 'Após esta etapa de formação, com estudos, discussões e experimentações',
        pagina: 8,
      },
    ],
  },

  relacionados: [
    { id: 'P1', porque: 'Um plano pronto fica mais fácil de usar quando se apoia em um conteúdo que você já ensina.' },
    { id: 'P6', porque: 'Um colega da escola pode ensaiar a atividade com você e ajudar na primeira aula.' },
    { id: 'P14', porque: 'Perguntar em vez de responder ajuda quando surge uma dúvida que você não sabe resolver.' },
  ],
}
</script>

<script setup>
import PadraoTela from '../../components/PadraoTela.vue'
</script>

<template>
  <PadraoTela :padrao="padrao" />
</template>
