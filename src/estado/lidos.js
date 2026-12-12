import { ref } from 'vue'
import { lerSalvo, salvar } from './armazenamento.js'

const CHAVE = 'padroes-pc:lidos'
const salvo = lerSalvo(CHAVE, {})

export const lidos = ref({
  ids: Array.isArray(salvo.ids) ? salvo.ids : [],
  ultimo: salvo.ultimo ?? null,
})

export const marcarLido = (id) => {
  const ids = lidos.value.ids.includes(id) ? lidos.value.ids : [...lidos.value.ids, id]
  lidos.value = { ids, ultimo: id }
  salvar(CHAVE, lidos.value)
}
