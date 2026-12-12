<script>
export const padrao = {
  id: 'P5',
  numero: 5,
  slug: 'mesma-aula-sem-maquina',
  nome: 'Mesma aula sem máquina',
  fase: 'antes',
  icone: 'P5',
  resumo:
    'Planeje a aula de Pensamento Computacional para funcionar apenas com papel, lápis e quadro, e trate o computador como um complemento, quando existir. Serve para quem não pode contar com o laboratório.',

  problema: {
    frase: 'A aula planejada para o computador não acontece porque a máquina ou a internet não estão disponíveis.',
    explicacao:
      "A aula pode precisar ser remarcada quando depende de um laboratório ocupado, de equipamentos indisponíveis ou de uma conexão instável. Atividades em papel oferecem outra forma de trabalhar ideias como ordenar passos, encontrar padrões e dividir problemas.",
    naSala: [
      'O professor chega ao laboratório e metade das máquinas não liga.',
      'A internet cai no meio da atividade, e a turma fica esperando.',
      "O horário reservado para a atividade termina enquanto a turma ainda aguarda a disponibilidade dos equipamentos.",
    ],
  },

  forcas: [
    {
      titulo: 'Depender do laboratório é arriscado',
      texto: 'Máquinas com defeito, internet instável e falta de computadores aparecem em vários relatos. O professor raramente consegue resolver isso sozinho.',
    },
    {
      titulo: 'A atividade em papel precisa de um jeito de conferir o resultado',
      texto: 'Combine como a turma vai conferir o resultado. Na atividade da imagem, por exemplo, uma dupla reconstrói o desenho a partir do código e compara as duas versões com os autores.',
    },
    {
      titulo: 'O papel não cobre tudo',
      texto: 'Algumas habilidades da BNCC falam em usar linguagens de programação. A aula sem máquina serve muito bem para as ideias iniciais, mas não substitui todas as experiências com o computador.',
    },
  ],

  solucao: {
    frase: 'Desde o início do planejamento, faça a aula funcionar só com papel, e use a máquina como complemento quando houver.',
    explicacao:
      'Comece pelo conceito que os alunos devem aprender, e não pela ferramenta. Depois, escolha uma atividade que trabalhe esse conceito com material comum de sala. Defina também quem confere o erro, porque esse é o papel que a máquina faria: o mais simples é um colega seguir exatamente o que está no papel. Isso não significa abandonar o computador. Se a sua escola tem um laboratório que funciona, use-o quando puder, de preferência depois de a turma ter entendido a ideia. O padrão não exige material especial, impressão colorida nem jogo comprado: o quadro e o caderno podem ser suficientes.',
  },

  analogia: {
    titulo: 'Geometria com régua e compasso',
    texto:
      'Antes de usar um programa de geometria, muitos professores de Matemática ensinam a construir figuras com régua e compasso, ou até com dobraduras. O aluno entende o que é um ângulo ou uma mediatriz sem precisar de computador.\n\nO programa ajuda depois, porque é mais rápido e permite testar mais casos, mas a ideia já foi aprendida.',
    ligacao: 'O mesmo vale aqui: a ideia computacional pode ser aprendida no papel, e a máquina, quando existe, amplia o que o aluno já entendeu.',
  },

  passos: [
    {
      titulo: 'Escolha o conceito, não a ferramenta',
      texto: 'Decida o que a turma precisa entender, por exemplo, que um computador guarda imagens como números. Partir do conceito evita que a aula dependa de um programa específico.',
    },
    {
      titulo: 'Prepare o material de sala',
      texto: 'Use folhas impressas, ou copie a atividade no quadro para que os alunos reproduzam no caderno quadriculado. Se não houver impressora, a aula continua possível.',
    },
    {
      titulo: 'Defina quem confere o erro',
      texto: 'Combine que o colega vai conferir o resultado, por exemplo, seguindo a resposta ou comparando duas soluções. Sem esse passo, a atividade perde o retorno que a máquina daria.',
    },
    {
      titulo: 'Faça um exemplo com a turma',
      texto: 'Resolva o primeiro caso no quadro, incluindo a situação mais difícil. Isso evita que todos parem no mesmo ponto.',
    },
    {
      titulo: 'Se houver computador, use no final',
      texto: 'Mostre a mesma ideia em um programa, ou deixe que os alunos testem o que fizeram. Essa etapa é opcional, e a aula deve estar completa sem ela.',
    },
  ],

  exemplo: {
    titulo: 'Imagem escondida em Matemática',
    contexto: 'A turma de 6º ano vai descobrir como o computador guarda uma imagem usando apenas números. A escola não tem laboratório, e a professora de Matemática aproveita para praticar leitura de dados em linhas e colunas.',
    materiais: 'Papel quadriculado ou grades desenhadas no caderno, lápis e o código da imagem no quadro',
    preparo: "Desenhe uma grade de 5 × 5 por dupla. Combine que os números alternam blocos brancos e pintados e que cada linha deve somar 5.",
    comparacao: {
      fraca: {
        rotulo: 'A aula do laboratório trocada por leitura',
        texto: 'Como hoje não vamos ao laboratório, leiam no livro o texto sobre imagens digitais e copiem no caderno a definição de pixel.',
      },
      forte: {
        rotulo: 'A aula pensada para o papel',
        texto:
          'Façam uma grade de 5 por 5 quadradinhos.\n\nCada linha da grade tem um código. Leia os números alternando branco, pintado, branco e assim por diante. Cada número indica quantos quadradinhos consecutivos recebem a cor. Comece sempre pelo branco: se a primeira contagem for 0, passe direto para o bloco pintado. A soma da linha deve dar 5.\n\nUse os códigos da grade abaixo. Depois, criem um desenho novo. Juntem quadradinhos consecutivos da mesma cor em blocos e anotem as contagens de cada linha. Passem só o código para a dupla do lado.',
        grade: [[2, 1, 2], [1, 3, 1], [0, 5], [2, 1, 2], [2, 1, 2]],
      },
      porque:
        'A segunda versão é melhor porque o aluno faz o que um computador faz: lê números e monta uma imagem. Ele descobre a ideia de pixel ao usá-la, e o colega confere o resultado comparando o desenho. Na primeira versão, a aula apenas foi substituída por uma cópia, e o aluno decora a definição sem ver como funciona. O desenho esperado é uma seta para cima.',
    },
    roteiro: [
      'A professora resolve a linha 1 e a linha 3 no quadro, mostrando o que significa começar em zero, porque esse é o ponto em que alunos costumam travar.',
      'Em duplas, a turma pinta a grade inteira seguindo o código.',
      'As duplas comparam os desenhos entre si e procuram a linha em que a imagem ficou diferente.',
      'Cada dupla cria um desenho, escreve o código e entrega só o código para outra dupla.',
      'A dupla que recebeu monta o desenho, e os autores conferem se ficou igual.',
      'No fechamento, a professora pergunta: "O que o computador guarda, afinal: o desenho ou os números?".',
    ],
    origem: 'A atividade vem de C160 e se parece com a usada em C154. O dado de que alguns alunos tiveram dificuldade nas linhas que começam com zero é de C160. A grade, os códigos e a etapa de criar o próprio desenho são propostas do autor.',
  },

  funcionou: {
    frase: 'Funcionou quando os alunos entendem a ideia sem máquina e conferem o trabalho uns dos outros, sem depender do professor.',
    verificacao: {
      proponha: "Peça que cada dupla desenhe uma imagem nova, escreva seu código e entregue só os números a outra dupla. Compare o desenho original com o reconstruído.",
      procure: "A segunda dupla reconstrói a mesma imagem. Se houver diferença, a turma localiza a linha e explica como o código corresponde aos quadradinhos.",
      ajuste: "Se a dupla apenas copiar a seta do quadro, troque o desenho. A troca de códigos mostra se ela consegue representar uma imagem nova.",
    },
    sinais: [
      {
        observe: 'Veja se uma dupla consegue criar um código que outra dupla transforma no desenho certo.',
        significa: 'Eles entenderam que uma imagem pode ser representada por números, e não apenas seguiram uma regra.',
      },
      {
        observe: 'Observe se, quando os desenhos ficam diferentes, as duplas localizam sozinhas a linha com problema.',
        significa: 'O colega está fazendo a conferência que a máquina faria, e os alunos estão aprendendo a procurar o erro.',
      },
      {
        observe: 'Pergunte por que uma linha do código começa com zero.',
        significa: 'Quem explica essa regra entendeu o sistema, e não apenas copiou o exemplo do quadro.',
      },
    ],
    alerta: 'A aula acontecer sem computador não prova aprendizagem. Se os alunos terminaram o desenho, mas não sabem dizer o que ele tem a ver com o computador, a ideia principal ficou de fora.',
  },


  evidencia: {
    resumo: 'Doze relatos independentes planejaram atividades de Pensamento Computacional que dispensam computador, a maioria por falta de laboratório ou de internet.',
    ressalva:
      'Nenhum artigo mostra a troca para o papel no meio de uma aula em que a máquina falhou. Por isso, este padrão é de planejamento, e não um plano de emergência. O desplugado também tem limites. Em papel, a conferência precisa fazer parte da atividade. O C108 observa que atividades desplugadas cobrem parte das habilidades da BNCC. Na p. 9 de C106, o artigo relata para o grupo desplugado uma diminuição média de 2,50% na análise descritiva e um ganho médio de 0,10 na comparação dos ganhos. A diferença entre os grupos não foi estatisticamente significativa. Em vários relatos a aula não foi dada pelo professor da turma, e C01/C103, C131, C142 e C165 também tiveram alguma parte com computador. C138 foi um minicurso fora do horário escolar. C15 é uma formação de professores, em que parte deles aplicou depois. C18 foi retirado desta lista: ele é uma formação com um módulo sobre o tema, sem mostrar nenhuma aula sem máquina. Evidência aqui significa "praticado em relatos", e não "eficaz".',
    itens: [
      {
        artigo: 'C95',
        oQueMostra: 'Com alunos sem computador em casa, as atividades foram feitas em sala, sem máquina. Também representa o C02, do mesmo grupo.',
        trecho: 'não possuem computador em casa. Sendo realizadas atividades Desplugadas que ocorreram em sala de aula',
        pagina: 3,
      },
      {
        artigo: 'C15',
        oQueMostra: 'Depois da formação, apenas seis professores usaram computador ao levar o Pensamento Computacional para as escolas.',
        trecho: 'Apenas seis professores fizeram uso de computação plugada em suas escolas',
        pagina: 7,
      },
      {
        artigo: 'C01',
        oQueMostra: 'As primeiras aulas do 6º ano usaram dinâmicas sem computador. Também representa o C103, do mesmo grupo.',
        trecho: 'Os alunos fizeram uma atividade desplugada sobre pixels',
        pagina: 8,
      },
      {
        artigo: 'C155',
        oQueMostra: 'Em uma escola sem laboratório, a aula de Inglês foi planejada sem computador.',
        trecho: 'não possui disciplina de Informática nem laboratório com acesso à Internet. O objetivo foi apresentar aos alunos atividades desplugadas',
        pagina: 2,
      },
      {
        artigo: 'C165',
        oQueMostra: 'Diante da escola sem laboratório nem internet, a equipe planejou a atividade para funcionar sem computador.',
        trecho: 'poderíamos trabalhar com a computação desplugada de forma gamificada',
        pagina: 4,
      },
      {
        artigo: 'C166',
        oQueMostra: 'A atividade sem computador foi a resposta a uma escola sem infraestrutura.',
        trecho: 'apresentando a computação desplugada como uma alternativa para a realização de atividades',
        pagina: 1,
      },
      {
        artigo: 'C104',
        oQueMostra: 'Os autores decidiram por atividades sem computador por causa da falta de equipamentos nas escolas públicas.',
        trecho: 'faz-se necessário optar por atividades desplugadas, que não dependam de recursos digitais',
        pagina: 1,
      },
      {
        artigo: 'C108',
        oQueMostra: 'As oficinas sem computador foram feitas em uma escola pública municipal.',
        trecho: 'As oficinas foram realizadas em uma escola pública municipal no Estado da Bahia.',
        pagina: 1,
      },
      {
        artigo: 'C138',
        oQueMostra: 'Um minicurso foi planejado para funcionar inteiro sem computador, com cartas e pseudocódigo.',
        trecho: 'o objetivo de apresentar alternativas acessíveis e totalmente desplugadas',
        pagina: 9,
      },
      {
        artigo: 'C131',
        oQueMostra: 'A oficina usou papel quadriculado e palitos de fósforo como atividades centrais.',
        trecho: 'Programação no Papel Quadriculado, onde os comandos formam figuras no papel quadriculado',
        pagina: 3,
      },
      {
        artigo: 'C154',
        oQueMostra: 'Uma atividade foi escolhida justamente por funcionar sem computador em qualquer escola.',
        trecho: 'o que facilita a aplicação em qualquer condição de infraestrutura',
        pagina: 3,
      },
      {
        artigo: 'C142',
        oQueMostra: 'Sem apoio tecnológico da escola, a professora usou materiais de papelaria e de baixo custo, com alunos surdos.',
        trecho: 'Em geral, materiais de baixo custo e algumas atividades foram impressas',
        pagina: 3,
      },
    ],
  },

  relacionados: [
    { id: 'P10', porque: 'Escrever o algoritmo no papel é uma das aulas sem máquina mais fáceis de aplicar.' },
  ],
}
</script>

<script setup>
import PadraoTela from '../../components/PadraoTela.vue'
</script>

<template>
  <PadraoTela :padrao="padrao" />
</template>
