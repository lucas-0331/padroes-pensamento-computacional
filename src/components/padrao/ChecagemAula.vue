<script setup>
defineProps({ funcionou: { type: Object, required: true } })
</script>

<template>
  <p class="frase-grande">{{ funcionou.frase }}</p>
  <div v-if="funcionou.verificacao" class="checagem-aula">
    <h3>Uma forma de conferir na prática</h3>
    <div class="checagem-principal">
      <div class="checagem-tarefa">
        <h4>Proponha</h4>
        <ol v-if="funcionou.verificacao.etapas" class="checagem-etapas">
          <li v-for="etapa in funcionou.verificacao.etapas" :key="etapa.rotulo">
            <strong>{{ etapa.rotulo }}</strong>
            <span>{{ etapa.pedido }}</span>
          </li>
        </ol>
        <p v-else>{{ funcionou.verificacao.proponha }}</p>
      </div>
      <div class="checagem-observacao">
        <h4>O que observar</h4>
        <dl v-if="funcionou.verificacao.etapas" class="checagem-resultados">
          <div v-for="etapa in funcionou.verificacao.etapas" :key="etapa.rotulo">
            <dt>{{ etapa.rotulo }}</dt>
            <dd><strong>{{ etapa.resultado }}</strong><span>{{ etapa.sinal }}</span></dd>
          </div>
        </dl>
        <p v-else>{{ funcionou.verificacao.procure }}</p>
      </div>
    </div>
    <aside class="checagem-ajuste">
      <h4>Se a turma travar</h4>
      <p>{{ funcionou.verificacao.ajuste }}</p>
    </aside>
  </div>

  <details class="outros-sinais" :open="!funcionou.verificacao">
    <summary>{{ funcionou.verificacao ? 'Outros sinais para observar' : 'Sinais para observar' }}</summary>
    <ul class="sinais">
      <li v-for="s in funcionou.sinais" :key="s.observe">
        <strong>{{ s.observe }}</strong>
        <p>{{ s.significa }}</p>
      </li>
    </ul>
    <p class="atencao">{{ funcionou.alerta }}</p>
  </details>
</template>
