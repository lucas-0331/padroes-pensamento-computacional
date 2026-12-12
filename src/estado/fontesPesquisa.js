import { ref, watch } from 'vue'
import { lerSalvo, salvar } from './armazenamento.js'

const CHAVE = 'padroes-pc:fontes-pesquisa'

export const fontesPesquisa = ref(lerSalvo(CHAVE, false) === true)

watch(fontesPesquisa, (visiveis) => salvar(CHAVE, visiveis))
