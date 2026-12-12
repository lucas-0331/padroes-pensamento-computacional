<script setup>
import { computed } from 'vue'

const props = defineProps({ texto: { type: String, required: true } })
const blocos = computed(() => props.texto.split('\n\n').map((texto) => {
  const linhas = texto.split('\n')
  const passos = linhas.map((linha) => linha.match(/^\d+\. (.+)$/)?.[1])
  return passos.every(Boolean) ? { passos } : { linhas }
}))
</script>

<template>
  <div class="texto-comparacao">
    <template v-for="(bloco, i) in blocos" :key="i">
      <ol v-if="bloco.passos" class="lista-comparacao">
        <li v-for="(passo, j) in bloco.passos" :key="j">{{ passo }}</li>
      </ol>
      <template v-else>
        <p v-for="(linha, j) in bloco.linhas" :key="j">{{ linha }}</p>
      </template>
    </template>
  </div>
</template>
