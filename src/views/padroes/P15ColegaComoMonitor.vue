<script>
export const padrao = {
  id: 'P15',
  numero: 15,
  slug: 'colega-como-monitor',
  nome: 'Colega como monitor',
  fase: 'durante',
  icone: 'P15',
  resumo:
    'Quando um aluno termina a tarefa antes dos outros, ele pode virar ajudante de quem ainda não terminou, seguindo uma regra simples: ajudar sem fazer pelo colega. O professor deixa de ser a única fonte de ajuda da sala.',

  problema: {
    frase: "Alguns alunos terminam cedo, enquanto outros precisam de ajuda para avançar na mesma atividade.",
    explicacao:
      "A familiaridade com a ferramenta e o tempo de que cada aluno precisa variam. Enquanto o professor atende um grupo, alguns alunos aguardam ajuda e outros já concluíram a tarefa. A aula precisa oferecer formas de participação para quem está nesses dois momentos.",
    naSala: [
      'Vários alunos ficam com a mão levantada, aguardando o professor.',
      "Quem acabou primeiro pergunta o que pode fazer enquanto o restante da turma trabalha.",
      "Quando a ajuda entre colegas acontece, às vezes quem orienta acaba usando o lápis ou o mouse da outra pessoa para demonstrar.",
    ],
  },

  forcas: [
    {
      titulo: 'Um professor não atende trinta alunos',
      texto: 'Por mais que corra pela sala, o professor não chega a todos a tempo. Mais pessoas capazes de ajudar reduzem a espera.',
    },
    {
      titulo: 'Ajudar pode virar fazer pelo colega',
      texto: 'Sem orientação, o caminho mais curto do ajudante é resolver sozinho. O colega fica com a tarefa pronta, mas sem aprender. Por isso, a regra precisa ser combinada antes.',
    },
    {
      titulo: 'Ajudar é difícil, e pode pesar',
      texto: 'Explicar exige saber se comunicar e dominar o conteúdo. No C88, os jovens tutores se dividiram: quatro respostas disseram que a tutoria foi fácil, e quatro, que foi difícil. No C110, as especialistas do AEE evitaram os nomes "líder" e "tutor" para não gerar sobrecarga emocional.',
    },
    {
      titulo: 'Quem ajuda também precisa continuar aprendendo',
      texto: 'Ser ajudante em toda aula pode tirar o tempo de avançar. Por isso, a ajuda deve ser uma oportunidade oferecida, em revezamento, e não a obrigação de quem é rápido.',
    },
  ],

  solucao: {
    frase: 'Combine que quem terminar pode virar ajudante de um colega, com a regra de não colocar a mão no trabalho dele.',
    explicacao:
      'Isso costuma acontecer naturalmente na sala, e o padrão apenas dá uma direção a algo que já existe. Combine a regra antes da atividade, pois depois que a ajuda virou "fazer pelo outro" é mais difícil corrigir. Use a palavra "ajudante", que tem menos peso que "monitor", "líder" ou "tutor". Peça que o aluno mostre o trabalho antes de ajudar, para garantir que ele entendeu, e não apenas terminou. Ser ajudante é um convite, não uma obrigação: quem preferir continuar sozinho pode fazer um desafio extra. Revezar é recomendado, para que a função não fique sempre com os mesmos alunos e para que todos tenham chance de ajudar. O cartão com a regra é uma facilidade, e pode ser substituído por um cartaz no quadro.',
  },

  analogia: {
    titulo: 'Ensinar a andar de bicicleta',
    texto:
      'Quem ensina um amigo a andar de bicicleta corre ao lado, segura o banco e diz para olhar para a frente.\n\nMas quem pedala é o amigo. Se o outro subisse e andasse no lugar dele, a volta aconteceria, e ninguém teria aprendido a andar.',
    ligacao: 'O ajudante faz o papel de quem segura o banco: dá segurança e orienta, mas é o colega quem precisa fazer a tarefa. Por isso, a regra é não pegar no trabalho do outro.',
  },

  passos: [
    {
      titulo: 'Combine a regra antes da atividade',
      texto: 'Diga: "Quem terminar pode me mostrar e virar ajudante. O ajudante não toca no trabalho do colega. Ele pergunta e dá dicas".',
    },
    {
      titulo: 'Confira o trabalho antes de liberar',
      texto: 'Peça que o aluno mostre o que fez e explique uma parte. Isso garante que ele saiba ajudar, e evita espalhar um erro pela sala.',
    },
    {
      titulo: 'Dê apoio ao ajudante',
      texto: 'Entregue o cartão com a regra e as perguntas do padrão Perguntar em vez de responder. Sem esse apoio, o ajudante não sabe o que dizer, e a tendência é dar a resposta.',
    },
    {
      titulo: 'Ofereça uma alternativa',
      texto: 'Tenha um desafio extra para quem preferir não ajudar. Ninguém deve se sentir obrigado, e os alunos mais avançados também precisam de novidade.',
    },
    {
      titulo: 'Observe e reveze',
      texto: 'Circule pela sala para ver se a regra está valendo. Na aula seguinte, busque dar a oportunidade a outros alunos, mesmo em uma parte menor da tarefa.',
    },
  ],

  exemplo: {
    titulo: 'A cifra de César em História',
    contexto: 'Aula de História do 6º ano, sobre Roma Antiga. Os alunos aprendem a cifra de César, um código em que cada letra é trocada pela que vem três posições depois no alfabeto. Com ela, a palavra ROMA vira URPD. Cada aluno recebe uma frase sobre Roma para codificar seguindo esse algoritmo. Alguns acabam logo, e outros ainda estão na primeira palavra.',
    materiais: 'Tabela do alfabeto em papel, a frase de cada aluno e um cartão ou cartaz do ajudante',
    preparo: "Prepare uma tabela com as letras A a Z e a linha deslocada três posições. Combine que, depois do Z, a contagem volta ao A. Use frases curtas sem acentos no primeiro teste.",
    comparacao: {
      fraca: {
        rotulo: 'Ajuda que faz pelo colega',
        texto: 'Ajudante: "Deixa que eu faço, é fácil. O R vira U, o O vira R, o M vira P e o A vira D. Pronto, escreve aí: URPD. Agora a próxima palavra".',
      },
      forte: {
        rotulo: 'Ajuda que deixa o colega fazer',
        texto:
          'Ajudante: "Me mostra onde você parou. Qual é a letra que você quer trocar?".\nColega: "O R".\nAjudante: "Coloca o dedo no R da tabela e conta três para a frente. Eu acompanho".\nColega: "S, T, U. É o U?".\nAjudante: "Isso. E por que deu certo agora? Antes você tinha contado a partir de onde?".\nColega: "Eu contava o próprio R".\nAjudante: "Agora faz a próxima letra sozinho e me chama se travar."',
      },
      porque:
        'A segunda ajuda é melhor porque o colega faz a tarefa e descobre o próprio erro, que aqui era contar a letra de partida. O ajudante também aprende, pois precisa entender onde o outro errou. Na primeira, o colega termina a palavra, mas continua sem saber fazer a seguinte, e a regra do algoritmo fica sem ser aprendida.',
    },
    roteiro: [
      'Explique a cifra com um exemplo no quadro e combine a regra do ajudante.',
      'Os alunos codificam a própria frase, sozinhos.',
      'Quem terminar mostra o trabalho e codifica uma palavra nova diante do professor.',
      'O professor entrega o cartão do ajudante, com a regra: "Não escreva pelo colega. Pergunte onde ele parou, peça que ele mostre como fez e dê uma dica".',
      'O ajudante vai até um colega indicado pelo professor. Quem preferir recebe o desafio extra: decifrar URPD usando o deslocamento de três letras para trás.',
      'No fim, peça a alguns alunos ajudados que codifiquem uma palavra nova sem ajuda.',
    ],
    origem: 'Exemplo proposto pelo autor, ainda não testado em sala. A palavra "ajudante" vem do C110. A cifra de César aparece no C113, em outro formato, e o C108 relata uma atividade parecida, de código secreto. O erro de contagem é um caso ilustrativo, próximo das falhas de mapeamento relatadas no C108. A disciplina de História, a regra e as falas são propostas do autor.',
  },

  funcionou: {
    frase: 'Funcionou quando o aluno ajudado consegue fazer a tarefa sozinho depois, e quem ajudou continua aprendendo.',
    verificacao: {
      proponha: "Depois da ajuda, peça que o aluno codifique PAZ sozinho. Peça ao ajudante que explique qual pista ofereceu e dê a ele uma nova palavra, como VIA, para continuar praticando.",
      procure: "O aluno transforma PAZ em SDC e consegue mostrar que Z vira C. O ajudante explica como orientou a contagem sem escrever pelo colega.",
      ajuste: "Se a turma travar no fim do alfabeto, represente as letras em círculo e teste a próxima palavra com essa referência.",
    },
    sinais: [
      {
        observe: 'Depois da ajuda, peça ao colega ajudado que faça sozinho uma tarefa parecida.',
        significa: "Observe o que ele consegue retomar sozinho e em que etapa uma nova pista ainda pode ajudar.",
      },
      {
        observe: 'Ao circular, veja de quem é a mão no mouse, no lápis ou na folha.',
        significa: 'Se o trabalho continua com o colega ajudado, a regra está sendo seguida.',
      },
      {
        observe: 'Conte quantos alunos ficam parados à espera de ajuda, comparando com aulas anteriores.',
        significa: 'Menos gente esperando indica que a ajuda da sala está mais bem distribuída. Isso mostra organização, e não aprendizagem.',
      },
      {
        observe: 'Pergunte ao ajudante qual foi a dúvida do colega e o que ele fez para ajudar.',
        significa: 'Se ele souber descrever a dúvida e o que disse, explicar também o fez pensar sobre o conteúdo.',
      },
    ],
    alerta: 'Todos terminarem a atividade mais cedo não prova que o padrão funcionou. Se os ajudados não fazem a tarefa sozinhos, e os ajudantes estão sempre parados na mesma atividade, a turma ganhou velocidade, mas não aprendizagem.',
  },


  evidencia: {
    resumo: 'Oito relatos independentes tiveram alunos apoiando colegas na própria atividade.',
    ressalva:
      'Nenhum relato mediu o efeito sobre quem ajuda: não se sabe se o ajudante aprende mais, nem se perde tempo de estudo. Os formatos também variam. No C90 e no C164, a ajuda surgiu do ritmo diferente na sala. No C134 e no C88, foi um programa organizado, com monitores bolsistas ou tutores selecionados pela escola, o que uma sala comum não tem. O C109 é do mesmo projeto do C134, e por isso os dois contam como uma fonte. C06 e C22, listados entre os candidatos, foram retirados: o C06 só diz que houve auxílio de colegas, sem mostrar uma prática, e no C22 quem comentou os trabalhos foram as alunas que não conseguiram programar. A regra de não tocar no trabalho do colega é proposta do autor. Nenhum artigo testou essa regra.',
    itens: [
      {
        artigo: 'C104',
        oQueMostra: 'Alunos que concluíam o cubo mágico passavam a apoiar os colegas como monitores.',
        trecho: 'Esses alunos passam a atuar como monitores, auxiliando os colegas nas etapas seguintes',
        pagina: 4,
      },
      {
        artigo: 'C134',
        oQueMostra: 'Em um programa da rede, alunos selecionados como monitores davam apoio a pequenos grupos de colegas.',
        trecho: 'Os monitores, que também são alunos do projeto CODE, contudo, recebem bolsas, possuem responsabilidades adicionais, como fornecer suporte individualizado a um grupo reduzido de alunos da mesma escola',
        pagina: 4,
      },
      {
        artigo: 'C164',
        oQueMostra: 'Diante dos ritmos diferentes, os mediadores encorajaram os alunos mais avançados a ajudar os colegas.',
        trecho: 'de modo que os alunos mais avançados auxiliassem seus colegas',
        pagina: 8,
      },
      {
        artigo: 'C110',
        oQueMostra: 'Quem concluía mais rápido passou a apoiar os colegas, como estratégia intencional e sob o nome de ajudante.',
        trecho: 'Estudantes que concluíam as atividades mais rapidamente eram direcionados a apoiar os colegas',
        pagina: 9,
      },
      {
        artigo: 'C117',
        oQueMostra: 'Na dupla com um aluno com TEA, os colegas com maior domínio do conteúdo fizeram a mediação.',
        trecho: 'estudantes com maior apropriação do conteúdo atuaram como mediadores do aprendizado',
        pagina: 5,
      },
      {
        artigo: 'C36',
        oQueMostra: 'Na oficina com alunos surdos, colegas apoiavam quem tinha mais dificuldade.',
        trecho: 'com o suporte dos colegas que auxiliavam aqueles que apresentavam mais dificuldades',
        pagina: 8,
      },
      {
        artigo: 'C90',
        oQueMostra: 'Ao terminar uma atividade, os alunos ajudavam os outros por iniciativa própria.',
        trecho: 'ao concluir uma atividade, os participantes auxiliavam outros por iniciativa própria',
        pagina: 9,
      },
      {
        artigo: 'C88',
        oQueMostra: 'Alunos preparados como tutores ministraram oficinas de programação a colegas da escola.',
        trecho: 'os jovens tutores ensinaram aos colegas conceitos de algoritmos',
        pagina: 6,
      },
    ],
  },

  relacionados: [
    { id: 'P14', porque: 'As perguntas dão ao ajudante o que dizer, para ajudar sem resolver pelo colega.' },
    { id: 'P3', porque: 'Conhecer o nível da turma ajuda a prever quem precisará de apoio e quem pode oferecê-lo.' },
  ],
}
</script>

<script setup>
import PadraoTela from '../../components/PadraoTela.vue'
</script>

<template>
  <PadraoTela :padrao="padrao" />
</template>
