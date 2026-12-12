<script>
export const padrao = {
  id: 'P9',
  numero: 9,
  slug: 'mostrar-antes-de-pedir',
  nome: 'Resolva em voz alta',
  fase: 'durante',
  icone: 'P9',
  resumo:
    'Ao resolver um caso com a turma, diga o que observou, por que escolheu cada passo e como conferiu o resultado. Depois, proponha um caso parecido com uma mudança e peça que os alunos expliquem o que precisaram ajustar.',

  problema: {
    frase: "Em uma tarefa nova, vários alunos pedem a mesma orientação sobre como começar.",
    explicacao:
      "Uma atividade nova pode introduzir, ao mesmo tempo, palavras, procedimentos e um tipo de resposta que a turma ainda não conhece. As regras podem estar no enunciado sem que fique claro como dar o primeiro passo. Na prática, essa dúvida pode voltar em vários grupos ao mesmo tempo.",
    naSala: [
      'Logo após o enunciado, várias mãos se levantam com a mesma pergunta.',
      'Os alunos dizem "não entendi nada" antes de tentar.',
      'A explicação inicial toma boa parte da aula e sobra pouco tempo para a prática.',
    ],
  },

  forcas: [
    {
      titulo: 'Sem exemplo, o aluno não sabe o que se espera',
      texto: 'Uma descrição em palavras nem sempre basta para quem nunca viu aquele tipo de tarefa. Ver um caso pronto mostra o caminho e o resultado.',
    },
    {
      titulo: 'Exemplo demais vira cópia',
      texto: 'Se o caso seguinte for igual ao exemplo, o aluno troca apenas os números e não precisa pensar. Por isso, a tarefa precisa ter uma mudança real.',
    },
    {
      titulo: 'O tempo da demonstração é limitado',
      texto: 'A demonstração precisa ser curta, para sobrar aula para a prática. Um caso bem escolhido é melhor do que vários casos resolvidos às pressas.',
    },
  ],

  solucao: {
    frase: 'Resolva um caso inteiro na frente da turma, dizendo o que está pensando, e depois proponha um caso parecido, com uma mudança.',
    explicacao:
      'Falar o raciocínio em voz alta é a parte mais importante, porque o aluno vê as decisões, e não só o resultado no quadro. Depois da demonstração, faça um segundo caso com a turma e deixe o terceiro para as duplas: assim, a ajuda diminui aos poucos. A mudança no caso final faz o aluno pensar, em vez de copiar. A demonstração pode ser feita no quadro, com um vídeo curto ou com um projeto pronto, conforme a estrutura da escola. Não é preciso fazer os três momentos em toda aula. Quando a turma já conhece o tipo de tarefa, um exemplo rápido é suficiente, e pode nem ser necessário.',
  },

  analogia: {
    titulo: 'O primeiro exercício resolvido no quadro',
    texto:
      'Quando apresenta um conteúdo novo, como a regra de três, o professor de Matemática dificilmente pede a lista de exercícios logo de início.\n\nEle resolve um problema no quadro, comenta cada passo e só depois passa outros, com valores e situações diferentes.',
    ligacao: 'Este padrão pede a mesma coisa para a Computação: a turma precisa ver alguém resolvendo uma vez antes de tentar, porque ver o raciocínio é o que mostra por onde começar.',
  },

  passos: [
    {
      titulo: 'Escolha um caso curto e completo',
      texto: 'Prepare um exemplo que possa ser resolvido do começo ao fim em poucos minutos. Ele precisa mostrar todos os passos que você vai pedir depois.',
    },
    {
      titulo: 'Pense em voz alta',
      texto: 'Enquanto resolve, diga o que está pensando: "Primeiro vou olhar o que mudou de um número para o outro". Isso mostra ao aluno como começar, que é justamente o que ele não sabe.',
    },
    {
      titulo: 'Faça um segundo caso com a turma',
      texto: 'Agora quem decide cada passo são os alunos, e você apenas escreve e pergunta. Assim, você percebe se a ideia foi compreendida antes de soltar a turma.',
    },
    {
      titulo: 'Passe um caso com uma mudança',
      texto: 'As duplas resolvem um caso parecido, mas com uma diferença que exija pensar. Se fosse idêntico ao exemplo, bastaria copiar.',
    },
    {
      titulo: 'Compare as soluções',
      texto: 'Peça que duas ou três duplas expliquem como fizeram. Soluções diferentes mostram que o exemplo foi um ponto de partida, e não um modelo a repetir.',
    },
  ],

  exemplo: {
    titulo: 'Encontrar a regra de uma sequência',
    contexto: 'A professora de Matemática do 6º ano quer trabalhar reconhecimento de padrões, uma habilidade do Pensamento Computacional, usando sequências numéricas. A turma nunca fez esse tipo de atividade, e ela já percebeu que os alunos têm dificuldade para começar tarefas novas.',
    materiais: 'Quadro e caderno',
    preparo: "Deixe no quadro as três sequências do exemplo. Reserve uma quarta, 3, 6, 12, 24, para uma tentativa individual.",
    comparacao: {
      fraca: {
        rotulo: 'Explicar a regra e passar a tarefa',
        texto: 'Hoje vamos estudar reconhecimento de padrões. Padrão é uma regularidade que se repete. Quem encontra o padrão consegue prever o que vem depois. Agora abram o caderno e descubram a regra destas cinco sequências.',
      },
      forte: {
        rotulo: 'Resolver em voz alta e passar um caso com mudança',
        texto:
          'Vou fazer uma para vocês verem. A sequência é 3, 7, 11, 15.\n\nPrimeiro, olho o que muda de um número para o outro. De 3 para 7, somei 4. De 7 para 11, também somei 4. Antes de confiar, confiro o último: de 11 para 15, somei 4 de novo. Então a regra é somar 4, e, mantendo essa regra, o próximo número é 19.\n\nAgora vocês me dizem o que fazer: 5, 8, 11, 14. [A turma responde, e a professora escreve.]\n\nAgora, em dupla, façam esta: 2, 4, 8, 16. Cuidado: ela parece a primeira, mas tem algo diferente.',
      },
      porque:
        'A segunda versão é melhor porque mostra como começar: olhar a diferença entre dois números e conferir no restante da sequência. O último caso não se resolve copiando, porque a regra proposta agora é multiplicar por 2, e o aluno precisa perceber que a soma não funciona. Na primeira versão, o aluno recebe uma definição, mas não sabe qual é a primeira coisa a fazer.',
    },
    roteiro: [
      'A professora resolve 3, 7, 11, 15 no quadro, dizendo cada pensamento em voz alta.',
      'A turma comanda a resolução de 5, 8, 11, 14, e ela apenas escreve.',
      'As duplas resolvem 2, 4, 8, 16 e escrevem a regra com as próprias palavras.',
      'Duas duplas contam o que perceberam, em especial o momento em que a soma deixou de funcionar.',
      'A professora conclui: "Procurar o que se repete nos ajuda a prever o próximo passo. Na Computação, isso se chama reconhecer padrões".',
    ],
    origem: 'Exemplo e passos propostos pelo autor. A sequência de resolver um caso e depois passar exercícios aparece no C03, mas o caso acima não vem de nenhum artigo.',
  },

  funcionou: {
    frase: 'Funcionou quando a turma começa sozinha e resolve um caso diferente do exemplo, explicando como pensou.',
    verificacao: {
      proponha: "No fim, peça o próximo número de 3, 6, 12, 24 e uma explicação curta da regra. Se o aluno sugerir somar um valor fixo, peça que teste a regra em mais de uma passagem.",
      procure: "O aluno chega a 48 pela regra de dobrar e verifica que ela serve em pelo menos duas passagens. A explicação ajuda a distinguir a regra de um palpite.",
      ajuste: "Aceite outra regra se o aluno explicar por que ela produz todos os termos dados. Com poucos termos, pode haver mais de uma continuação possível.",
    },
    sinais: [
      {
        observe: 'Conte quantas duplas pedem ajuda nos primeiros minutos, e o que perguntam.',
        significa: 'Se elas começam sem perguntar o que é para fazer, o exemplo mostrou o caminho. Dúvidas sobre o conteúdo são esperadas e não são um problema.',
      },
      {
        observe: 'Veja se as duplas resolvem o caso que tem uma mudança, e não só o igual ao exemplo.',
        significa: 'Isso mostra que entenderam o raciocínio, e não só o resultado.',
      },
      {
        observe: 'Peça que um aluno explique por que fez aquele passo.',
        significa: "Uma explicação com as próprias palavras ajuda a ver o raciocínio. Se ele repetir a formulação do exemplo, proponha um caso novo e peça que diga por que a regra se aplica.",
      },
    ],
    alerta: "Se os resultados repetirem de perto o caso demonstrado, proponha uma variação e peça que a turma explique o que precisou manter ou mudar.",
  },


  evidencia: {
    resumo: 'Oito relatos independentes mostraram um exemplo, vídeo ou projeto antes de pedir que os alunos fizessem a tarefa.',
    ressalva:
      'A forma de mostrar varia bastante. Só C03 e C108 mostram a resolução de um problema, e no C108 a resposta foi revelada depois da primeira tentativa, antes de um novo caso. Nos outros relatos, o que foi mostrado foi um vídeo sobre a dinâmica da atividade (C27, C54), um projeto para reproduzir (C90, C127, C134) ou uma demonstração da ferramenta (C106). A fala em voz alta e a retirada gradual da ajuda são propostas do autor. No C127, a edição em que os alunos copiavam o exemplo gerou menos interesse do que a edição com mais autonomia, feita em outra escola, o que é compatível com o risco da cópia. O C168 saiu da lista: o trecho mostra projetos deixados nas máquinas como ponto de partida, sem demonstração. Quase todos os relatos foram conduzidos por pesquisadores ou tutores, e não pelo professor da turma.',
    itens: [
      {
        artigo: 'C03',
        oQueMostra: 'A equipe resolvia um exemplo passo a passo com os estudantes antes de propor os exercícios.',
        trecho: 'resolvia-se um exemplo passo a passo com os estudantes, e em seguida, foram propostos de dois a quatro exercícios',
        pagina: 3,
      },
      {
        artigo: 'C90',
        oQueMostra: 'Nas turmas só de escola pública, o professor apresentou um projeto parecido para que os alunos soubessem montar o próprio.',
        trecho: 'foi necessária a intervenção do professor por meio da apresentação de um projeto similar ao solicitado, para que assim os alunos entendessem como montar sua própria sequência lógica do projeto.',
        pagina: 4,
      },
      {
        artigo: 'C54',
        oQueMostra: 'Trocar a explicação em slides por um vídeo reduziu o tempo gasto explicando o jogo.',
        trecho: 'criamos um vídeo apresentando o jogo de forma lúdica. Na segunda aplicação com o vídeo observamos que isso não apenas reduziu o tempo para a explicação',
        pagina: 21,
      },
      {
        artigo: 'C27',
        oQueMostra: 'Antes de começar, os estudantes assistiram a um vídeo que mostrava como a atividade funcionava.',
        trecho: 'Inicialmente, foi passado um vídeo tutorial para que os estudantes entendessem a dinâmica do StoryBot em relação aos comandos e interações.',
        pagina: 7,
      },
      {
        artigo: 'C134',
        oQueMostra: 'Os alunos primeiro reproduziam projetos apresentados pelos tutores, para só depois criar os seus.',
        trecho: 'No CODE, os alunos inicialmente reproduzem projetos apresentados pelos tutores',
        pagina: 5,
      },
      {
        artigo: 'C127',
        oQueMostra: 'Cada prática começava com a apresentação de um experimento pronto e do código usado nele.',
        trecho: 'inicialmente, era apresentado um protótipo de experimento e o código necessário ao seu funcionamento',
        pagina: 5,
      },
      {
        artigo: 'C108',
        oQueMostra: 'Quando todos terminaram de tentar, o padrão que devia ser encontrado foi revelado à turma.',
        trecho: 'Quando todos finalizaram, foi revelado o padrão a ser encontrado.',
        pagina: 14,
      },
      {
        artigo: 'C106',
        oQueMostra: 'A aula expositiva usou exemplos práticos no Scratch para preparar a turma para as atividades.',
        trecho: 'Durante a explicação, são utilizados exemplos práticos tanto do cotidiano quanto no próprio Scratch, preparando os alunos para as atividades plugadas',
        pagina: 6,
      },
    ],
  },

  relacionados: [
    { id: 'P3', porque: 'Saber o nível da turma ajuda a escolher um exemplo que ela consiga acompanhar.' },
    { id: 'P10', porque: 'A demonstração é uma boa entrada para escrever e testar algoritmos no papel.' },
    { id: 'P14', porque: 'Depois do exemplo, responder às dúvidas com perguntas evita que o aluno apenas siga o modelo.' },
  ],
}
</script>

<script setup>
import PadraoTela from '../../components/PadraoTela.vue'
</script>

<template>
  <PadraoTela :padrao="padrao" />
</template>
