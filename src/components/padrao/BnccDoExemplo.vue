<script setup>
import { anoDaHabilidade, habilidades } from '../../dados/bncc.js'

defineProps({ bncc: { type: Object, required: true } })
</script>

<template>
  <aside class="bncc-no-padrao" aria-labelledby="bncc-exemplo">
    <h3 id="bncc-exemplo">Como o exemplo se relaciona com a BNCC</h3>
    <p v-if="bncc.rotulo">{{ bncc.rotulo }}</p>
    <ul>
      <li v-for="codigo in bncc.habilidades" :key="codigo">
        <router-link :to="{ name: 'bncc', params: { ano: anoDaHabilidade(codigo) }, hash: `#${codigo}` }">{{ codigo }}</router-link>
        <p>{{ bncc.contribuicoes[codigo] }}</p>
      </li>
    </ul>
    <details class="bncc-texto-oficial">
      <summary>Ler o texto oficial das habilidades</summary>
      <dl>
        <div v-for="codigo in bncc.habilidades" :key="codigo">
          <dt>{{ codigo }}</dt><dd>{{ habilidades[codigo].texto }}</dd>
        </div>
      </dl>
    </details>
  </aside>
</template>
