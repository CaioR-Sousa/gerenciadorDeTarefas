const frm = document.querySelector("form")
const resp = document.querySelector(".resp")
const btnPendentes = document.querySelector("#pendentes")
const btnConcluidas = document.querySelector("#concluidas")
const btnTodas = document.querySelector("#todas")

let tarefas = []

let filtroAtual = "todas"

const dados = localStorage.getItem("tarefas")

if (dados) {
    tarefas = JSON.parse(dados)
    aplicarFiltro()
}

frm.addEventListener("submit", (e) => {
    e.preventDefault()

    const tarefa = frm.inTarefa.value

    const novaTarefa = {
        id: crypto.randomUUID(),
        texto: tarefa,
        concluida: false
    }

    tarefas.push(novaTarefa)

    salvar()

    frm.reset()
    frm.inTarefa.focus()


})

function atualizarTarefa(lista) {
    resp.innerHTML = lista
        .map((tarefa) => `<div> ${tarefa.texto} - ${tarefa.concluida ? "Concluida" : "Pendente"}
        <button onclick="concluir('${tarefa.id}')">Concluir</button>
        <button onclick="excluir('${tarefa.id}')">Excluir</button>
        </div>`)
        .join("")
}

function concluir(id) {
    const tarefaEncontrada = tarefas.find((tarefa) => tarefa.id === id)

    tarefaEncontrada.concluida = true

    salvar()
}

function excluir(id) {

    if (!confirm("Deseja excluir esta tarefa?")) {
        return
    }

    tarefas = tarefas.filter((tarefa) => tarefa.id !== id)

    salvar()
}

btnPendentes.addEventListener("click", () => {

    filtroAtual = "pendentes"

    salvar()
})

btnConcluidas.addEventListener("click", () => {

    filtroAtual = "concluidas"

    aplicarFiltro()
})

btnTodas.addEventListener("click", () => {

    filtroAtual = "todas"

    aplicarFiltro()
})



function salvar() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas))
    aplicarFiltro()
}

function aplicarFiltro() {
    if (filtroAtual === "todas") {
        atualizarTarefa(tarefas)
    }
    else if (filtroAtual === "pendentes") {
        const tarefasPendentes = tarefas.filter((tarefa) => tarefa.concluida === false)
        atualizarTarefa(tarefasPendentes)
    }
    else if (filtroAtual === "concluidas") {
        const tarefasConcluidas = tarefas.filter((tarefa) => tarefa.concluida === true)
        atualizarTarefa(tarefasConcluidas)
    }
}