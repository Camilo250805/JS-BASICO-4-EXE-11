let total = 0;

let produtos = document.querySelectorAll(".produto");
let lista = document.getElementById("listaProdExe11");
let valorCompra = document.getElementById("valorCompraExe11");

let itensSelecionados = {};

for (let i = 0; i < produtos.length; i++) {
    produtos[i].addEventListener("click", selecionarProduto);
}

function selecionarProduto() {

    let descricao = this.dataset.descr;
    let preco = parseFloat(this.dataset.preco);

    // Se já foi selecionado, remove
    if (itensSelecionados[descricao]) {

        total -= itensSelecionados[descricao].subtotal;

        lista.removeChild(itensSelecionados[descricao].elemento);

        delete itensSelecionados[descricao];

        valorCompra.innerText = "R$ " + total;

        this.style.border = "";

    } else {

        let quantidade = parseInt(
            prompt("Informe a quantidade:")
        );

        if (isNaN(quantidade) || quantidade <= 0) {
            return;
        }

        let subtotal = preco * quantidade;

        let li = document.createElement("li");

        li.innerText =
            descricao +
            " - " +
            quantidade +
            " un. - R$ " +
            subtotal;

        lista.appendChild(li);

        itensSelecionados[descricao] = {
            elemento: li,
            subtotal: subtotal
        };

        total += subtotal;

        valorCompra.innerText = "R$ " + total;

        this.style.border = "3px solid green";
    }
}