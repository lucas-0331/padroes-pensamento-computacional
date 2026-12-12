<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AnosBncc from '../components/AnosBncc.vue'
import { usarTitulo } from '../composables/usarTitulo.js'
import IconePadrao from '../components/IconePadrao.vue'
import { situacoes } from '../dados/situacoes.js'
import { ligacoes } from '../dados/bncc.js'
import { lidos } from '../estado/lidos.js'
import { buscarPorId, fases, padroes } from '../padroes.js'

const route = useRoute()
const router = useRouter()
const busca = ref(null)
const termo = computed(() => String(route.query.busca ?? ''))
const fase = computed(() => String(route.query.momento ?? ''))
const situacao = computed(() => String(route.query.situacao ?? ''))
const ultimo = computed(() => buscarPorId(lidos.value.ultimo))
const normalizar = (texto) => texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
const textoPesquisavel = (p) => [
  p.id, p.nome, p.resumo, p.problema.frase, p.problema.explicacao, p.solucao.frase, p.exemplo.titulo,
  ...(ligacoes[p.id]?.habilidades ?? []),
].join(' ')
const indice = padroes.map((padrao) => ({ padrao, texto: normalizar(textoPesquisavel(padrao)) }))
const nomeDaFase = (id) => fases.find((f) => f.id === id).nome
const resultados = computed(() => {
  const palavras = normalizar(termo.value.trim()).split(/\s+/).filter(Boolean)
  const ids = situacoes.find((s) => s.texto === situacao.value)?.padroes
  return indice.filter(({ padrao, texto }) =>
    (!fase.value || padrao.fase === fase.value) &&
    (!ids || ids.includes(padrao.id)) &&
    palavras.every((palavra) => texto.includes(palavra)),
  ).map(({ padrao }) => padrao)
})

const filtrar = (campo, valor) => {
  router.replace({ query: { ...route.query, [campo]: valor || undefined } })
}
const limparFiltros = () => {
  router.replace({ query: {} })
  busca.value?.focus()
}

usarTitulo(() => 'Padrões de Apoio ao Ensino de Pensamento Computacional')
</script>

<template>
  <main id="conteudo" class="pagina" tabindex="-1">
    <section class="catalogo-capa" aria-labelledby="catalogo-titulo">
      <div>
        <h1 id="catalogo-titulo">Pensamento Computacional na sala de aula</h1>
        <p>Como trabalhar Pensamento Computacional quando o tempo é curto, há poucos computadores ou a turma avança em ritmos diferentes? Os padrões deste site mostram o que você pode fazer nessas situações, com exemplos para adaptar à sua aula.</p>
      </div>
      <aside class="atalho-bncc" aria-labelledby="atalho-titulo">
        <h2 id="atalho-titulo">Planeje pela BNCC</h2>
        <p>Escolha o ano para consultar as habilidades e encontrar padrões relacionados.</p>
        <AnosBncc />
      </aside>
    </section>

    <section class="catalogo" aria-labelledby="catalogo-lista">
      <header class="catalogo-cabeca">
        <h2 id="catalogo-lista">Explore os padrões</h2>
        <p v-if="ultimo">Continue a leitura de <router-link :to="{ name: ultimo.id }">{{ ultimo.nome }}</router-link></p>
      </header>
      <div class="filtros" role="search" aria-label="Filtrar padrões">
        <label>
          Buscar
          <input ref="busca" type="search" :value="termo" placeholder="Ex.: tempo, algoritmo ou EF06CO02" @input="filtrar('busca', $event.target.value)" />
        </label>
        <label>
          Momento da aula
          <select :value="fase" @change="filtrar('momento', $event.target.value)">
            <option value="">Todos os momentos</option>
            <option v-for="item in fases" :key="item.id" :value="item.id">{{ item.nome }}</option>
          </select>
        </label>
        <label>
          Situação da turma
          <select :value="situacao" @change="filtrar('situacao', $event.target.value)">
            <option value="">Todas as situações</option>
            <option v-for="item in situacoes" :key="item.texto">{{ item.texto }}</option>
          </select>
        </label>
      </div>
      <div class="estado-filtros">
        <p role="status">{{ resultados.length }} {{ resultados.length === 1 ? 'padrão encontrado' : 'padrões encontrados' }}</p>
        <button v-if="termo || fase || situacao" type="button" @click="limparFiltros">Limpar filtros</button>
      </div>
      <ul v-if="resultados.length" class="catalogo-lista">
        <li v-for="p in resultados" :key="p.id" :class="`fase-${p.fase}`">
          <router-link class="cartao-padrao" :to="{ name: p.id }">
            <span class="cartao-icone"><IconePadrao :id="p.icone" aria-hidden="true" /></span>
            <span class="cartao-texto">
              <span class="cartao-meta">{{ nomeDaFase(p.fase) }}<template v-if="ligacoes[p.id]"> · Exemplo sugerido para o {{ ligacoes[p.id].ano }}º ano</template></span>
              <strong>{{ p.nome }}</strong>
              <span>{{ p.problema.frase }}</span>
            </span>
            <span class="seta-link" aria-hidden="true"></span>
          </router-link>
        </li>
      </ul>
      <p v-else class="vazio">Experimente outra palavra ou limpe um dos filtros.</p>
    </section>
    <section class="nota-catalogo" aria-labelledby="nota-titulo">
      <h2 id="nota-titulo">Versão para avaliação</h2>
      <p>Os exemplos foram elaborados a partir de relatos de escolas brasileiras. A aplicação das propostas em sala ainda precisa ser avaliada.</p>
    </section>
  </main>
</template>
