<script setup>
import { computed, ref } from 'vue'

const props = defineProps({ linhas: { type: Array, required: true } })
const revelar = ref(false)
const grade = computed(() => props.linhas.map((linha) =>
  linha.flatMap((quantidade, i) => Array.from({ length: quantidade }, () => i % 2 === 1)),
))
const linhaPorExtenso = (linha) => linha
  .map((quantidade, i) => `${quantidade} ${i % 2 ? 'pintados' : 'brancos'}`)
  .join(', ')
</script>

<template>
  <div class="imagem-codificada">
    <div v-for="(linha, i) in grade" :key="i" class="linha-imagem">
      <span class="oculto">Linha {{ i + 1 }}: {{ linhaPorExtenso(linhas[i]) }}.</span>
      <span class="codigo-imagem" aria-hidden="true">{{ linhas[i].join(', ') }}</span>
      <span class="pixels" aria-hidden="true">
        <span v-for="(pintado, j) in linha" :key="j" :class="{ pintado: revelar && pintado }"></span>
      </span>
    </div>
    <button class="atalho-exemplo" type="button" :aria-pressed="revelar" @click="revelar = !revelar">Mostrar desenho</button>
    <p class="oculto" role="status">{{ revelar ? 'A imagem forma uma seta para cima.' : '' }}</p>
  </div>
</template>
