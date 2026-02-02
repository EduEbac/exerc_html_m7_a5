const campoA = document.getElementById('campo-a');
const campoB = document.getElementById('campo-b');
const form = document.querySelector('form');

form.addEventListener('submit', function(e){
    e.preventDefault();

    resultado = document.querySelector('.resultado');
    const soma = parseInt(campoA.value) + parseInt(campoB.value)
    resultado.innerHTML = soma;
})

