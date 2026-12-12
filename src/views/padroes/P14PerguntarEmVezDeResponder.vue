<script>
export const padrao = {
  id: 'P14',
  numero: 14,
  slug: 'perguntar-em-vez-de-responder',
  nome: 'Perguntar em vez de responder',
  fase: 'durante',
  icone: 'P14',
  resumo:
    'Quando um aluno travar, responda primeiro com perguntas que o ajudem a olhar para o próprio trabalho. Você não precisa saber a resposta, e o aluno faz o raciocínio que a atividade deveria exercitar.',

  problema: {
    frase: "Quando vários alunos pedem ajuda ao mesmo tempo, pode sobrar pouco tempo para investigar com cada um o que aconteceu.",
    explicacao:
      "Com vários pedidos ao mesmo tempo, demonstrar a correção pode ser a forma mais rápida de retomar a atividade. Às vezes a aula segue antes que o aluno tenha oportunidade de comparar o resultado esperado com o que aconteceu. Em outras situações, falta uma informação sobre o próprio programa para que professor e aluno consigam localizar o problema.",
    naSala: [
      "Vários alunos pedem ajuda ao mesmo tempo e cada um está em uma etapa diferente.",
      'O professor pega o mouse ou o lápis do aluno para mostrar como faz.',
      "Um aluno pede ajuda sobre um bloco pouco familiar, e é preciso olhar o que ele faz antes de orientar o próximo teste.",
    ],
  },

  forcas: [
    {
      titulo: 'Dar a resposta é mais rápido',
      texto: 'Com 30 alunos e 50 minutos, resolver parece a melhor forma de fazer a aula andar. Perguntar leva mais tempo em cada atendimento, embora possa reduzir os pedidos seguintes.',
    },
    {
      titulo: 'O professor pode não saber a resposta',
      texto: "Uma dúvida pode exigir consulta ou um teste. Pedir que o aluno mostre o que esperava e o que aconteceu ajuda a decidir por onde investigar.",
    },
    {
      titulo: 'Só perguntar pode frustrar quem está perdido',
      texto: 'Quando falta uma informação, nenhuma pergunta resolve. O aluno que não conhece um bloco ou uma regra não vai descobri-la sozinho. O C164 chama de "linha tênue" a diferença entre explicar e fazer intervenções que levam o aluno a descobrir sozinho. Por isso, a dica continua sendo permitida.',
    },
  ],

  solucao: {
    frase: 'Antes de responder, faça perguntas sobre o que o aluno queria e o que aconteceu, e só depois, se ainda for preciso, dê uma dica.',
    explicacao:
      'Quatro perguntas servem para quase qualquer situação: o que você queria que acontecesse, o que aconteceu, em que passo ficou diferente e o que você vai testar. Elas funcionam porque fazem o aluno dizer o próprio plano, e muitas vezes ele percebe o erro enquanto fala. Isso não significa nunca responder. Se o aluno passou pelas perguntas e continua sem saída, dê uma dica pequena, ou apresente o bloco ou a regra que faltava. Essa é uma diferença importante: informar algo que o aluno não tinha como saber é ensinar, enquanto pegar o mouse e resolver tira dele a tarefa. Dúvidas sobre o funcionamento da sala, como salvar um arquivo ou entrar no sistema, podem ser respondidas direto. Se quase a turma inteira travar, pare e explique para todos.',
  },

  analogia: {
    titulo: 'A leitura de um texto difícil',
    texto:
      'Quando um aluno diz que não entendeu um texto ou um problema de Matemática, o professor raramente explica tudo de uma vez. Ele pergunta: "De quem o texto fala?", "O que o problema está pedindo?", "O que você já sabe?".\n\nMuitas vezes, o aluno resolve sozinho ao responder.',
    ligacao: 'Este padrão é a mesma atitude levada para a aula de Computação. Assim como essas perguntas não exigem que o aluno receba a resposta, elas também não exigem que o professor conheça programação: exigem apenas que ele olhe para o trabalho junto com o aluno.',
  },

  passos: [
    {
      titulo: 'Tire as mãos do trabalho',
      texto: 'Deixe o mouse, o teclado ou o lápis com o aluno. Se quiser apontar algo, aponte sem tocar. Esse gesto simples evita que você resolva sem perceber.',
    },
    {
      titulo: 'Pergunte: "O que você queria que acontecesse?"',
      texto: 'O aluno precisa dizer o objetivo. Às vezes, o problema é exatamente esse: ele não sabia o que a tarefa pedia.',
    },
    {
      titulo: 'Pergunte: "O que aconteceu?"',
      texto: 'Peça que ele descreva o que viu, sem interpretar. Comparar as duas respostas já mostra onde está a diferença.',
    },
    {
      titulo: 'Pergunte: "Em que passo ficou diferente?"',
      texto: 'Peça que siga o trabalho passo a passo, até achar o ponto em que o resultado mudou. Você não precisa saber o certo, apenas acompanhar o que ele mostra.',
    },
    {
      titulo: 'Pergunte: "O que você vai testar?"',
      texto: 'Deixe o aluno escolher uma mudança e diga que volta em seguida. Sair de perto é parte da ajuda, pois dá tempo para ele tentar.',
    },
    {
      titulo: 'Se ainda estiver travado, dê uma dica pequena',
      texto: 'Mostre onde procurar, sem dizer o que colocar. Exemplo: "Olhe a parte dos blocos de movimento". Se faltar um conhecimento novo, apresente-o com naturalidade. Se você não souber, diga "vamos descobrir" e testem juntos.',
    },
  ],

  exemplo: {
    titulo: 'O triângulo que não fecha no Scratch',
    contexto: 'Aula de Matemática do 7º ano, sobre ângulos. Os alunos programam o gato do Scratch para desenhar um triângulo de lados iguais. Uma dupla repete três vezes "mova 100 passos" e "gire 60 graus", e o desenho não fecha. A professora não programa no dia a dia e não sabe de imediato qual é o valor certo.',
    materiais: 'Computadores com Scratch e extensão Caneta, mais as quatro perguntas no quadro ou em cartões',
    preparo: "No Scratch, use a extensão Caneta. Ao clicar na bandeira, limpe o palco, vá ao centro, aponte para 90°, abaixe a caneta e repita três vezes: mova 100 passos e gire à direita 60°.",
    comparacao: {
      fraca: {
        rotulo: 'Resposta que resolve pelo aluno',
        texto: 'Aluno: "Professora, não deu certo".\nProfessora, pegando o mouse: "Deixa eu ver. Troca esse 60 por 120 que fecha. Pronto, agora faz o próximo."',
      },
      forte: {
        rotulo: 'Resposta que faz o aluno pensar',
        texto:
          'Aluno: "Professora, não deu certo".\nProfessora: "O que você queria que acontecesse?".\nAluno: "Um triângulo".\nProfessora: "E o que aconteceu?".\nAluno: "As linhas não se encontram, ficou aberto".\nProfessora: "Em qual passo começou a ficar diferente?".\nAluno: "Aqui, depois de girar, ele foi para o lado errado".\nProfessora: "O que você vai testar nesse giro?".\nAluno: "Vou aumentar o número e ver se ele vira mais".\nProfessora: "Combinado. Daqui a pouco volto para saber o que aconteceu."',
      },
      porque:
        'A segunda conversa é melhor porque o aluno localiza o problema e decide o próximo teste, e assim continua pensando sobre o ângulo, que é o conteúdo da aula. Note que a professora não precisou saber a resposta. Na primeira conversa, o desenho fecha, mas o aluno não sabe por que é 120, e o conteúdo da aula passou por ele sem ser aprendido.',
    },
    roteiro: [
      'Antes da aula, escreva as quatro perguntas no quadro ou em um cartão.',
      'Quando um aluno chamar, vá até ele, mas não toque no mouse.',
      'Faça as perguntas, uma de cada vez, e espere a resposta.',
      'Quando o aluno disser o que vai testar, diga que volta logo e atenda outro aluno.',
      'Volte, pergunte o que aconteceu e, se ele continuar travado, dê uma dica: "Quando o gato anda e gira, qual ângulo ele percorre por fora do triângulo?".',
    ],
    origem: 'Exemplo proposto pelo autor, ainda não testado em sala. As quatro perguntas foram redigidas pelo autor, a partir da mediação relatada no C164, no C169, no C81 e no C121. A situação do triângulo e a conversa são exemplos criados para esta tela.',
  },

  funcionou: {
    frase: 'Funcionou quando o aluno encontra o problema no próprio trabalho e explica o que mudou, sem que o professor tenha tocado na atividade.',
    verificacao: {
      proponha: "Ao voltar à dupla, peça que mostre a mudança feita e explique por que ela fechou o triângulo. Peça que compare o giro do personagem com o ângulo dentro da figura.",
      procure: "A dupla muda o giro para 120° e explica que o personagem vira pelo ângulo externo. O ângulo interno de 60° e o giro de 120° somam 180°.",
      ajuste: "Se a dupla acertar por tentativa, dê uma pista com papel ou gestos e peça que mostre qual ângulo mediu.",
    },
    sinais: [
      {
        observe: 'Veja se o aluno passa a descrever o problema ao chamar, em vez de dizer só "não funciona".',
        significa: 'Ele aprendeu a observar o que aconteceu, que é o primeiro passo para resolver.',
      },
      {
        observe: 'Depois de um atendimento, pergunte o que estava errado e por que a mudança resolveu.',
        significa: 'Se ele explicar com as próprias palavras, houve compreensão, e não apenas uma tentativa que deu certo.',
      },
      {
        observe: 'Com o passar das aulas, repare se os alunos fazem as mesmas perguntas uns aos outros.',
        significa: 'A turma incorporou o jeito de investigar e depende menos do professor.',
      },
      {
        observe: 'Veja se a mesma dúvida volta a aparecer com o mesmo aluno.',
        significa: 'Se não volta, a conversa resolveu a dúvida. Se volta, provavelmente faltava uma informação, e vale explicar.',
      },
    ],
    alerta: "Se o aluno estiver frustrado ou os testes já não trouxerem informação nova, ofereça uma pista ou mostre o recurso que falta. Depois, deixe espaço para que ele teste a mudança.",
  },


  evidencia: {
    resumo: 'Quatro relatos independentes mostram o mediador usando perguntas para ajudar o aluno a avançar, em vez de dar a resposta.',
    ressalva:
      'Em quase todos os casos, o mediador foi pesquisador, com grupos pequenos. Falta mostrar que um professor sem formação na área consegue fazer o mesmo em uma turma comum. A exceção é o C121, em que a professora de Língua Portuguesa da própria turma planejou essa estratégia e declarou ter usado problematizações durante toda a aplicação, mas com mentoria de um projeto de pesquisa. O trecho do C121 mostra o planejamento. O C81 foi agrupado com C146 na contagem por precaução, pois os relatos descrevem oficinas semelhantes. Nem sempre perguntar bastou: no C169, o comando "espere", que faltava, foi apresentado a uma das duplas. C168 e C106, listados entre os candidatos, foram retirados: neles há perguntas feitas aos alunos antes de programar, mas nenhum trecho mostra uma dúvida devolvida com outra pergunta, e o C106 descreve orientação passo a passo. As quatro perguntas são redação do autor. Nenhum artigo mediu o efeito dessa prática.',
    itens: [
      {
        artigo: 'C164',
        oQueMostra: 'Diante das dúvidas, o mediador pediu que os alunos explicassem suas ideias, ajudando sem resolver por eles.',
        trecho: 'sugerimos que expressassem suas ideias em palavras ou até mesmo apontando para a tela. Dessa forma, foi possível atuar de uma maneira que os ajudasse sem resolver o problema em seu lugar',
        pagina: 8,
      },
      {
        artigo: 'C169',
        oQueMostra: 'Ao ser questionada sobre o que viu, a dupla identificou sozinha o motivo do comportamento do personagem.',
        trecho: 'Questionados sobre o porquê o personagem teve aquele comportamento, a dupla imediatamente identificou que a sequência de comandos pedia',
        pagina: 9,
      },
      {
        artigo: 'C81',
        oQueMostra: 'Quando o aluno não sabia qual bloco escolher, a pesquisadora perguntou o que ele queria dizer com o código.',
        trecho: 'não demonstrou clareza acerca de qual bloco deveria selecionar para acionar o botão e o servomotor. Ao ser questionado pela pesquisadora sobre o que queria dizer com o código',
        pagina: 9,
      },
      {
        artigo: 'C121',
        oQueMostra: 'A professora de Língua Portuguesa planejou responder às dúvidas da turma com novas perguntas.',
        trecho: 'a professora definiu a apresentação de questões, de acordo com a sua proposta metodológica problematizadora, em vez de responder as dúvidas prontamente',
        pagina: 10,
      },
    ],
  },

  relacionados: [
    { id: 'P2', porque: 'O material preparado pode já trazer as perguntas, e isso dá segurança a quem não é da área.' },
    { id: 'P15', porque: 'O colega ajudante pode usar as mesmas perguntas, para ajudar sem fazer pelo outro.' },
  ],
}
</script>

<script setup>
import PadraoTela from '../../components/PadraoTela.vue'
</script>

<template>
  <PadraoTela :padrao="padrao" />
</template>
