import { nextTick, onBeforeUnmount, ref } from 'vue'

export const usarSecaoAtiva = (secoes) => {
  const ativa = ref(0)
  let observador = null

  const observar = async () => {
    observador?.disconnect()
    await nextTick()
    const visiveis = new Map()
    observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) visiveis.set(entrada.target.id, entrada.isIntersecting)
        const primeira = secoes.value.findIndex((secao) => visiveis.get(secao.id))
        if (primeira >= 0) ativa.value = primeira
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    for (const secao of secoes.value) {
      const elemento = document.getElementById(secao.id)
      if (elemento) observador.observe(elemento)
    }
  }

  const reiniciar = () => {
    ativa.value = Math.min(ativa.value, secoes.value.length - 1)
    observar()
  }

  onBeforeUnmount(() => observador?.disconnect())

  return { ativa, observar, reiniciar }
}

export const irParaSecao = (id) => {
  const secao = document.getElementById(id)
  if (!secao) return
  const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)').matches
  secao.focus({ preventScroll: true })
  secao.scrollIntoView({ behavior: movimentoReduzido ? 'auto' : 'smooth' })
}
