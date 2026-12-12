<script>
export const padrao = {
  id: 'P4',
  numero: 4,
  slug: 'aula-que-cabe',
  nome: 'Aula que cabe',
  fase: 'antes',
  icone: 'P4',
  resumo:
    'Planeje um único conceito por aula, reserve o tempo do fechamento e decida antes o que será cortado se atrasar. Serve para quando a aula acaba antes da atividade.',

  problema: {
    frase: 'A atividade não termina em uma aula, e a turma sai da sala sem chegar à conclusão.',
    explicacao:
      'Uma atividade de Pensamento Computacional costuma ter explicação, trabalho em grupo, teste e conversa final. No papel tudo parece caber, mas na sala há chamada, organização dos grupos, dúvidas e materiais para distribuir. Quando o tempo acaba, o que desaparece é o fechamento, que é justamente o momento em que os alunos ligam o que fizeram à ideia que deviam aprender. Sem ele, fica a lembrança de uma aula diferente, mas não o conceito. Na semana seguinte, retomar custa caro, e parte da turma já esqueceu ou faltou.',
    naSala: [
      'O sinal toca com os grupos ainda no meio da tarefa.',
      'Os grupos não chegam a mostrar o que fizeram.',
      'Na aula seguinte, o professor precisa recomeçar para que a turma lembre do que foi feito.',
    ],
  },

  forcas: [
    {
      titulo: 'A aula tem tamanho fixo',
      texto: 'O professor da turma não pode estender o horário. Um dos artigos aumentou o encontro de 60 para 90 minutos, mas essa saída não está disponível na grade comum.',
    },
    {
      titulo: 'Atividade prática costuma demorar mais que o previsto',
      texto: 'As duplas podem precisar de tempos diferentes para escrever e testar. Um fechamento com horário combinado reserva espaço para discutir o que aprenderam.',
    },
    {
      titulo: 'Cortar parece perder conteúdo',
      texto: 'O professor tende a manter tudo o que planejou. Porém, tentar fazer tudo normalmente faz perder a parte que dá sentido ao restante.',
    },
  ],

  solucao: {
    frase: 'Planeje um conceito por aula, reserve os minutos finais para o fechamento e escreva antes o que você corta se atrasar.',
    explicacao:
      'Um conceito por aula dá tempo para os alunos entenderem e tirarem dúvidas. Decidir o corte com antecedência evita tomar essa decisão no susto, com a turma agitada. A divisão de tempo sugerida aqui é um ponto de partida, não uma regra: em uma aula de 50 minutos, 5 de abertura, 10 de exemplo, 25 de atividade e 10 de fechamento. Se a sua turma precisar de outra divisão, ou se 5 minutos de fechamento bastarem, ajuste. O que não deve mudar é o fechamento acontecer. Se a atividade for maior que uma aula, divida-a em partes que tenham um fechamento próprio.',
  },

  analogia: {
    titulo: 'O plano de uma prova com tempo marcado',
    texto:
      'Quando um professor monta uma prova para 50 minutos, ele pensa no tempo que cada questão vai tomar e não coloca o dobro de questões esperando que a turma corra.\n\nEle também costuma orientar os alunos a não ficar presos em uma questão e deixar de fazer as outras.',
    ligacao: 'Planejar a aula pede o mesmo cuidado: calcular o tempo real de cada parte e proteger o que não pode ficar de fora, que aqui é o fechamento.',
  },

  passos: [
    {
      titulo: 'Escreva o único conceito da aula',
      texto: 'Complete a frase: "Ao final desta aula, a turma vai entender que...". Se precisar de duas frases, provavelmente são duas aulas.',
    },
    {
      titulo: 'Divida o tempo em blocos',
      texto: 'Separe abertura, exemplo, atividade e fechamento, e some o tempo para organizar os grupos. Sem essa conta, o plano sempre parece caber.',
    },
    {
      titulo: 'Marque o que será cortado',
      texto: 'Escreva no plano o que sai se atrasar, como o segundo exemplo ou a apresentação de todos os grupos. Assim, cortar vira uma decisão tomada com calma.',
    },
    {
      titulo: 'Teste o tempo antes, se puder',
      texto: 'Faça a atividade rapidamente com um colega para estimar a duração. Isso é opcional, mas ajuda muito na primeira vez.',
    },
    {
      titulo: 'Pare na hora do fechamento',
      texto: 'Quando chegar o horário marcado, interrompa a atividade, mesmo sem terminar, e faça o fechamento. Uma tarefa incompleta com a ideia entendida vale mais que uma tarefa pronta sem conclusão.',
    },
  ],

  exemplo: {
    titulo: 'Instruções em Língua Portuguesa',
    contexto: 'A professora de Língua Portuguesa do 7º ano vai trabalhar o texto instrucional e aproveitar para mostrar o que é um algoritmo.',
    materiais: 'Cartão de planejamento com quatro blocos e o campo "se atrasar, corto"',
    preparo: "Escreva no cartão a hora real de início do fechamento. Planeje um teste em duplas, uma revisão e, se sobrar tempo, um segundo teste.",
    comparacao: {
      fraca: {
        rotulo: 'Plano que tenta caber tudo',
        texto: 'Aula: texto instrucional, algoritmo, decomposição e condicionais. Explicar os quatro conceitos. Grupos escrevem uma receita, testam e reescrevem. Todos os grupos apresentam. Se der tempo, fazemos a conclusão.',
      },
      forte: {
        rotulo: 'Cartão com um conceito e um corte combinado',
        texto:
          'Conceito único: uma instrução precisa dizer tudo o que a pessoa deve fazer.\n\n1. Leio uma instrução incompleta de um manual.\n2. Resolvo um exemplo no quadro.\n3. Em duplas, escrevem como escovar os dentes, e outra dupla testa com gestos. As duplas revisam e fazem um segundo teste se houver tempo.\n4. Fechamento, em que cada dupla diz uma palavra que precisou mudar, e escrevemos no quadro a frase da aula.\n\nSe atrasar, corto: a segunda rodada de teste.\n\nNunca corto: o fechamento.',
      },
      porque:
        'A segunda versão é melhor porque traz um conceito em vez de quatro, põe as partes em ordem e define o que sai se o tempo apertar. O plano fraco coloca o fechamento depois do "se der tempo", e é exatamente assim que ele some.',
    },
    roteiro: [
      'Antes da aula, a professora preenche o cartão e cola no caderno.',
      'Ela escreve no canto do quadro o horário em que o fechamento começa.',
      'A primeira rodada de teste atrasa, e ela corta a segunda, como estava no cartão.',
      'No horário marcado, ela interrompe as duplas e faz o fechamento.',
      'A turma copia a frase da aula: "Uma instrução boa não deixa nada para adivinhar".',
    ],
    origem: 'Exemplo proposto pelo autor, não testado em sala. A ideia de uma atividade por aula vem de C160, os cortes vêm de C41, e o teste de tempo vem de C17.',
  },

  funcionou: {
    frase: 'Funcionou quando o fechamento acontece no tempo previsto e a turma consegue dizer, com as próprias palavras, o conceito da aula.',
    verificacao: {
      proponha: "Na hora marcada, peça que cada dupla mostre uma instrução que o colega interpretou de outro jeito e leia a versão corrigida.",
      procure: "O fechamento acontece no tempo combinado. A dupla aponta uma ambiguidade concreta, como “coloque um pouco de creme dental”, e diz como a correção orienta melhor quem executa.",
      ajuste: "Se a turma apenas repete a frase do quadro, mostre um passo vago e peça que o reescreva.",
    },
    sinais: [
      {
        observe: 'Veja se o fechamento começou no horário marcado.',
        significa: 'O plano coube, ou o corte combinado foi usado no momento certo.',
      },
      {
        observe: 'Antes de saírem, peça que dois alunos sorteados digam a ideia principal da aula.',
        significa: 'Se responderem com as próprias palavras, o fechamento cumpriu seu papel, e o conceito foi além da atividade.',
      },
      {
        observe: 'No início da aula seguinte, pergunte o que foi aprendido na anterior.',
        significa: 'Se a turma lembra sem que você repita a aula, o conceito ficou. Se não, ele não ficou claro no fechamento.',
      },
    ],
    alerta: "Se a ideia central ainda não aparecer nas respostas, retome uma instrução que a turma testou. Peça que uma dupla mostre o que mudou e explique como a alteração orienta quem vai executá-la.",
  },


  evidencia: {
    resumo: 'Oito relatos independentes cortaram conteúdo ou calibraram o tempo. Cinco cortaram e três mediram ou limitaram o tempo antes da aplicação.',
    ressalva:
      'Esta é a evidência mais fraca da coleção. Nos cinco casos de corte (C41, C22, C04, C114 e C121), o ajuste foi uma reação a um imprevisto, e não um planejamento feito com antecedência. A regra de reservar o fechamento, a divisão de tempo e o cartão com o campo de corte são propostas do autor, assim como a ideia de manter sempre o fechamento: no C41, por exemplo, o tempo acabou antes de os grupos apresentarem. C04 foi um curso extracurricular, o corte do C114 ocorreu em um piloto de um só dia, e C43 trata de um jogo usado como avaliação. O C110 fez o contrário, ao aumentar o tempo do encontro, algo que o professor regular não pode fazer. Nenhum artigo mediu o efeito de reservar o fechamento.',
    itens: [
      {
        artigo: 'C41',
        oQueMostra: 'As autoras cortaram exercícios do plano para caber no tempo que tinham.',
        trecho: 'Alguns ajustes foram feitos para se adequar ao tempo limitado, como cortar o segundo exercício na introdução a tecnologia',
        pagina: 8,
      },
      {
        artigo: 'C22',
        oQueMostra: 'A oficina na escola pública trabalhou um conteúdo menor porque havia menos tempo.',
        trecho: 'a oficina 2 trabalhou conceitos ainda mais introdutórios, em razão do tempo menor de disponibilidade da escola',
        pagina: 7,
      },
      {
        artigo: 'C04',
        oQueMostra: 'Um curso de cerca de 40 horas foi reduzido para 30 em Piritiba, por restrições de tempo e recursos.',
        trecho: 'Em Piritiba, devido a restrições de tempo e recursos, o curso teve duração de 30 horas',
        pagina: 4,
      },
      {
        artigo: 'C114',
        oQueMostra: 'Com pouco tempo, a equipe tirou uma etapa inteira da oficina para manter o principal.',
        trecho: 'o que levou à decisão de pular a etapa de montagem dos robôs e concentrar as atividades na programação e na demonstração prática',
        pagina: 3,
      },
      {
        artigo: 'C121',
        oQueMostra: 'As regras do jogo foram mudadas para caber no ambiente e no tempo disponível.',
        trecho: 'em decorrência do ambiente (virtual) e tempo disponível para execução',
        pagina: 18,
      },
      {
        artigo: 'C17',
        oQueMostra: 'Antes de usar as atividades, a equipe as testou para saber quanto tempo levavam.',
        trecho: 'foram selecionadas e testadas no grupo para avaliar o tempo necessário e as dificuldades',
        pagina: 5,
      },
      {
        artigo: 'C43',
        oQueMostra: 'O jogo foi desenhado para ser concluído dentro de um tempo fixo.',
        trecho: 'permitissem sua conclusão, pelos estudantes do ensino fundamental, dentro do limite de tempo de uma hora',
        pagina: 5,
      },
      {
        artigo: 'C160',
        oQueMostra: 'Cada encontro de 1 hora teve uma única atividade. O motivo, dado no fim da p. 7, foi deixar os alunos tirarem dúvidas.',
        trecho: 'foi aplicado uma atividade por aula. Foram realizados três encontros, com duração de 1 hora cada',
        pagina: 8,
      },
    ],
  },

  relacionados: [
    { id: 'P3', porque: 'Saber o nível da turma ajuda a escolher o único conceito que cabe na aula.' },
  ],
}
</script>

<script setup>
import PadraoTela from '../../components/PadraoTela.vue'
</script>

<template>
  <PadraoTela :padrao="padrao" />
</template>
