<script setup>
import { anoDaHabilidade, anos, ligacoes } from '../dados/bncc.js'
import { padroes } from '../padroes.js'

defineProps({ rotulo: { type: String, default: 'Consultar BNCC por ano' } })

const anosComPadroes = new Set(padroes.flatMap((padrao) =>
  (ligacoes[padrao.id]?.habilidades ?? []).map(anoDaHabilidade),
))
</script>

<template>
  <nav class="anos-links" :aria-label="rotulo">
    <router-link
      v-for="ano in anos"
      :key="ano"
      :to="{ name: 'bncc', params: { ano }, query: anosComPadroes.has(ano) && $route.query.exemplos ? { exemplos: $route.query.exemplos } : {} }"
    >
      <span>{{ ano }}º ano</span>
      <small v-if="!anosComPadroes.has(ano)">Em breve</small>
    </router-link>
  </nav>
</template>
