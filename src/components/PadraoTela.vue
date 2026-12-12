<script setup>
import { computed, watch } from 'vue'
import { usarSecaoAtiva, irParaSecao } from '../composables/usarSecaoAtiva.js'
import { usarTitulo } from '../composables/usarTitulo.js'
import { ligacoes } from '../dados/bncc.js'
import { fontesPesquisa } from '../estado/fontesPesquisa.js'
import { marcarLido } from '../estado/lidos.js'
import { buscarPorId, fases, padroes } from '../padroes.js'
import BarraPadroes from './BarraPadroes.vue'
import IconePadrao from './IconePadrao.vue'
import ChecagemAula from './padrao/ChecagemAula.vue'
import ExemploPratico from './padrao/ExemploPratico.vue'
import FontesDaPesquisa from './padrao/FontesDaPesquisa.vue'
import ReguaSecoes from './padrao/ReguaSecoes.vue'
import SumarioSecoes from './padrao/SumarioSecoes.vue'

const SECOES = [
  { id: 'problema', nome: 'O problema' },
  { id: 'forcas', nome: 'Por que é difícil' },
  { id: 'solucao', nome: 'A solução' },
  { id: 'analogia', nome: 'Para entender' },
  { id: 'aplicar', nome: 'Como aplicar' },
  { id: 'exemplo', nome: 'Exemplo prático' },
  { id: 'funcionou', nome: 'Como saber' },
  { id: 'evidencia', nome: 'Fontes da pesquisa' },
  { id: 'combina', nome: 'Combina com' },
]

const props = defineProps({ padrao: { type: Object, required: true } })

const posicao = computed(() => padroes.findIndex((p) => p.id === props.padrao.id))
const anterior = computed(() => padroes[posicao.value - 1])
const proximo = computed(() => padroes[posicao.value + 1])
const fase = computed(() => fases.find((f) => f.id === props.padrao.fase))
const bncc = computed(() => ligacoes[props.padrao.id])
const relacionados = computed(() =>
  props.padrao.relacionados.map((r) => ({ ...r, padrao: buscarPorId(r.id) })).filter((r) => r.padrao),
)
const secoes = computed(() => SECOES.filter((secao) => fontesPesquisa.value || secao.id !== 'evidencia'))

const { ativa, observar, reiniciar } = usarSecaoAtiva(secoes)

watch(fontesPesquisa, reiniciar)
watch(
  () => props.padrao.id,
  (id) => {
    ativa.value = 0
    marcarLido(id)
    observar()
  },
  { immediate: true },
)
usarTitulo(() => props.padrao.nome)
</script>

<template>
  <main id="conteudo" tabindex="-1" class="padrao" :class="`fase-${padrao.fase}`">
    <div class="padrao-grade">
      <BarraPadroes :atual="padrao.id" />

      <article class="padrao-texto">
        <header class="padrao-capa">
          <h1>{{ padrao.nome }}</h1>
          <IconePadrao :id="padrao.icone" />
          <p class="resumo">{{ padrao.resumo }}</p>
        </header>
        <div class="padrao-contexto">
          <p><strong>{{ fase.nome }}</strong></p>
          <button type="button" class="atalho-exemplo" @click="irParaSecao('exemplo')">
            {{ bncc ? 'Ir ao exemplo e às habilidades' : 'Ir ao exemplo prático' }}
          </button>
        </div>
        <label class="preferencia-fontes">
          <input v-model="fontesPesquisa" type="checkbox" />
          Mostrar fontes e notas da pesquisa
        </label>
        <p v-if="fontesPesquisa" class="dados-pesquisa">{{ padrao.id }} · {{ padrao.evidencia.itens.length }} artigos de apoio</p>
        <SumarioSecoes :secoes="secoes" />

        <section id="problema" tabindex="-1">
          <h2>O problema</h2>
          <p class="frase-grande">{{ padrao.problema.frase }}</p>
          <p>{{ padrao.problema.explicacao }}</p>
          <h3>Como isso aparece na sala</h3>
          <ul class="lista">
            <li v-for="item in padrao.problema.naSala" :key="item">{{ item }}</li>
          </ul>
        </section>

        <section id="forcas" tabindex="-1">
          <h2>Por que é difícil resolver</h2>
          <dl class="forcas">
            <div v-for="forca in padrao.forcas" :key="forca.titulo">
              <dt>{{ forca.titulo }}</dt>
              <dd>{{ forca.texto }}</dd>
            </div>
          </dl>
        </section>

        <section id="solucao" tabindex="-1" class="solucao">
          <h2>A solução</h2>
          <p class="frase-solucao">{{ padrao.solucao.frase }}</p>
          <p>{{ padrao.solucao.explicacao }}</p>
        </section>

        <section id="analogia" tabindex="-1">
          <h2>Para entender melhor</h2>
          <div class="analogia-destaque">
            <h3>{{ padrao.analogia.titulo }}</h3>
            <p v-for="paragrafo in padrao.analogia.texto.split('\n\n')" :key="paragrafo">{{ paragrafo }}</p>
            <dl v-if="padrao.analogia.demonstracao" class="comparacao analogia-demonstracao">
              <div v-for="(passo, indice) in padrao.analogia.demonstracao" :key="passo.rotulo" class="versao" :class="{ 'versao-forte': indice === 1 }">
                <dt>{{ passo.rotulo }}</dt>
                <dd>{{ passo.texto }}</dd>
              </div>
            </dl>
            <div class="analogia-ligacao">
              <h4>O que isso tem a ver com a aula?</h4>
              <p>{{ padrao.analogia.ligacao }}</p>
            </div>
          </div>
        </section>

        <section id="aplicar" tabindex="-1">
          <h2>Como aplicar</h2>
          <ol class="passos">
            <li v-for="passo in padrao.passos" :key="passo.titulo">
              <b>{{ passo.titulo }}</b>
              <span>{{ passo.texto }}</span>
            </li>
          </ol>
        </section>

        <ExemploPratico :exemplo="padrao.exemplo" :bncc="bncc" />

        <section id="funcionou" tabindex="-1">
          <h2>Como saber que funcionou</h2>
          <ChecagemAula :funcionou="padrao.funcionou" />
        </section>

        <FontesDaPesquisa v-if="fontesPesquisa" :evidencia="padrao.evidencia" />

        <section id="combina" tabindex="-1">
          <h2>Combina com</h2>
          <ul class="relacionados">
            <li v-for="relacionado in relacionados" :key="relacionado.id">
              <router-link :to="`/padroes/${relacionado.padrao.slug}`">{{ relacionado.padrao.nome }}</router-link>
              <span>{{ relacionado.porque }}</span>
            </li>
          </ul>
        </section>

        <nav class="vizinhos" aria-label="Padrão anterior e próximo">
          <router-link v-if="anterior" :to="`/padroes/${anterior.slug}`" rel="prev"><small>Anterior</small>{{ anterior.nome }}</router-link>
          <router-link v-if="proximo" :to="`/padroes/${proximo.slug}`" rel="next"><small>Próximo</small>{{ proximo.nome }}</router-link>
        </nav>
      </article>

      <ReguaSecoes :secoes="secoes" :ativa="ativa" />
    </div>
  </main>
</template>
