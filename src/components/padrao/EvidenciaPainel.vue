<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import artigos from '../../dados/artigos.json'

const ENDERECO_ARTIGOS = 'https://lucascostasilva.com/padroes/artigos/'

const props = defineProps({ item: { type: Object, default: null } })
const emit = defineEmits(['fechar'])

const dialogo = ref(null)
const artigo = computed(() => props.item && artigos[props.item.artigo])
const enderecoPdf = computed(() => `${ENDERECO_ARTIGOS}${props.item.artigo}.pdf#page=${props.item.pagina}`)

const sincronizar = async () => {
  if (!dialogo.value) return
  if (props.item) {
    await nextTick()
    if (!dialogo.value.open) dialogo.value.showModal()
  } else if (dialogo.value.open) {
    dialogo.value.close()
  }
}

const fecharAoClicarFora = (evento) => {
  if (evento.target === dialogo.value) emit('fechar')
}

watch(() => props.item, sincronizar)
onMounted(sincronizar)
</script>

<template>
  <dialog ref="dialogo" class="painel" aria-labelledby="painel-titulo" @close="emit('fechar')" @click="fecharAoClicarFora">
    <template v-if="item && artigo">
      <div class="painel-topo">
        <h2 id="painel-titulo">{{ item.artigo }}: o que o artigo diz</h2>
        <button type="button" class="fechar" @click="emit('fechar')">Fechar</button>
      </div>
      <div class="painel-corpo">
        <p v-if="artigo.talvez" class="painel-talvez"><b>Artigo marcado como "talvez":</b> fora dos 62 incluídos, porque não ficou claro se atende a todos os critérios (como a etapa de ensino). Serve como pista, não como evidência.</p>
        <p class="painel-mostra">{{ item.oQueMostra }}</p>
        <figure class="citacao">
          <blockquote>“{{ item.trecho }}”</blockquote>
          <figcaption>Página {{ item.pagina }} do PDF</figcaption>
        </figure>
        <a class="botao" :href="enderecoPdf" target="_blank" rel="noopener">Abrir o artigo nesta página</a>
        <dl class="ficha">
          <div><dt>Título</dt><dd>{{ artigo.titulo }}</dd></div>
          <div><dt>Autores</dt><dd>{{ artigo.autores || 'Conferir no PDF' }}</dd></div>
          <div><dt>Ano</dt><dd>{{ artigo.ano }}</dd></div>
          <div><dt>Veículo</dt><dd>{{ artigo.veiculo }}</dd></div>
          <div v-if="artigo.doi"><dt>DOI</dt><dd><a :href="`https://doi.org/${artigo.doi}`" target="_blank" rel="noopener">{{ artigo.doi }}</a></dd></div>
        </dl>
      </div>
    </template>
  </dialog>
</template>
