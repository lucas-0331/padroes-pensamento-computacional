<script setup>
defineProps({ tarefas: { type: Array, required: true } })

const fechamento = (resolucao) => (resolucao.depois ? ` ${resolucao.depois}` : '.')
</script>

<template>
  <ol class="sondagem tarefas-sondagem">
    <li v-for="(tarefa, indice) in tarefas" :key="tarefa.titulo">
      <fieldset>
        <legend>{{ indice + 1 }}. {{ tarefa.titulo }}</legend>
        <p v-if="tarefa.enunciado">{{ tarefa.enunciado }}</p>

        <div v-if="tarefa.etapas" class="etapas-calculo" aria-hidden="true">
          <span v-for="etapa in tarefa.etapas" :key="etapa">{{ etapa }}</span>
        </div>
        <label v-if="tarefa.pergunta" class="resposta-sondagem">
          {{ tarefa.pergunta }}
          <input type="text" inputmode="numeric" autocomplete="off" />
        </label>

        <div v-if="tarefa.sequencia" class="sequencia-sondagem">
          <span class="oculto">Sequência: {{ tarefa.sequencia.join(', ') }}.</span>
          <p aria-hidden="true"><span v-for="numero in tarefa.sequencia" :key="numero">{{ numero }}</span></p>
          <label v-for="lacuna in tarefa.lacunas" :key="lacuna">
            <span class="oculto">{{ lacuna }}</span>
            <input type="text" inputmode="numeric" autocomplete="off" />
          </label>
        </div>

        <div v-if="tarefa.passos" class="passos-sondagem">
          <label v-for="passo in tarefa.passos" :key="passo">
            <span>Passo {{ passo }}</span>
            <textarea rows="1"></textarea>
          </label>
        </div>

        <details class="conferir-sondagem">
          <template v-if="tarefa.resolucao">
            <summary>Ver resolução da tarefa {{ indice + 1 }}</summary>
            <p>{{ tarefa.resolucao.antes }} <strong>{{ tarefa.resolucao.resposta }}</strong>{{ fechamento(tarefa.resolucao) }}</p>
          </template>
          <template v-else>
            <summary>O que observar na resposta</summary>
            <p>{{ tarefa.observar }}</p>
          </template>
        </details>
      </fieldset>
    </li>
  </ol>
</template>
