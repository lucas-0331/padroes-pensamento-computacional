<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { anoDaHabilidade, eixos, fonteBncc, habilidades, ligacoes } from '../dados/bncc.js'
import { padroes } from '../padroes.js'
import AnosBncc from '../components/AnosBncc.vue'
import { usarTitulo } from '../composables/usarTitulo.js'

const route = useRoute()
const router = useRouter()
const ano = computed(() => Number(route.params.ano))
const lista = computed(() => Object.entries(habilidades)
  .filter(([codigo]) => anoDaHabilidade(codigo) === ano.value)
  .map(([codigo, habilidade]) => ({
    codigo,
    ...habilidade,
    padroes: padroes.filter((p) => ligacoes[p.id]?.habilidades.includes(codigo)),
  })))
const totalComExemplo = computed(() => lista.value.filter((item) => item.padroes.length).length)
const somenteComExemplo = computed(() => {
  if (!totalComExemplo.value || route.query.exemplos === 'nao') return false
  const habilidadeDireta = lista.value.find((item) => `#${item.codigo}` === route.hash)
  return !habilidadeDireta || habilidadeDireta.padroes.length > 0
})
const grupos = computed(() => Object.entries(eixos).map(([id, nome]) => ({
  id,
  nome,
  itens: lista.value.filter((item) => item.eixo === id && (!somenteComExemplo.value || item.padroes.length)),
})).filter((grupo) => grupo.itens.length))

const totalExibido = computed(() => grupos.value.reduce((total, grupo) => total + grupo.itens.length, 0))

const filtrar = (evento) => {
  router.replace({ query: { ...route.query, exemplos: evento.target.checked ? undefined : 'nao' }, hash: '' })
}

usarTitulo(() => `BNCC Computação · ${ano.value}º ano`)
</script>

<template>
  <main id="conteudo" class="pagina pagina-bncc" tabindex="-1">
    <header class="bncc-capa">
      <h1>BNCC Computação</h1>
      <p>Consulte as habilidades do 6º ao 9º ano e veja quais padrões de ensino podem ajudar a trabalhá-las.</p>
      <a class="anexo-bncc" :href="fonteBncc" target="_blank" rel="noopener">
        Anexo oficial da BNCC (PDF)<span class="oculto">, abre em nova aba</span>
      </a>
    </header>

    <AnosBncc class="anos-bncc" rotulo="Ano escolar" />

    <div class="bncc-controles">
      <div>
        <h2>{{ ano }}º ano</h2>
        <p>
          {{ lista.length }} habilidades
          <template v-if="totalComExemplo"> · {{ totalComExemplo }} com padrão relacionado</template>
        </p>
      </div>
      <label v-if="totalComExemplo"><input type="checkbox" :checked="somenteComExemplo" @change="filtrar" /> Mostrar só habilidades com padrão</label>
    </div>
    <p v-if="!totalComExemplo" class="bncc-em-breve">A relação entre os padrões de ensino e as habilidades do {{ ano }}º ano ainda está em desenvolvimento. Você já pode consultar as habilidades oficiais abaixo.</p>
    <p class="bncc-criterio">O ano da habilidade vem da BNCC. O contexto de cada exemplo é uma sugestão de aplicação. Você pode adaptar a estratégia ao conteúdo e à turma.</p>
    <p class="oculto" role="status">{{ totalExibido }} habilidades exibidas</p>

    <section v-for="grupo in grupos" :key="grupo.id" class="eixo-bncc" :aria-labelledby="grupo.id">
      <h3 :id="grupo.id">{{ grupo.nome }}</h3>
      <ul class="habilidades" :class="{ 'habilidades-sem-exemplos': !totalComExemplo }">
        <li v-for="item in grupo.itens" :id="item.codigo" :key="item.codigo" class="habilidade" tabindex="-1">
          <div>
            <h4>{{ item.codigo }}</h4>
            <p>{{ item.texto }}</p>
          </div>
          <div v-if="totalComExemplo" class="habilidade-padroes">
            <template v-if="item.padroes.length">
              <strong>{{ item.padroes.length === 1 ? 'Padrão relacionado' : 'Padrões relacionados' }}</strong>
              <ul>
                <li v-for="p in item.padroes" :key="p.id">
                  <router-link class="habilidade-link" :to="{ name: p.id }">
                    <span class="habilidade-link-nome">{{ p.nome }}</span>
                    <small>Contexto sugerido · {{ ligacoes[p.id].ano }}º ano · {{ ligacoes[p.id].disciplina }}</small>
                    <span class="habilidade-link-acao">Abrir padrão</span>
                  </router-link>
                </li>
              </ul>
            </template>
            <p v-else>Sem padrão vinculado</p>
          </div>
        </li>
      </ul>
    </section>
  </main>
</template>
