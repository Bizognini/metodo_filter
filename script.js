// MÉTODO FILTER -> filtra os elementos de um array e gerar um novo array com esses elementos filtrados 

//CENÁRIO : filtrar pessoas que são maiores de idade.

const idadePessoas = [12, 14, 28, 18, 21, 17]

function maiorIdade(idade){
    return idade > 17;
}

const pessoaAdulta = idadePessoas.filter(maiorIdade);
//console.log(pessoaAdulta)

let nomes = ["Matheus", "Julho", "Adriano", "Enzo"]

let nomeComA = nomes.filter(comecaA);

function comecaA (nome){
    return nome.startsWith("A")
}

//console.log(nomeComA)

const numeros = [1, 3, 7, 8, 12, 64, 256]

const numeroPar = numeros.filter(function(par){
    return par % 2 !== 1
})

//console.log(numeroPar)

let pessoas = [
    { nome: "Ana", idade: 17 },
    { nome: "Carlos", idade: 22 },
    { nome: "Maria", idade: 15 },
    { nome: "João", idade: 30 }
]

let pessoasMaiores = pessoas.filter(function(maior){
    if(maior.idade >= 18){
        return maior.nome + maior.idade
    }else{

    } 
})

//console.log(pessoasMaiores)

let produtos = [
    { nome: "Notebook", preco: 3500 },
    { nome: "Mouse", preco: 120 },
    { nome: "Monitor", preco: 900 },
    { nome: "Teclado", preco: 250 }
]

let produtoCaro = produtos.filter(function(produto){
    if(produto.preco >= 500){
        return produto.nome + produto.preco
    }
})
//console.log(produtoCaro)

let palavras = ["gato", "computador", "sol", "javascript", "mesa"]

let palavraGrande = palavras.filter(function(palavra){
    if(palavra.length >= 5){
        return palavra
    }else{

    }
})
//console.log(palavraGrande)

let notas = [5, 8, 10, 6, 7, 4]

let notasAprovadas = notas.filter(function(nota){
    if(nota >= 7){
        return nota 
    } else{

    }
})
//console.log(notasAprovadas)

let usuarios = [
    { nome: "Enzo", premium: true },
    { nome: "Maria", premium: false },
    { nome: "João", premium: true },
    { nome: "Ana", premium: false }
]

let usuarioPremium = usuarios.filter(function(usuario){
    if(usuario.premium == true){
        return usuario
    }else{

    }
})
//console.log(usuarioPremium)

let numbers = [10, 15, 20, 25, 30, 35, 40]
let numberPar = numbers.filter(function(numero){
    if(numero > 20 && numero % 2 !== 1){
        return numero
    }else{

    }
})
console.log(numberPar)

