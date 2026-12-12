<script setup>
import { computed } from 'vue'
import { fontesPesquisa } from '../../estado/fontesPesquisa.js'
import BnccDoExemplo from './BnccDoExemplo.vue'
import GradeImagem from './GradeImagem.vue'
import SondagemPerguntas from './SondagemPerguntas.vue'
import SondagemTarefas from './SondagemTarefas.vue'
import TextoComparacao from './TextoComparacao.vue'

const props = defineProps({
  exemplo: { type: Object, required: true },
  bncc: { type: Object, default: null },
})

const versoes = computed(() => [props.exemplo.comparacao.fraca, props.exemplo.comparacao.forte])
const temSondagem = computed(() => Boolean(props.exemplo.comparacao.forte.tarefas))
</script>

<template>
  <section id="exemplo" tabindex="-1" class="exemplo">
    <h2>Exemplo prático</h2>
    <div class="exemplo-contexto">
      <h3>{{ exemplo.titulo }}</h3>
      <p v-if="bncc" class="contexto-sugerido">Contexto sugerido · {{ bncc.ano }}º ano · {{ bncc.disciplina }}</p>
      <p>Adapte a estratégia ao conteúdo que sua turma está trabalhando.</p>
      <p>{{ exemplo.contexto }}</p>
      <p v-if="exemplo.adaptar"><strong>Para adaptar</strong> {{ exemplo.adaptar }}</p>
    </div>
    <dl class="exemplo-dados">
      <div><dt>Material</dt><dd>{{ exemplo.materiais }}</dd></div>
      <div v-if="exemplo.preparo"><dt>Antes da aula</dt><dd>{{ exemplo.preparo }}</dd></div>
    </dl>
    <BnccDoExemplo v-if="bncc" :bncc="bncc" />

    <p v-if="temSondagem" class="dica-sondagem">Experimente a sondagem antes de levar as tarefas para a turma.</p>
    <div class="comparacao" :class="{ 'comparacao-sondagem': temSondagem }">
      <div v-for="(versao, indice) in versoes" :key="versao.rotulo" class="versao" :class="{ 'versao-forte': indice === 1 }">
        <h3>{{ versao.rotulo }}</h3>
        <SondagemPerguntas v-if="versao.perguntas" :perguntas="versao.perguntas" />
        <SondagemTarefas v-else-if="versao.tarefas" :tarefas="versao.tarefas" />
        <TextoComparacao v-else :texto="versao.texto" />
        <GradeImagem v-if="versao.grade" :linhas="versao.grade" />
      </div>
    </div>
    <div class="porque">
      <h3>O que muda de uma versão para outra?</h3>
      <p>{{ exemplo.comparacao.porque }}</p>
    </div>

    <h3>Passo a passo do exemplo</h3>
    <ol class="roteiro">
      <li v-for="item in exemplo.roteiro" :key="item">{{ item }}</li>
    </ol>
    <p v-if="fontesPesquisa" class="origem"><strong>Origem do exemplo</strong><br />{{ exemplo.origem }}</p>
  </section>
</template>
