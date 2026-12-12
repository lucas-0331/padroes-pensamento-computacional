<script setup>
import { ref } from 'vue'
import EvidenciaPainel from './EvidenciaPainel.vue'

defineProps({ evidencia: { type: Object, required: true } })

const itemAberto = ref(null)
</script>

<template>
  <section id="evidencia" tabindex="-1">
    <h2>A evidência nos artigos</h2>
    <p>{{ evidencia.resumo }}</p>
    <p class="instrucao">Clique em um artigo para ver o trecho que sustenta a solução.</p>
    <ul class="evidencias">
      <li v-for="item in evidencia.itens" :key="item.artigo">
        <button type="button" @click="itemAberto = item">
          <b>{{ item.artigo }}</b>
          <span>{{ item.oQueMostra }}</span>
        </button>
      </li>
    </ul>
    <p class="atencao"><b>Limite da evidência:</b> {{ evidencia.ressalva }}</p>
    <EvidenciaPainel :item="itemAberto" @fechar="itemAberto = null" />
  </section>
</template>
