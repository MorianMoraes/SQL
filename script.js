//endereço da api python (flask)
const API_URL = "http://localhost:5000/itens";

//ao carregar a pagina, busca os itens e confugura o formulario 
document.addEventListener("DOMContentLoaded", () => {
carregarItens();
document.getElementById("form-cadastro").addEventListener("submit", cadastrarItem);
});

//===========================================
//[R] READ - Reqisição GET para listar todos os itens
//===========================================
async function carregarItens() {        
    try {
        const resposta = await fetch(API_URL); // GET e o metodo padrao do fecht
        const itens = await resposta.json();
        const tabela = document.getElementById("tabela-itens");
        tabela.innerHTML =""; //limpa a tabela antes de redesenhar

        itens.forEach(item => {
            const tr=document.createElement("tr");

            const botaoacao = item.status === "disponivel"
                ? `<button onclick="devolveritem(${item.id})">devolver</button>`
                : `<span>retirado por:<b>${item.retirado_por}</b></span>`;
            tr.innerHTML = `
                <td>${item.id}</td>
                <td>${item.titulo}</td>
                <td>${item.descricao || "-"}</td>
                <td>${item.local_encontro}</td>
                <td>${item.data_encontro}</td>
                <td>${item.status}</td>
                    <td>${botaoacao}
                    <button onclick="deletaritem(${item.id})"style="background: #b91c1c;">Excluir</button>
                </td>
            `;
            tabela.appendChild(tr);
        });
    } catch (erro) {
        console.error("Erro ao conectar com a API: python", erro);
    }
}
        //===========================================
        //[R] CREATE - Reqisição POST enviado JSON para cadastrar
        //===========================================
async function cadastrarItem(evento) {
    evento.preventdefault(); //impede o recarregamento da pagina
    const novoitem = {
        titulo: document.getElementById("titulo").value,
        descricao: document.getElementById("descricao").value,
        local_encontro: document.getElementById("local_encontro").value,
        data_encontro: document.getElementById("data_encontro").value,
    };

    const resposta = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(novoitem) //converte objeto JS para texto JSON
    });
if (resposta.ok) {
    document.getElementById("form-cadastro").reset();
    carregarItens(); //atualiza a lista de itens
}
else {
    const erro = await resposta.json();
    alert("Erro ao cadastrar " + erro.mensagem);

}
    }
        //===========================================
        //[R] UPDATE - Reqisição PUT para registrar devolução 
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
        //[R] DELETE - Reqisição PUT para registrar devolução 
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