const nome = "Rodrigo do Nascimento";
let nome2 = "Maria Eduarda";
let pessoaDefault = {
    nome: "Ramiro Gomes",
    idade: "33",
    trabalho: "Progamador"
};

console.log(nome2);
console.log(nome);

function alterarNome() {
    nome2 = "Angela Maria";
}

function imprimirPessoa(pessoa) {
    console.log("Nome:");
    console.log(pessoa.nome);

    console.log("Idade:");
    console.log(pessoa.idade);

    console.log("Trabalho");
    console.log(pessoa.trabalho);
}

imprimirPessoa(pessoaDefault)

