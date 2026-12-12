<script setup>
import { useId } from 'vue'

defineProps({ perguntas: { type: Array, required: true } })

const id = useId()
</script>

<template>
  <div class="sondagem">
    <fieldset v-for="(pergunta, indice) in perguntas" :key="pergunta">
      <legend>{{ pergunta }}</legend>
      <div class="opcoes-sondagem">
        <label v-for="opcao in ['Sim', 'Não']" :key="opcao">
          <input type="radio" :name="`${id}-${indice}`" :value="opcao" />
          {{ opcao }}
        </label>
      </div>
    </fieldset>
  </div>
</template>
