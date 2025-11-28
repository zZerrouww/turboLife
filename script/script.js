function adicionar(){

const carro ={

    modelo: document.getElementById("modelo").value,
    porte: document.getElementById("porte").value,
    ano: document.getElementById("ano").value,
    descrição: document.getElementById("descricao").value,
    carroUrl: document.getElementById("carroUrl").value

};

}

function abrirCatalago(){
    carregarCarro();
    document.getElementById("formModal").classList.remove("hidden");
}

function fecharCatalago(){
    document.getElementById("formModal").classList.add("hidden");
}
s