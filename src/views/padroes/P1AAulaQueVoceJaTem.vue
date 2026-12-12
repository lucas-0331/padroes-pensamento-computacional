<script>
export const padrao = {
  id: 'P1',
  numero: 1,
  slug: 'pc-na-aula-que-ja-existe',
  nome: 'A aula que você já tem',
  fase: 'antes',
  icone: 'P1',
  resumo:
    'Trabalhe Pensamento Computacional dentro da sua própria disciplina, em um conteúdo que você já ia ensinar. Serve para quem não tem horário de Computação na grade, mas tem as próprias aulas.',

  problema: {
    frase: 'A escola precisa trabalhar Computação, mas a grade não ganhou nenhuma aula nova, e o assunto vai ficando para depois.',
    explicacao:
      "A Computação foi incluída na BNCC. Quando a carga horária da disciplina permanece a mesma, reservar uma aula extra para Pensamento Computacional significa encontrar espaço entre conteúdos e atividades já previstos no bimestre.",
    naSala: [
      'Ao olhar o planejamento do bimestre, o professor vê que as aulas já estão comprometidas com os conteúdos da disciplina.',
      'Uma atividade de Pensamento Computacional está preparada, mas chega o fim do bimestre sem surgir um horário para realizá-la.',
      'Quando a atividade acontece em um horário separado, um aluno pergunta como ela se relaciona com o conteúdo que a turma está estudando.',
    ],
  },

  forcas: [
    {
      titulo: 'O conteúdo da disciplina não pode parar',
      texto: 'O professor responde pelo programa da própria matéria. Uma atividade que tira tempo desse programa dificilmente será repetida.',
    },
    {
      titulo: 'Muitos conteúdos já têm passos',
      texto: 'Resolver uma conta, analisar uma frase ou seguir um mapa são procedimentos. Escrever esses passos com clareza já é um exercício de Pensamento Computacional, e por isso a mesma aula pode servir aos dois objetivos.',
    },
    {
      titulo: 'A ligação precisa ser verdadeira',
      texto: 'Se a atividade só tiver um verniz da matéria, o aluno não vê sentido nela e o professor sente que perdeu tempo. O exercício precisa ensinar de fato o conteúdo.',
    },
  ],

  solucao: {
    frase: 'Escolha um conteúdo que você já ensinaria e transforme um exercício dele em uma tarefa de escrever passos que outra pessoa consiga seguir.',
    explicacao:
      'Você não precisa criar uma aula nova nem abandonar seu planejamento. Basta trocar um exercício comum por uma versão em que o aluno, além de resolver, explica o procedimento por escrito. Essa troca funciona porque escrever para outra pessoa obriga a organizar o raciocínio, sem ambiguidade e na ordem certa, e essas são habilidades centrais do Pensamento Computacional. Não é necessário fazer isso toda semana: uma atividade por bimestre já é um começo real. Computador também não é necessário. A parceria com outro professor ajuda, mas é opcional.',
  },

  analogia: {
    titulo: 'A conta com o raciocínio à mostra',
    texto:
      'Pense em um exercício de divisão que você já corrige todo ano. Na forma comum, você vê a resposta final.\n\nSe pedir que o aluno explique como chegou nela, sem mudar o conteúdo, você passa a ver também o caminho que ele seguiu. A matéria é a mesma, e o tempo de aula é quase o mesmo.',
    ligacao: 'O padrão faz exatamente isso: a aula de sempre continua, e o que muda é o que o aluno precisa colocar no papel.',
  },

  passos: [
    {
      titulo: 'Escolha um exercício que tenha procedimento',
      texto: 'Olhe o que vai ensinar nesta semana e procure algo que se resolve por etapas, como uma conta, uma análise ou uma rota no mapa. Exercícios de opinião não servem aqui, porque não têm sequência definida.',
    },
    {
      titulo: 'Peça os passos, não só a resposta',
      texto: 'Em dupla, os alunos escrevem como resolver o exercício, para que outra pessoa consiga fazer sem perguntar nada. Dizer quem vai ler é o que faz o texto ficar preciso.',
    },
    {
      titulo: 'Troque os textos entre as duplas',
      texto: 'Cada dupla tenta resolver um exercício parecido seguindo somente os passos da outra, ao pé da letra. Assim, o próprio colega mostra onde as instruções estão incompletas.',
    },
    {
      titulo: 'Discuta o passo que faltou',
      texto: 'Peça exemplos de instruções que confundiram e melhore uma delas no quadro. Esse é o momento em que a turma entende que uma instrução precisa estar completa, e também em que você revê o conteúdo.',
    },
    {
      titulo: 'Volte ao conteúdo no fechamento',
      texto: 'Termine com um exercício comum da matéria, para confirmar que a aula também cumpriu o objetivo da disciplina.',
    },
  ],

  exemplo: {
    titulo: 'Divisão com resto em Matemática',
    contexto: 'Imagine uma turma que já conhece divisão com resto. Use uma conta conhecida para que as duplas escrevam instruções e testem se outra dupla consegue resolver um caso novo seguindo o texto.',
    adaptar: 'Se sua aula for sobre conversão de unidades, por exemplo, uma dupla escreve como converter metros em centímetros e outra testa as instruções com um valor diferente.',
    materiais: 'Folha, lápis e três contas escritas no quadro',
    preparo: "Separe três contas com resto: 47 ÷ 5 para modelar, 39 ÷ 4 para a dupla leitora e 23 ÷ 5 para o fechamento individual.",
    comparacao: {
      fraca: {
        rotulo: 'Enunciado vago',
        texto: 'Explique como se faz uma divisão.',
      },
      forte: {
        rotulo: 'Enunciado que tem leitor e teste',
        texto:
          'Em dupla, escrevam em passos numerados como fazer 47 dividido por 5.\n\nOutra dupla vai usar o texto de vocês para resolver 39 dividido por 4, sem poder perguntar nada.\n\nSe a outra dupla tiver que adivinhar alguma coisa, é porque faltou um passo.\n\nDigam também o que fazer com o número que sobra.',
      },
      porque:
        'A segunda versão é melhor porque diz quem vai ler, dá uma conta para testar e define o que é um texto bom o bastante. Com o enunciado vago, o aluno pode copiar uma definição ou escrever "é só dividir", e ninguém descobre que o passo do resto ficou de fora. Com o teste, o próprio colega encontra a falha.',
    },
    roteiro: [
      'O professor resolve 47 dividido por 5 no quadro e lê o enunciado da tarefa.',
      'As duplas escrevem os passos.',
      'As duplas trocam os textos e resolvem 39 dividido por 4 seguindo só o que está escrito.',
      'A turma discute quais passos faltaram, e o professor melhora um texto no quadro.',
      'No fim, cada aluno resolve sozinho uma conta nova, sem consultar nada.',
    ],
    origem: 'Exemplo proposto pelo autor, não testado em sala. Nenhum artigo do corpus relata esta atividade. O que vem dos artigos é a ideia de trabalhar dentro da disciplina, que aparece em Matemática, Língua Portuguesa e Língua Inglesa.',
  },

  funcionou: {
    frase: 'Funcionou quando a dupla consegue resolver um exercício novo usando apenas o texto da outra, e a turma mostra que aprendeu o conteúdo da matéria.',
    verificacao: {
      etapas: [
        {
          rotulo: 'Em dupla',
          pedido: 'Resolva 39 ÷ 4 usando o texto recebido. Marque no papel os passos que conseguiu seguir.',
          resultado: '9, com resto 3',
          sinal: 'O resultado veio dos passos escritos pela outra dupla.',
        },
        {
          rotulo: 'Individualmente',
          pedido: 'Resolva 23 ÷ 5 e explique o que sobra.',
          resultado: '4, com resto 3',
          sinal: 'O aluno explica por que o resto 3 é menor que o divisor 5.',
        },
      ],
      ajuste: 'Se a dupla precisou completar um passo por conta própria, peça que marque a lacuna e devolva o texto aos autores para revisão.',
    },
    sinais: [
      {
        observe: 'A dupla aponta exatamente onde precisou completar as instruções.',
        significa: 'Use essa marca para pedir uma revisão pontual. Em seguida, outra dupla pode testar o texto revisado.',
      },
      {
        observe: 'O aluno explica o resto em uma situação concreta.',
        significa: 'Peça que imagine 23 lápis distribuídos igualmente entre 5 pessoas. Cada pessoa recebe 4, e os 3 lápis restantes não formam outra rodada completa.',
      },
    ],
    alerta: 'Uma folha cheia de passos não prova aprendizagem. Se os textos só funcionam quando os autores explicam em voz alta, a atividade aconteceu, mas o padrão ainda não funcionou.',
  },


  evidencia: {
    resumo: 'Sete relatos independentes trabalharam Pensamento Computacional dentro de uma disciplina já existente, sendo Matemática e Língua Portuguesa as mais comuns.',
    ressalva:
      'A atividade de escrever passos para outra dupla é proposta do autor. Os artigos mostram apenas que o Pensamento Computacional foi trabalhado dentro das disciplinas, cada um à sua maneira. Em C01, os alunos receberam apoio do professor de Matemática e de um estudante oficineiro. Em C02, C121 e C155, o professor da turma participou da condução, com mentoria em C121 e apoio de doutoranda em C155. Em C82 os regentes dividiram a condução com a equipe de pesquisa, e C104 não informa quem conduziu. No C19, só 10 dos 49 professores do curso participaram da etapa de visita às escolas, e o artigo relata dificuldade para encaixar o Pensamento Computacional nos conteúdos já previstos, o que mostra que a integração não é automática. C160 foi retirado desta lista: a atividade ocorreu em aula de reforço, conduzida por outras pessoas, e o professor de Matemática apenas acompanhou. Nenhum artigo mediu se o conteúdo da disciplina foi prejudicado ou ajudado de forma controlada.',
    itens: [
      {
        artigo: 'C01',
        oQueMostra: 'A sequência de Computação aconteceu dentro de uma disciplina de Matemática, em 9 aulas de 50 minutos.',
        trecho: 'no contexto de uma disciplina de Matemática, durante 9 aulas de 50 minutos',
        pagina: 8,
      },
      {
        artigo: 'C02',
        oQueMostra: 'O Pensamento Computacional foi levado à disciplina de Português com as professoras da própria escola. Também representa o C95, do mesmo grupo de pesquisa.',
        trecho: 'foi realizado em parceria com três professoras de Língua Portuguesa da escola',
        pagina: 5,
      },
      {
        artigo: 'C82',
        oQueMostra: 'Uma atividade de Pensamento Computacional com dobraduras aconteceu durante as aulas de Matemática. Também representa o C168, do mesmo grupo.',
        trecho: 'Durante as aulas de matemática os estudantes foram desafiados a construir uma dobradura',
        pagina: 1,
      },
      {
        artigo: 'C19',
        oQueMostra: 'Professores de Matemática levaram problemas da própria disciplina para serem resolvidos com programação.',
        trecho: 'Os de Matemática propunham problemas de suas disciplinas e os de Informática participavam da elaboração de soluções',
        pagina: 7,
      },
      {
        artigo: 'C121',
        oQueMostra: 'A professora de Português ligou as habilidades de Pensamento Computacional às habilidades da BNCC da sua própria matéria ao planejar a aula.',
        trecho: 'No caso apresentado neste artigo, o/a professor/a definiu esse relacionamento no momento de planejamento da ação didática',
        pagina: 5,
      },
      {
        artigo: 'C155',
        oQueMostra: 'Conceitos de resolução de problemas e algoritmos foram ensinados em aulas de Língua Inglesa.',
        trecho: 'ensino de conceitos sobre resolução de problemas e algoritmos para alunos de uma escola estadual de ensino fundamental e médio de Mato Grosso, realizada em aulas da disciplina de Língua Inglesa',
        pagina: 1,
      },
      {
        artigo: 'C104',
        oQueMostra: 'Uma sequência de Pensamento Computacional com Cubo Mágico foi aplicada nos períodos de Matemática.',
        trecho: 'implementada em 2024 em turmas de 6º e 7º anos durante os períodos de Matemática',
        pagina: 5,
      },
    ],
  },

  relacionados: [
    { id: 'P2', porque: 'Um plano pronto reduz o trabalho de preparar a primeira atividade dentro da sua disciplina.' },
    { id: 'P4', porque: 'Encaixar o Pensamento Computacional na aula existente exige planejar um conceito só e proteger o tempo do fechamento.' },
    { id: 'P10', porque: 'Escrever passos antes de usar a máquina é a mesma ideia, aplicada ao conceito de algoritmo.' },
  ],
}
</script>

<script setup>
import PadraoTela from '../../components/PadraoTela.vue'
</script>

<template>
  <PadraoTela :padrao="padrao" />
</template>
