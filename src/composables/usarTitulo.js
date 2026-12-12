import { watchEffect } from 'vue'

export const usarTitulo = (titulo) => {
  watchEffect(() => {
    document.title = `${titulo()} | PAEPC`
  })
}
