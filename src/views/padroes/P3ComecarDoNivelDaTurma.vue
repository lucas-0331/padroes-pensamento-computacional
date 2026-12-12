<script>
export const padrao = {
  id: 'P3',
  numero: 3,
  slug: 'comecar-do-nivel-da-turma',
  nome: 'Começar do nível da turma',
  fase: 'antes',
  icone: 'P3',
  resumo:
    'Faça uma sondagem curta antes de planejar e comece a atividade pelo que a turma consegue fazer, mesmo que isso signifique usar material de um ano anterior. Serve para quando o planejado para a série não combina com a turma real.',

  problema: {
    frase: "Uma mesma atividade pode exigir conhecimentos de leitura, cálculo ou orientação que os alunos estão construindo em ritmos diferentes.",
    explicacao:
      "Uma atividade de instruções de direção pode exigir que o aluno interprete o enunciado e distinga esquerda de direita. Em uma turma com repertórios variados, parte dos alunos pode precisar de apoio para começar, enquanto outros já estão prontos para um desafio maior.",
    naSala: [
      'Boa parte da turma não entende o enunciado e pede ajuda ao mesmo tempo.',
      "Durante a atividade, alguns alunos pedem que o professor mostre a diferença entre direita e esquerda antes de seguir.",
      'Alguns alunos terminam muito rápido, enquanto outros não conseguem nem começar.',
    ],
  },

  forcas: [
    {
      titulo: 'O currículo pede o conteúdo da série',
      texto: 'O professor tem um programa a cumprir e se preocupa em ficar atrás do que o ano exige.',
    },
    {
      titulo: 'Material de ano anterior pode parecer rebaixar a turma',
      texto: 'Usar uma atividade feita para alunos mais novos pode constranger o professor e os alunos, se isso for apresentado como um atraso.',
    },
    {
      titulo: 'Sondar também gasta tempo',
      texto: 'Uma avaliação longa consome a aula que faltaria para a própria atividade, e por isso a sondagem precisa ser curta e fácil de corrigir.',
    },
  ],

  solucao: {
    frase: 'Faça uma sondagem de cerca de 10 minutos antes de planejar e escolha o ponto de partida pelo resultado.',
    explicacao:
      'A sondagem mostra o que a turma consegue fazer de fato, e não o que o ano escolar supõe. Com esse dado, você mantém o objetivo da aula e ajusta o caminho: simplifica o enunciado, reduz a quantidade de passos ou usa um material pensado para alunos mais novos. Nada disso é obrigatório em toda aula. Se você já conhece bem a turma, sua observação do dia a dia pode substituir a sondagem. Também não é preciso dizer aos alunos que o material é de outro ano: o que importa é que a tarefa seja desafiadora para eles.',
  },

  analogia: {
    titulo: 'O ponto de partida no mapa',
    texto:
      'Para explicar um caminho a alguém, a primeira pergunta é "onde você está agora?".\n\nO destino pode ser o mesmo para todos, mas o trajeto muda conforme o lugar de onde a pessoa sai. Dar a rota a partir do lugar errado não ajuda, por mais correta que ela seja.',
    ligacao: 'A sondagem é essa pergunta. O objetivo da aula é o destino, e o resultado da sondagem define por onde a turma começa.',
  },

  passos: [
    {
      titulo: 'Aplique a sondagem antes de planejar',
      texto: 'Use cerca de 10 minutos de uma aula anterior à atividade. Se a sondagem vier no mesmo dia, sobra pouco tempo para ajustar qualquer coisa.',
    },
    {
      titulo: 'Conte quantos fizeram cada tarefa',
      texto: 'Não é preciso dar nota nem corrigir com detalhe. Basta anotar quantos alunos conseguiram fazer cada uma, porque você quer enxergar a turma, e não classificar os alunos.',
    },
    {
      titulo: 'Escolha o ponto de partida',
      texto: 'Comece pela tarefa que a maioria fez e avance para a seguinte. Assim, a turma começa acertando e encontra um desafio logo depois.',
    },
    {
      titulo: 'Mantenha o objetivo e ajuste o caminho',
      texto: 'Simplifique o enunciado, troque o exemplo ou use material de um ano anterior, sem mudar a ideia que os alunos devem aprender.',
    },
    {
      titulo: 'Prepare uma tarefa a mais',
      texto: 'Deixe uma versão mais difícil para quem terminar antes, para que esses alunos também avancem. Isso é opcional, mas evita dispersão.',
    },
  ],

  exemplo: {
    titulo: 'Sondagem antes de uma atividade de algoritmo',
    contexto: 'O professor de Matemática do 7º ano vai propor uma atividade de escrever passos. Na aula anterior, ele aplica uma sondagem em folha para decidir por onde começar.',
    materiais: 'Uma folha com as três tarefas, ou as tarefas escritas no quadro',
    preparo: "Deixe as três tarefas em uma folha e reserve espaço para anotar a contagem de acertos por tarefa. A resolução das duas primeiras está na sondagem interativa abaixo.",
    comparacao: {
      fraca: {
        rotulo: 'Sondagem sobre o que a turma ouviu falar',
        perguntas: ['Você sabe o que é algoritmo?', 'Você já programou um computador?'],
      },
      forte: {
        rotulo: 'Sondagem sobre o que a turma consegue fazer',
        tarefas: [
          {
            titulo: 'Siga os passos',
            enunciado: 'Comece no número 5, some 3, multiplique por 2 e tire 4.',
            etapas: ['Comece com 5', '+ 3', '× 2', '− 4'],
            pergunta: 'Em que número você chegou?',
            resolucao: { antes: '8 após somar, 16 após multiplicar e', resposta: '12', depois: 'após subtrair.' },
          },
          {
            titulo: 'Continue a sequência',
            sequencia: [2, 4, 8, 16],
            lacunas: ['Quinto número da sequência', 'Sexto número da sequência'],
            resolucao: { antes: 'Cada número dobra. Os próximos são', resposta: '32 e 64' },
          },
          {
            titulo: 'Escreva quatro passos',
            enunciado: 'Escreva instruções para que um colega prepare um copo de suco sem precisar perguntar nada.',
            passos: 4,
            observar: 'Peça a um colega que leia os passos na ordem apresentada. Veja se ele sabe o que usar e o que fazer em cada etapa.',
          },
        ],
      },
      porque:
        'A segunda versão é melhor para decidir por onde começar, porque mostra três habilidades em ordem crescente: seguir passos, perceber um padrão e escrever instruções. A primeira indica familiaridade com o assunto. A escolha da atividade pede observar o que o aluno consegue fazer.',
    },
    roteiro: [
      'Se a maioria errou a tarefa 1, comece com a turma seguindo passos em voz alta, e lendo o enunciado em conjunto.',
      'Se a maioria fez a tarefa 1, mas não a 2, comece com sequências e padrões antes de pedir instruções escritas.',
      'Se a maioria fez as duas, mas escreveu passos vagos na 3, siga para a atividade de escrever passos, com um exemplo resolvido no quadro.',
      'Se a maioria fez as três, vá direto à atividade prevista e proponha um desafio maior a quem terminar antes.',
    ],
    origem: 'Exemplo proposto pelo autor, não testado em sala. A resposta da tarefa 1 é 12, e a da tarefa 2 é 32 e 64. Os artigos C165, C166, C106 e C108 aplicaram diagnósticos antes das atividades, mas com perguntas diferentes destas.',
  },

  funcionou: {
    frase: 'Funcionou quando a maioria começa a tarefa sem ajuda, avança para a etapa seguinte e o objetivo da aula é alcançado.',
    verificacao: {
      proponha: "Depois de ajustar o ponto de partida, proponha: “Comece com 4, some 2, multiplique por 3 e tire 1. Em que número chegou?”. Se o ajuste foi em outra tarefa da sondagem, use uma nova tarefa daquele mesmo tipo.",
      procure: "Na tarefa de cálculo, o aluno chega a 17 e consegue mostrar os passos. Registre quantos resolvem a nova tarefa sem explicação adicional para decidir se vale avançar.",
      ajuste: "Se o cálculo trava por leitura do enunciado, leia em voz alta e observe novamente. Isso ajuda a distinguir a barreira de leitura da dificuldade de ordenar os passos.",
    },
    sinais: [
      {
        observe: 'Nos primeiros minutos, conte quantos alunos começam sem pedir explicação.',
        significa: 'Se a maioria começar sozinha, o ponto de partida está adequado. Se muitos pararem, ele ainda está alto.',
      },
      {
        observe: 'Veja se os alunos passam da primeira tarefa para a segunda, mais difícil.',
        significa: 'Isso mostra que o ponto de partida foi uma entrada, e não um rebaixamento: a turma continua avançando.',
      },
      {
        observe: 'Ao final, peça uma tarefa do mesmo tipo da que travaria antes, sem ajuda.',
        significa: 'Se a turma conseguir, o ajuste levou ao objetivo. Se não, o caminho ficou fácil, mas a aprendizagem não aconteceu.',
      },
    ],
    alerta: "Se a primeira tarefa ficar acessível para a turma, proponha um caso novo e observe quais apoios ainda são necessários.",
  },


  evidencia: {
    resumo: 'Dez relatos independentes ajustaram a atividade ao nível real da turma, seja com um diagnóstico antes, seja adaptando o que estava previsto.',
    ressalva:
      'Só C165, C166, C106, C117 e C108 sondaram a turma antes de planejar, e quase sempre por questionário de conhecimentos. A sondagem de três tarefas é proposta do autor. C41 e C155 usaram material feito para alunos mais novos sem relatar uma sondagem formal, e C22, C36 e C90 ajustaram o conteúdo ao perfil do grupo. No C22, a redução de conteúdo na escola pública foi atribuída ao pouco tempo disponível, além do perfil das participantes. Na maioria dos casos, a aula foi conduzida por pesquisadores ou licenciandos, não pelo professor da turma. Nenhum artigo comparou uma turma com sondagem a outra sem sondagem.',
    itens: [
      {
        artigo: 'C41',
        oQueMostra: 'As autoras usaram um plano feito para alunos mais novos, por causa da defasagem de aprendizagem.',
        trecho: 'Utilizamos este plano, mesmo sendo destinado a alunos mais jovens, por uma questão de defasagem de aprendizagem',
        pagina: 7,
      },
      {
        artigo: 'C22',
        oQueMostra: 'O material da oficina era atualizado conforme o tempo disponível e o perfil das participantes.',
        trecho: 'A cada nova oficina o material é atualizado com base no tempo disponível e no perfil das participantes',
        pagina: 6,
      },
      {
        artigo: 'C36',
        oQueMostra: 'Alunos surdos foram divididos em dois grupos por idade, nível linguístico e ano de escolaridade.',
        trecho: 'Os alunos foram divididos em dois grupos de acordo com a idade, nível linguístico e ano de escolaridade',
        pagina: 5,
      },
      {
        artigo: 'C90',
        oQueMostra: 'O professor mudou a condução em parte das turmas, ao ver que os alunos precisavam de um exemplo próximo para montar a própria sequência.',
        trecho: 'foi necessária a intervenção do professor por meio da apresentação de um projeto similar ao solicitado',
        pagina: 4,
      },
      {
        artigo: 'C165',
        oQueMostra: 'Antes de começar o projeto, a turma respondeu a um questionário sobre o que já sabia.',
        trecho: 'Antes da implementação do projeto, foi realizado a aplicação de um questionário fechado para identificar o nível de conhecimento dos alunos sobre a Computação',
        pagina: 4,
      },
      {
        artigo: 'C166',
        oQueMostra: 'As atividades foram criadas a partir do resultado do diagnóstico da turma.',
        trecho: 'Tendo o diagnóstico da turma que seria assistida pelo projeto foram elaboradas atividades que pudessem contribuir para dirimir as deficiências encontradas',
        pagina: 3,
      },
      {
        artigo: 'C106',
        oQueMostra: 'Um diagnóstico sobre a turma orientou o desenho da sequência de aulas.',
        trecho: 'um diagnóstico sobre familiaridade tecnológica, interesses e dificuldades relacionadas a raciocínio lógico e conceitos iniciais de programação, consolidando os elementos que embasaram o desenho da sequência didática',
        pagina: 6,
      },
      {
        artigo: 'C117',
        oQueMostra: 'A equipe mediu o letramento digital dos alunos para orientar o planejamento.',
        trecho: 'Para balizar o planejamento, mapeou-se o nível de letramento digital de 100 discentes',
        pagina: 3,
      },
      {
        artigo: 'C155',
        oQueMostra: 'As atividades usadas com as turmas do Fundamental e do Médio são propostas para crianças a partir de 4 anos. Na mesma página, a professora relata que precisou intervir constantemente.',
        trecho: 'As atividades desenvolvidas com os alunos do Ensino Fundamental e Ensino Médio são propostas para crianças a partir de 4 anos',
        pagina: 4,
      },
      {
        artigo: 'C108',
        oQueMostra: 'Como os alunos ainda não compreendiam os conceitos, eles foram explicados no início da primeira oficina. O diagnóstico que mostrou isso está na p. 11.',
        trecho: 'Como eles ainda não compreendiam claramente os conceitos de Pensamento Computacional ou de Computação Desplugada, foram explicitados os conceitos',
        pagina: 12,
      },
    ],
  },

  relacionados: [
    { id: 'P4', porque: 'Depois de saber por onde começar, é preciso caber nessa parte em uma aula.' },
    { id: 'P9', porque: "Mostrar um exemplo resolvido ajuda quando a tarefa exige um repertório que parte da turma ainda está construindo." },
    { id: 'P15', porque: 'Quem está à frente pode ajudar os colegas, em vez de ficar sem o que fazer.' },
  ],
}
</script>

<script setup>
import PadraoTela from '../../components/PadraoTela.vue'
</script>

<template>
  <PadraoTela :padrao="padrao" />
</template>
