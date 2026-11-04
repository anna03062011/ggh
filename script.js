
function pegarCarrinho() {
    const carrinhoSalvo = localStorage.getItem("carrinho");

    if (carrinhoSalvo) {
        return JSON.parse(carrinhoSalvo);
    }

    return [];
}

function salvarCarrinho(carrinho) {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

const botoesAdicionar = document.querySelectorAll(".btn-carrinho[href='carrinho.html']");

for (let i = 0; i < botoesAdicionar.length; i++) {
    botoesAdicionar[i].addEventListener("click", function (event) {
        if (document.body.classList.contains("pagina-sabores") || document.body.classList.contains("pagina-inicio")) {
            event.preventDefault();
        }

        const card = this.closest(".produto-card");

        if (!card) return;

        const nomeProduto = card.querySelector("h3").textContent.trim();
        const carrinho = pegarCarrinho();

        carrinho.push(nomeProduto);
        salvarCarrinho(carrinho);

        const quantidadeBarraCarrinho = document.querySelector("#quantidade-barra-carrinho");

        if (quantidadeBarraCarrinho) {
            quantidadeBarraCarrinho.textContent = carrinho.length;
        }
    });
}

const quantidadeBarraCarrinho = document.querySelector("#quantidade-barra-carrinho");

if (quantidadeBarraCarrinho) {
    quantidadeBarraCarrinho.textContent = pegarCarrinho().length;
}

const listaCarrinho = document.querySelector("#lista-carrinho");
const areaPagamento = document.querySelector("#area-pagamento");

function atualizarCarrinho() {
    const produtosCarrinho = pegarCarrinho();
    const quantidadeCarrinho = document.querySelector("#quantidade-carrinho");
    const mensagemCarrinhoVazio = document.querySelector("#carrinho-vazio");

    if (!quantidadeCarrinho || !listaCarrinho || !mensagemCarrinhoVazio || !areaPagamento) return;

    quantidadeCarrinho.textContent = produtosCarrinho.length;
    listaCarrinho.replaceChildren();

    if (produtosCarrinho.length === 0) {
        mensagemCarrinhoVazio.hidden = false;
        areaPagamento.hidden = true;
    } else {
        mensagemCarrinhoVazio.hidden = true;
        areaPagamento.hidden = false;

        let j = 0;

        while (j < produtosCarrinho.length) {
            const item = document.createElement("li");

            item.className = "list-group-item";
            item.textContent = produtosCarrinho[j];

            listaCarrinho.appendChild(item);

            j++;
        }
    }
}

if (listaCarrinho) {
    atualizarCarrinho();

    const botaoLimpar = document.querySelector("#limpar-carrinho");

    if (botaoLimpar) {
        botaoLimpar.addEventListener("click", function () {
            localStorage.removeItem("carrinho");
            atualizarCarrinho();
        });
    }
}

function validarNome(valor) {
    return valor.trim().length >= 3;
}

function atualizarEstadoCampo(campo, valido) {
    campo.classList.toggle("is-invalid", !valido);

    if (valido) {
        campo.classList.add("is-valid");
        campo.classList.remove("is-invalid");
    } else {
        campo.classList.remove("is-valid");
    }
}

const formularioPagamento = document.querySelector("#form-pagamento");

if (formularioPagamento) {
    const campoNome = document.querySelector("#nome-cliente");
    const campoPagamento = document.querySelector("#forma-pagamento");

    campoNome.addEventListener("input", function () {
        atualizarEstadoCampo(campoNome, validarNome(campoNome.value));
    });

    campoPagamento.addEventListener("change", function () {
        atualizarEstadoCampo(campoPagamento, campoPagamento.value !== "");
    });

    formularioPagamento.addEventListener("submit", function (event) {
        event.preventDefault();

        const nome = campoNome.value.trim();
        const formaPagamento = campoPagamento.value;
        const confirmacaoPedido = document.querySelector("#confirmacao-pedido");

        const nomeValido = validarNome(nome);
        const pagamentoValido = formaPagamento !== "";

        atualizarEstadoCampo(campoNome, nomeValido);
        atualizarEstadoCampo(campoPagamento, pagamentoValido);

        if (!nomeValido || !pagamentoValido) {
            confirmacaoPedido.textContent = "Preencha os campos corretamente.";
            confirmacaoPedido.hidden = false;
            return;
        }

        confirmacaoPedido.textContent = "Obrigado, " + nome + "! Pedido de demonstração finalizado. Pagamento escolhido: " + formaPagamento + ".";
        confirmacaoPedido.hidden = false;

        formularioPagamento.reset();

        campoNome.classList.remove("is-valid");
        campoPagamento.classList.remove("is-valid");

        localStorage.removeItem("carrinho");
        atualizarCarrinho();
    });
}

const formularioContato = document.querySelector("#form-contato");

if (formularioContato) {
    const campoNomeContato = document.querySelector("#nome");
    const mensagemSucesso = document.querySelector("#mensagem-sucesso");

    campoNomeContato.addEventListener("input", function () {
        atualizarEstadoCampo(campoNomeContato, validarNome(campoNomeContato.value));
    });

    formularioContato.addEventListener("submit", function (event) {
        event.preventDefault();

        const nome = campoNomeContato.value.trim();
        const nomeValido = validarNome(nome);

        atualizarEstadoCampo(campoNomeContato, nomeValido);

        if (!nomeValido) {
            mensagemSucesso.textContent = "Digite um nome com pelo menos 3 caracteres.";
            mensagemSucesso.hidden = false;
            return;
        }

        mensagemSucesso.textContent = "Obrigado, " + nome + "! Sua mensagem foi preenchida.";
        mensagemSucesso.hidden = false;

        formularioContato.reset();
        campoNomeContato.classList.remove("is-valid");
    });
}
