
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

botoesAdicionar.forEach(function (botao) {
    botao.addEventListener("click", function (event) {==
        if (document.body.classList.contains("pagina-sabores") || document.body.classList.contains("pagina-inicio")) {
            event.preventDefault();
        }

        const produto = this.closest(".produto-card");

        if (!produto) return;

        const nome = produto.querySelector("h3").textContent.trim();
        const carrinho = pegarCarrinho();

        carrinho.push(nome);
        salvarCarrinho(carrinho);

        const quantidade = document.querySelector("#quantidade-barra-carrinho");

        if (quantidade) {
            quantidade.textContent = carrinho.length;
        }
    });
});

const quantidadeBarra = document.querySelector("#quantidade-barra-carrinho");

if (quantidadeBarra) {
    quantidadeBarra.textContent = pegarCarrinho().length;
}

const listaCarrinho = document.querySelector("#lista-carrinho");
const areaPagamento = document.querySelector("#area-pagamento");

function atualizarCarrinho() {
    const carrinho = pegarCarrinho();
    const quantidade = document.querySelector("#quantidade-carrinho");
    const carrinhoVazio = document.querySelector("#carrinho-vazio");
    const total = document.querySelector("#total-carrinho");

    if (!quantidade || !listaCarrinho || !carrinhoVazio || !areaPagamento) return;

    quantidade.textContent = carrinho.length;

    if (total) {
        total.textContent = "Total: " + (carrinho.length * 10).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    const quantidadeBarra = document.querySelector("#quantidade-barra-carrinho");

    if (quantidadeBarra) {
        quantidadeBarra.textContent = carrinho.length;
    }

    listaCarrinho.replaceChildren();

    if (carrinho.length === 0) {
        carrinhoVazio.hidden = false;
        areaPagamento.hidden = true;
    } else {
        carrinhoVazio.hidden = true;
        areaPagamento.hidden = false;

        let i = 0;

        while (i < carrinho.length) {
            const item = document.createElement("li");
            const nome = document.createElement("span");
            const botaoRemover = document.createElement("button");
            const indice = i;

            item.className = "list-group-item item-carrinho";
            nome.textContent = carrinho[i];

            botaoRemover.className = "btn-remover-item";
            botaoRemover.type = "button";
            botaoRemover.textContent = "Remover";
            botaoRemover.setAttribute("aria-label", "Remover " + carrinho[i] + " do carrinho");

            botaoRemover.addEventListener("click", function () {
                const carrinhoAtualizado = pegarCarrinho();

                carrinhoAtualizado.splice(indice, 1);
                salvarCarrinho(carrinhoAtualizado);
                atualizarCarrinho();
            });

            item.append(nome, botaoRemover);
            listaCarrinho.appendChild(item);

            i++;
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

function validarNome(nome) {
    return nome.trim().length >= 3;
}

function atualizarEstadoCampo(campo, valido) {
    campo.classList.toggle("is-invalid", !valido);

    if (valido) {
        campo.classList.add("is-valid");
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
        const pagamento = campoPagamento.value;
        const confirmacao = document.querySelector("#confirmacao-pedido");

        const nomeValido = validarNome(nome);
        const pagamentoValido = pagamento !== "";

        atualizarEstadoCampo(campoNome, nomeValido);
        atualizarEstadoCampo(campoPagamento, pagamentoValido);

        if (!nomeValido || !pagamentoValido) {
            confirmacao.textContent = "Preencha os campos corretamente.";
            confirmacao.hidden = false;
            return;
        }

        confirmacao.textContent = "Obrigado, " + nome + "! Pedido finalizado com sucesso. Forma de pagamento " + pagamento + ".";
        confirmacao.hidden = false;

        formularioPagamento.reset();

        campoNome.classList.remove("is-valid");
        campoPagamento.classList.remove("is-valid");

        localStorage.removeItem("carrinho");
        atualizarCarrinho();
    });
}

const formularioContato = document.querySelector("#form-contato");

if (formularioContato) {
    const campoNome = document.querySelector("#nome");
    const mensagem = document.querySelector("#mensagem-sucesso");

    campoNome.addEventListener("input", function () {
        atualizarEstadoCampo(campoNome, validarNome(campoNome.value));
    });

    formularioContato.addEventListener("submit", function (event) {
        event.preventDefault();

        const nome = campoNome.value.trim();
        const nomeValido = validarNome(nome);

        atualizarEstadoCampo(campoNome, nomeValido);

        if (!nomeValido) {
            mensagem.textContent = "Digite um nome com pelo menos 3 caracteres.";
            mensagem.hidden = false;
            return;
        }

        mensagem.textContent = "Obrigado, " + nome + "! Recebemos sua mensagem.";
        mensagem.hidden = false;

        formularioContato.reset();
        campoNome.classList.remove("is-valid");
    });
}
