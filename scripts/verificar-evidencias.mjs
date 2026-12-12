import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import vm from 'node:vm'

const raiz = new URL('..', import.meta.url).pathname
const pastaPadroes = raiz + 'src/views/padroes/'
const pastaArtigos = raiz + '.artigos/'
const origemArtigos = 'https://lucascostasilva.com/padroes/artigos/'

const normalizar = (texto) =>
  texto.replace(/ı/g, 'i').normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '')

const baixarSeFaltar = async (id) => {
  const arquivo = `${pastaArtigos}${id}.pdf`
  if (!existsSync(arquivo)) {
    const resposta = await fetch(`${origemArtigos}${id}.pdf`)
    if (!resposta.ok) throw new Error(`${id}: download falhou (${resposta.status})`)
    writeFileSync(arquivo, Buffer.from(await resposta.arrayBuffer()))
  }
  return arquivo
}

const paginasPorArtigo = new Map()
const paginasDe = async (id) => {
  if (!paginasPorArtigo.has(id)) {
    const texto = execFileSync('pdftotext', [await baixarSeFaltar(id), '-'], { encoding: 'utf8', maxBuffer: 1 << 26 })
    paginasPorArtigo.set(id, texto.split('\f').map(normalizar))
  }
  return paginasPorArtigo.get(id)
}

mkdirSync(pastaArtigos, { recursive: true })
let total = 0
let problemas = 0

for (const nome of readdirSync(pastaPadroes).filter((f) => f.endsWith('.vue')).sort()) {
  const objeto = readFileSync(pastaPadroes + nome, 'utf8').match(/export const padrao = (\{[\s\S]*?\n\})\n/)
  const padrao = vm.runInNewContext(`(${objeto[1]})`)

  for (const item of padrao.evidencia.itens) {
    total++
    const paginas = await paginasDe(item.artigo)
    const trecho = normalizar(item.trecho)
    const pagina = paginas.findIndex((p) => p.includes(trecho)) + 1
    const entreDuasPaginas = !pagina && paginas.some((p, i) => (p + (paginas[i + 1] || '')).includes(trecho))

    if (!pagina && !entreDuasPaginas) {
      problemas++
      console.log(`NÃO ENCONTRADO ${padrao.id} ${item.artigo}: ${item.trecho.slice(0, 70)}`)
    } else if (pagina && pagina !== item.pagina) {
      problemas++
      console.log(`PÁGINA ${padrao.id} ${item.artigo}: informada ${item.pagina}, encontrada ${pagina}`)
    }
  }
}

console.log(`${total} trechos conferidos, ${problemas} problemas`)
process.exit(problemas ? 1 : 0)
