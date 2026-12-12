import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { runInNewContext } from 'node:vm'

export default function catalogoPadroes() {
  const id = 'virtual:catalogo-padroes'
  const resolvido = '\0' + id
  let pasta

  return {
    name: 'catalogo-padroes',
    configResolved(config) {
      pasta = resolve(config.root, 'src/views/padroes')
    },
    resolveId(fonte) {
      if (fonte === id) return resolvido
    },
    load(modulo) {
      if (modulo !== resolvido) return
      const catalogo = readdirSync(pasta)
        .filter((nome) => nome.endsWith('.vue'))
        .map((nome) => {
          const arquivo = join(pasta, nome)
          this.addWatchFile(arquivo)
          const fonte = readFileSync(arquivo, 'utf8')
          const objeto = fonte.match(/export const padrao = (\{[\s\S]*?\n\})\n/)?.[1]
          if (!objeto) this.error(`Objeto padrao não encontrado em ${nome}`)
          const { id, numero, slug, nome: titulo, fase, icone, resumo, problema, solucao, exemplo } =
            runInNewContext(`(${objeto})`, {}, { filename: arquivo })
          return {
            id, numero, slug, nome: titulo, fase, icone, resumo,
            arquivo: `./views/padroes/${nome}`,
            problema: { frase: problema.frase, explicacao: problema.explicacao },
            solucao: { frase: solucao.frase },
            exemplo: { titulo: exemplo.titulo },
          }
        })
      return `export default ${JSON.stringify(catalogo)}`
    },
    configureServer(server) {
      server.watcher.on('all', (evento, arquivo) => {
        if (!['add', 'change', 'unlink'].includes(evento) || !arquivo.startsWith(pasta + '/') || !arquivo.endsWith('.vue')) return
        const modulo = server.moduleGraph.getModuleById(resolvido)
        if (modulo) server.moduleGraph.invalidateModule(modulo)
        server.ws.send({ type: 'full-reload' })
      })
    },
  }
}
