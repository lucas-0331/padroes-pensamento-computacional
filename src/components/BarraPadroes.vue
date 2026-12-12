<script setup>
import { lidos } from '../estado/lidos.js'
import { fases, padroes } from '../padroes.js'

defineProps({ atual: { type: String, required: true } })

const telaGrande = matchMedia('(min-width: 961px)').matches

const daFase = (fase) => padroes.filter((p) => p.fase === fase)
</script>

<template>
  <nav class="barra" aria-label="Todos os padrões">
    <details :open="telaGrande">
      <summary>Todos os padrões <span>{{ padroes.length }}</span></summary>
      <template v-for="fase in fases" :key="fase.id">
        <h2 :class="`fase-${fase.id}`">{{ fase.nome }}</h2>
        <ul :class="`fase-${fase.id}`">
          <li v-for="p in daFase(fase.id)" :key="p.id">
            <router-link
              :to="`/padroes/${p.slug}`"
              :class="{ lido: lidos.ids.includes(p.id) }"
              :aria-current="p.id === atual ? 'page' : undefined"
            >
              <span>{{ p.nome }}<span v-if="lidos.ids.includes(p.id) && p.id !== atual" class="oculto"> (já lido)</span></span>
            </router-link>
          </li>
        </ul>
      </template>
    </details>
  </nav>
</template>
