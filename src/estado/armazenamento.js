export const lerSalvo = (chave, valorPadrao) => {
  try {
    const salvo = localStorage.getItem(chave)
    return salvo === null ? valorPadrao : JSON.parse(salvo)
  } catch {
    return valorPadrao
  }
}

export const salvar = (chave, valor) => {
  try {
    localStorage.setItem(chave, JSON.stringify(valor))
  } catch {}
}
