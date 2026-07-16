




const botoes = document.querySelectorAll("button");

const display = document.querySelector(".display");

botoes.forEach(botao => {

    botao.addEventListener("click", () => {

        console.log(botao.dataset.value);

    });

});