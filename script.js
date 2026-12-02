
// Endereço da API Python (Flask)
const API_URL = "http://localhost:5000/itens";

// Ao carregar a página, busca os itens e configura o formulário
document.addEventListener("DOMContentLoaded", () => {
    carregarItens();

    document.getElementById("form-cadastro").addEventListener("submit", cadastrarItem);
});

//===========================================
// [R] READ - Requisição GET para listar todos os itens
//===========================================
async function carregarItens() {
    try {
        const resposta = await fetch(API_URL);
        const itens = await resposta.json();

        const tabela = document.getElementById("tabela-itens");
        tabela.innerHTML = "";

        itens.forEach(item => {
            const tr = document.createElement("tr");

            const botaoacao = item.status === "disponivel"
                ? `<button onclick="devolveritem(${item.id})">devolver</button>`
                : `<span>retirado por:<b>${item.retirado_por}</b></span>`;

            tr.innerHTML = `
                <td>${item.id}</td>
                <td>${item.titulo}</td>
                <td>${item.descricao || "-"}</td>
                <td>${item.local_encontrado}</td>
                <td>${item.data_encontro}</td>
                <td>${item.status}</td>
                <td>${botaoacao}
                    <button onclick="deletaritem(${item.id})" style="background: #b91c1c;">Excluir</button>
                </td>
            `;

            tabela.appendChild(tr);
        });

    } catch (erro) {
        console.error("Erro ao conectar com a API: python", erro);
    }
}

//===========================================
// [C] CREATE - Requisição POST enviado JSON para cadastrar
//===========================================
async function cadastrarItem(evento) {
    evento.preventDefault();

    const novoitem = {
        titulo: document.getElementById("titulo").value,
        descricao: document.getElementById("descricao").value,
        local_encontro: document.getElementById("local_encontro").value,
        data_encontro: document.getElementById("data_encontro").value,
    };

    try {
        const resposta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoitem)
        });

        if (resposta.ok) {
            document.getElementById("form-cadastro").reset();
            carregarItens();
        } else {
            const erro = await resposta.json();
            alert("Erro ao cadastrar: " + (erro.mensagem || "Erro desconhecido"));
        }

    } catch (erro) {
        console.error("Erro ao cadastrar item:", erro);
        alert("Não foi possível conectar ao servidor Python.");
    }
}

//===========================================
// [U] UPDATE - Requisição PUT para registrar devolução
//===========================================
async function devolveritem(id) {
    const nomepessoa = prompt("Digite o nome da pessoa que retirou o item:");
    if (!nomepessoa) return;

    const resposta = await fetch(`${API_URL}/${id}/devolver`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ retirado_por: nomepessoa })
    });

    if (resposta.ok) {
        carregarItens();
    } else {
        alert("Erro ao registrar devolução");
    }
}

//===========================================
// [D] DELETE - Requisição DELETE para excluir item
//===========================================
async function deletaritem(id) {
    if (!confirm("Tem certeza que deseja excluir este item?")) return;

    const resposta = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (resposta.ok) {
        carregarItens();
    } else {
        alert("Erro ao excluir item");
    }
}
