<script>
export const padrao = {
  id: 'P10',
  numero: 10,
  slug: 'algoritmo-antes-da-maquina',
  nome: 'Algoritmo antes da máquina',
  fase: 'durante',
  icone: 'P10',
  resumo:
    'Peça à turma que escreva os passos de uma tarefa familiar e que outra pessoa siga apenas o que está no papel. Ao comparar o resultado com o esperado, os alunos descobrem quais detalhes deixaram implícitos. Esse teste prepara a passagem das instruções em papel para o código.',

  problema: {
    frase: 'O aluno sabe seguir instruções, mas não consegue escrever uma sequência que outra pessoa execute sem perguntar nada.',
    explicacao:
      "No dia a dia, quem ouve uma instrução costuma completar detalhes com o que já conhece. O computador executa os comandos que recebeu. Na tela, um programa pode começar a funcionar após algumas mudanças, e ainda pode faltar uma explicação de qual comando fez diferença. Registrar e testar passos em papel ajuda a tornar essas decisões visíveis.",
    naSala: [
      'O aluno escreve "vai até lá" ou "faz aquilo" e se surpreende quando alguém não entende.',
      "Após trocar alguns blocos, o personagem se move. Quando a turma compara as versões, ainda há dúvidas sobre qual comando mudou o movimento.",
      'O programa funciona, mas o aluno não consegue dizer o que cada parte faz.',
    ],
  },

  forcas: [
    {
      titulo: 'Na tela, é possível acertar sem entender',
      texto: 'Tentar e arrastar blocos às vezes resolve a tarefa. Isso esconde se o aluno realmente pensou na sequência de passos.',
    },
    {
      titulo: 'Quem conhece a tarefa completa os passos que faltam',
      texto: 'Em uma tarefa familiar, é comum inferir detalhes que não estão escritos. Por isso, uma sequência pode parecer clara para quem já sabe o que fazer e deixar dúvidas para quem a executa pela primeira vez.',
    },
  ],

  solucao: {
    frase: 'Peça a sequência por escrito e execute ao pé da letra o que está no papel, inclusive os erros, antes de ir para a tela.',
    explicacao:
      'Seguir a instrução literalmente é o coração da atividade: quando o resultado sai errado, o próprio aluno vê que faltou um passo ou que a ordem estava trocada, e entende por que o computador precisa de instruções completas. Essa pessoa que executa pode ser você ou um colega. Depois, a turma corrige o texto e testa de novo. Ao escrever, testar e revisar as instruções no papel, a turma pratica a construção de um algoritmo. Se houver oportunidade de programar, os alunos podem representar a mesma solução em código e observar como ela se comporta em outros casos.',
  },

  analogia: {
    titulo: 'A receita de bolo',
    texto: 'Imagine que você vai passar uma receita a alguém que nunca fez aquele bolo. Quem já fez a receita pode saber de cor quantos ovos usar e como batê-los.\n\nQuem recebe as instruções pela primeira vez precisa encontrar esses detalhes no texto. Veja como muda um único passo quando a quantidade, a ordem e o tempo aparecem.',
    demonstracao: [
      { rotulo: 'Uma instrução que deixa dúvidas', texto: 'Bata os ovos.' },
      { rotulo: 'O mesmo passo, com mais precisão', texto: 'Quebre três ovos numa tigela, descarte as cascas e bata com um garfo por dois minutos.' },
    ],
    ligacao: 'Ao escrever um algoritmo, fazemos uma escolha parecida com a de quem escreve a receita. Decidimos quais passos precisam estar explícitos para que outra pessoa, ou um programa, possa executá-los.',
  },

  passos: [
    {
      titulo: 'Escolha uma tarefa simples e conhecida',
      texto: 'Escolha uma tarefa familiar, como escovar os dentes. A turma já conhece a rotina e pode se concentrar em escrever instruções que outra pessoa consiga seguir.',
    },
    {
      titulo: 'Peça as instruções por escrito',
      texto: 'Os grupos escrevem o passo a passo sem conversar com quem vai executar. Assim, o texto precisa funcionar sozinho, como acontece com um programa.',
    },
    {
      titulo: 'Execute exatamente o que está escrito',
      texto: 'Você ou um colega fazem o papel do computador e não completam nada. Se o texto diz "pegue o pão", mas não diz para abrir o pacote, pare ali. O erro precisa aparecer, porque é ele que ensina.',
    },
    {
      titulo: 'Deixe a turma achar o que faltou',
      texto: 'Pergunte onde a execução parou e por quê. Evite dar a resposta, para que o grupo perceba sozinho o que precisa mudar.',
    },
    {
      titulo: 'Corrija e teste de novo',
      texto: 'O grupo reescreve e testa outra vez. A segunda tentativa mostra que melhorar o algoritmo faz o resultado melhorar.',
    },
    {
      titulo: 'Se houver máquina, leve a ideia para a tela',
      texto: 'Na aula seguinte, peça o mesmo tipo de sequência no Scratch ou em outra ferramenta de blocos. Esta etapa é opcional. Sem computadores, a atividade continua valendo.',
    },
  ],

  exemplo: {
    titulo: 'Da receita de bolo às instruções para escovar os dentes',
    contexto: 'Em uma aula de Língua Portuguesa sobre textos instrucionais, a turma compara duas versões de uma receita para perceber quais informações ajudam o leitor a agir. Em seguida, aplica a mesma ideia ao escrever, testar e revisar instruções para escovar os dentes.',
    materiais: 'As duas receitas no quadro ou impressas, papel e lápis',
    preparo: "Leve as duas receitas ao quadro. Para o teste das instruções de escovação, combine que a turma vai simular as ações por gestos ou indicar cada passo no papel.",
    comparacao: {
      fraca: {
        rotulo: 'Receita pouco detalhada',
        texto: 'Bolo simples. Misture os ovos, o açúcar, o leite, o óleo e a farinha. Bata bem. Coloque o fermento. Ponha na forma e leve ao forno até ficar pronto.',
      },
      forte: {
        rotulo: 'Receita detalhada',
        texto:
          'Bolo simples.\n\nIngredientes: 3 ovos, 2 xícaras de açúcar, 1 xícara de leite, meia xícara de óleo, 3 xícaras de farinha de trigo, 1 colher de sopa de fermento em pó, 1 colher de chá de manteiga.\n\nPreparo:\n\n1. Ligue o forno a 180 graus.\n2. Passe a manteiga por dentro de uma forma redonda de 24 cm.\n3. Quebre os ovos em uma tigela grande e jogue as cascas fora.\n4. Acrescente o açúcar, o leite e o óleo.\n5. Mexa com uma colher por 2 minutos.\n6. Acrescente a farinha, uma xícara por vez, mexendo após cada uma.\n7. Repita a mistura até não haver bolinhas de farinha.\n8. Acrescente o fermento e mexa por 10 segundos.\n9. Despeje a massa na forma.\n10. Abra o forno, coloque a forma na grade do meio e feche a porta.\n11. Espere 40 minutos.\n12. Espete um palito no centro do bolo.\n13. Se o palito sair limpo, retire a forma do forno com uma luva e desligue o forno.\n14. Se sair com massa, espere mais 5 minutos e volte ao passo 12.',
      },
      porque:
        'A segunda receita funciona porque não depende do que o cozinheiro já sabe. Ela diz a quantidade de cada ingrediente, a ordem de cada ação, a temperatura e o tempo. A primeira deixa perguntas sem resposta: quantos ovos? Com casca? Bater por quanto tempo? Qual temperatura? O que significa "pronto"? Quem sabe cozinhar responde sozinho, mas o cozinheiro imaginário fica parado ou erra. A segunda ainda traz dois recursos que os programas usam: uma decisão (se o palito sair limpo) e uma repetição (volte ao passo 12), que informam quando parar.',
    },
    roteiro: [
      'A professora lê a primeira receita e pergunta: "Quem nunca cozinhou conseguiria fazer este bolo?".',
      'Os alunos circulam cada ponto em que o cozinheiro ficaria com dúvida.',
      'A turma lê a segunda receita e compara, verificando se cada dúvida foi respondida.',
      'A professora explica: "Um algoritmo descreve uma sequência de instruções claras para resolver uma tarefa. Alguns passos podem depender de condições ou ser repetidos".',
      'Em grupo, os alunos escrevem os passos para escovar os dentes, desde separar os materiais até terminar a tarefa.',
      'Outro grupo simula a escovação seguindo apenas o que está escrito. Se o texto disser “coloque a pasta”, por exemplo, o grupo leitor marca onde faltou dizer em que lugar colocá-la. Os autores revisam e entregam a nova versão para outro teste.',
    ],
    origem: 'A receita e a tarefa de escrever instruções de escovação são propostas do autor. Os estudos C146 e C110 relatam instruções para preparar um sanduíche, e C22 descreve instruções para desenhar um coração.',
  },

  funcionou: {
    frase: 'Funcionou quando o aluno escreve, sozinho, instruções que outra pessoa consegue seguir sem interpretar nem perguntar.',
    verificacao: {
      proponha: "Entregue a instrução revisada a quem não ajudou a escrevê-la. Peça que execute em ordem, marcando onde precisou escolher algo que o texto deixou em aberto.",
      procure: "O leitor consegue simular a sequência na ordem prevista. A turma aponta uma mudança concreta, como trocar “coloque a pasta” por “coloque a pasta nas cerdas da escova”.",
      ajuste: "Se o leitor fizer um gesto por hábito, peça que mostre onde a ação está escrita. Se faltar essa instrução, peça aos autores que a acrescentem e teste a nova versão.",
    },
    sinais: [
      {
        observe: 'Compare a primeira e a segunda versão do texto do grupo.',
        significa: 'Se a segunda tem passos mais precisos e na ordem certa, o grupo entendeu o que faltava. Se mudou pouco, ele apenas corrigiu o erro apontado.',
      },
      {
        observe: 'Dê o texto a quem não participou da escrita e observe se essa pessoa pergunta algo.',
        significa: 'Quando a pessoa consegue seguir o texto e chegar ao resultado, a turma tem um sinal de que as instruções ficaram mais precisas.',
      },
      {
        observe: 'Proponha uma tarefa nova, como explicar o caminho da sala até o portão.',
        significa: 'Se o aluno já escreve com detalhes desde o início, a ideia passou para outra situação. Se volta a escrever de forma vaga, ainda falta prática.',
      },
      {
        observe: 'Pergunte: "Por que o computador não entenderia \'faça aquilo\'?".',
        significa: 'Uma resposta como "porque ele só faz o que está escrito" mostra que o aluno entendeu a ideia central.',
      },
    ],
    alerta: 'Compare os textos antes e depois do teste. Peça que a turma indique uma mudança e explique como ela ajuda o leitor a executar a tarefa.',
  },


  evidencia: {
    resumo: 'Oito relatos independentes trabalharam o conceito no papel, no corpo ou com instruções faladas antes de usar o computador, ou junto com ele.',
    ressalva:
      'Evidência aqui significa que a prática foi relatada, e não que ela seja eficaz. O C106 traz um contraponto: o grupo que trabalhou sem máquina não evoluiu no teste, embora esses dados sejam inconsistentes dentro do próprio artigo. O C124 saiu da lista: lá, o papel foi usado como teste e não como ensino, e os estudantes tiveram desempenho melhor no ambiente digital, com retorno imediato do erro. Esse resultado reforça que a tela continua útil depois do papel. No C90, a atividade sem computador apareceu como apoio entre etapas com Scratch. No C161, a escolha foi motivada pela falta de equipamentos. A analogia da receita é proposta do autor, embora o C36 também tenha usado a receita em uma atividade. Os relatos foram conduzidos, na maior parte, por pesquisadores ou estudantes de graduação.',
    itens: [
      {
        artigo: 'C22',
        oQueMostra: 'Depois de dar instruções para a tutora desenhar um coração, as meninas concluíram que precisavam ser específicas.',
        trecho: 'Em ambas as oficinas, as meninas concluíram que precisavam ser específicas em suas instruções, do contrário as instruções não seriam reconhecidas pelo computador.',
        pagina: 8,
      },
      {
        artigo: 'C146',
        oQueMostra: 'Antes do kit de robótica, os grupos escreveram os passos de tarefas simples, como preparar um sanduíche. O C81 relata uma oficina semelhante e foi agrupado com C146 na contagem por precaução.',
        trecho: 'organizaram passos para a realização de atividades simples, registrando-os em um fórum no AVA do curso. As atividades para as quais os grupos deveriam planejar ações eram: preparar um sanduíche',
        pagina: 6,
      },
      {
        artigo: 'C06',
        oQueMostra: 'A primeira atividade sem computador do curso foi a de simular um robô.',
        trecho: 'A primeira atividade de Computação Desplugada ministrada no curso foi ”Simulando um robô”',
        pagina: 4,
      },
      {
        artigo: 'C90',
        oQueMostra: 'Ao ver colegas executando instruções de dança, os alunos entenderam por que o personagem do Scratch não fazia o que queriam.',
        trecho: 'Ao identificar que as instruções descritas não eram suficientes para que os executores da dança conseguissem realiza-la da maneira idealizada, os estudantes conseguiram identificar também os motivos pelos quais, na atividade anterior, o personagem utilizado não efetuava a ação idealizada.',
        pagina: 4,
      },
      {
        artigo: 'C161',
        oQueMostra: 'O projeto começou sem computador porque a escola tinha poucos equipamentos, e só depois passou ao Scratch.',
        trecho: 'Inicialmente, o projeto foi orientado através da metodologia envolvendo a Computação Desplugada pois os recursos físicos, como computadores e tablets, eram bastante limitados.',
        pagina: 4,
      },
      {
        artigo: 'C165',
        oQueMostra: 'A turma montou a sequência com blocos de E.V.A. e só depois testou no notebook.',
        trecho: 'após tentar construir de forma lúdica, os alunos deveriam tentar construir no notebook disponibilizado',
        pagina: 6,
      },
      {
        artigo: 'C149',
        oQueMostra: 'A construção com régua e compasso serviu de preparação para o projeto no Scratch.',
        trecho: 'O desenvolvimento dessa atividade representou uma antecipação do projeto final construído no Scratch',
        pagina: 5,
      },
      {
        artigo: 'C110',
        oQueMostra: 'A oficina partiu de atividades sem computador para só depois chegar à plataforma de programação.',
        trecho: 'partindo de atividades desplugadas para introdução de conceitos de PC, avançando para a exploração da plataforma',
        pagina: 4,
      },
    ],
  },

  relacionados: [
    { id: 'P5', porque: 'Quando não há máquinas, este padrão ajuda a montar a versão da aula que funciona sem computador.' },
    { id: 'P9', porque: 'Mostrar uma receita ou um exemplo resolvido ajuda a turma a entender o que se espera de um bom passo a passo.' },
  ],
}
</script>

<script setup>
import PadraoTela from '../../components/PadraoTela.vue'
</script>

<template>
  <PadraoTela :padrao="padrao" />
</template>
