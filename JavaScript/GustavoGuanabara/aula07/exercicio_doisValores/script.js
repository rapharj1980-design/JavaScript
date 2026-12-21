const campoTelas = document.getElementById("telas");
const campoBaterias = document.getElementById("baterias")
const botao = document.getElementById("calcular")
const saida = document.getElementById("saida")

// const campoTelas = document.getElementById('telas')
// const campoBaterias = document.getElementById('baterias')
// const botao = document.getElementById('calcular')
// const saida = document.getElementById('saida')

botao.addEventListener('click', () => {
  const telas = Number(campoTelas.value)
  const baterias = Number(campoBaterias.value)

  const total = telas + baterias

  saida.textContent = 'Total de peças: ' + total
})
