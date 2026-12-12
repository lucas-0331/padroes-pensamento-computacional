import catalogo from 'virtual:catalogo-padroes'

const telas = import.meta.glob('./views/padroes/*.vue', { import: 'default' })

export const padroes = catalogo
  .map(({ arquivo, ...padrao }) => ({ ...padrao, tela: telas[arquivo] }))
  .sort((a, b) => a.numero - b.numero)

export const buscarPorId = (id) => padroes.find((p) => p.id === id)

export const fases = [
  { id: 'antes', nome: 'Antes da aula', curto: 'Antes' },
  { id: 'durante', nome: 'Durante a aula', curto: 'Durante' },
]
