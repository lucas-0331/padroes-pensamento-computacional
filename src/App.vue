<script setup>
import { nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import Cabecalho from './components/Cabecalho.vue'
const route = useRoute()
watch(() => route.path, async () => {
  await nextTick()
  if (!route.hash) document.getElementById('conteudo')?.focus({ preventScroll: true })
})
</script>

<template>
  <Cabecalho />
  <router-view />
  <footer class="rodape">
    <div>
      <span>Lucas Costa Silva · Trabalho de Conclusão de Curso em Ciência da Computação</span>
      <span>IFSULDEMINAS, Campus Muzambinho · 2026</span>
    </div>
  </footer>
</template>
