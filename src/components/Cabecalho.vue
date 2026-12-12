<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const naBncc = computed(() => route.name === 'bncc')
const emUmPadrao = computed(() => route.name !== 'inicio' && !naBncc.value)

const pularParaConteudo = () => {
  const conteudo = document.getElementById('conteudo')
  conteudo?.focus()
  conteudo?.scrollIntoView()
}
</script>

<template>
  <header class="topo">
    <a class="pular" href="#conteudo" @click.prevent="pularParaConteudo">Pular para o conteúdo</a>
    <div class="topo-linha">
      <div class="identidade-topo">
        <router-link class="marca" to="/"><b>PAEPC</b></router-link>
        <small class="marca-descricao">Padrões de Apoio ao Ensino de Pensamento Computacional</small>
      </div>
      <nav class="menu-principal" aria-label="Navegação principal">
        <router-link to="/" :class="{ atual: !naBncc }" :aria-current="emUmPadrao ? 'location' : undefined">Padrões</router-link>
        <router-link :to="{ name: 'bncc', params: { ano: 6 } }" :class="{ atual: naBncc }" :aria-current="naBncc ? 'location' : undefined">BNCC</router-link>
      </nav>
    </div>
  </header>
</template>
