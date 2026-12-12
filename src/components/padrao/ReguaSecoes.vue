<script setup>
import { irParaSecao } from '../../composables/usarSecaoAtiva.js'

defineProps({
  secoes: { type: Array, required: true },
  ativa: { type: Number, required: true },
})
</script>

<template>
  <nav class="regua" aria-label="Seções deste padrão">
    <h2>Neste padrão</h2>
    <div class="regua-trilho" :style="{ '--secao-ativa': ativa }">
      <span class="marcador" aria-hidden="true" />
      <ol>
        <li v-for="(secao, indice) in secoes" :key="secao.id">
          <button type="button" :aria-current="indice === ativa ? 'true' : undefined" @click="irParaSecao(secao.id)">{{ secao.nome }}</button>
        </li>
      </ol>
    </div>
  </nav>
</template>
