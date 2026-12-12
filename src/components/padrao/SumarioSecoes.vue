<script setup>
import { irParaSecao } from '../../composables/usarSecaoAtiva.js'

defineProps({ secoes: { type: Array, required: true } })
</script>

<template>
  <details class="sumario-movel">
    <summary>Neste padrão</summary>
    <nav aria-label="Seções deste padrão">
      <ul>
        <li v-for="secao in secoes" :key="secao.id"><button type="button" @click="irParaSecao(secao.id)">{{ secao.nome }}</button></li>
      </ul>
    </nav>
  </details>
</template>
