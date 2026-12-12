"use strict";
window.Exemplos = {
    OlaMundo: 'escreva("Olá, mundo!");',
    OperacoesBasicas: `var a = 10;
var b = 4;

escreva("Valor de A: " + texto(a));

escreva("Valor de B: " + texto(b));

var soma = a + b; // Soma os dois valores
var sub  = a - b; // Subtrai os dois valores
var mult = a * b; // Multiplica os dois valores
var div  = a / b; // Divide os dois valores

escreva("A soma dos números é igual a: " + texto(soma));	    // Exibe o resultado da soma
escreva("A subtração dos números é igual a: " + texto(sub));	    // Exibe o resultado da subtração
escreva("A multiplicação dos números é igual a: " + texto(mult));   // Exibe o resultado da multiplicação
escreva("A divisão dos números é igual a: " + texto(div));          // Exibe o resultado da divisão`,
    Condicional: `var letra = leia("Digite uma letra:");
var vogais = ["a", "e", "i", "o", "u"];

// minusculo() permite verificar maiúsculas e minúsculas de uma vez só
se (vogais.inclui(letra.minusculo())) {
  escreva("A letra \${letra} é uma vogal!");
} senão {
  escreva("A letra \${letra} não é uma vogal!");
}`,
    Classe: `classe Animal {
  correr() {
    escreva("Correndo Loucamente");
  }
}
classe Cachorro herda Animal {
  latir() {
    escreva("Au Au Au Au");
  }
}
var nomeDoCachorro = Cachorro();
nomeDoCachorro.correr();
nomeDoCachorro.latir();`,
    MergeSort: `// Ordenação por intercalação (merge sort)
funcao intercalar(esquerda, direita) {
  var resultado = [];
  var i = 0;
  var j = 0;

  enquanto (i < tamanho(esquerda) e j < tamanho(direita)) {
    se (esquerda[i] <= direita[j]) {
      resultado.adicionar(esquerda[i]);
      i++;
    } senão {
      resultado.adicionar(direita[j]);
      j++;
    }
  }

  // Copia o que sobrou de cada metade
  enquanto (i < tamanho(esquerda)) {
    resultado.adicionar(esquerda[i]);
    i++;
  }
  enquanto (j < tamanho(direita)) {
    resultado.adicionar(direita[j]);
    j++;
  }

  retorna resultado;
}

funcao ordenarPorIntercalacao(vetor) {
  se (tamanho(vetor) <= 1) {
    retorna vetor;
  }

  var meio = inteiro(tamanho(vetor) / 2);
  var esquerda = ordenarPorIntercalacao(vetor.fatiar(0, meio));
  var direita = ordenarPorIntercalacao(vetor.fatiar(meio));

  retorna intercalar(esquerda, direita);
}

var vetor = [38, 27, 43, 3, 9, 82, 10];
escreva("Antes:", vetor);
escreva("Depois:", ordenarPorIntercalacao(vetor));`,
    Bhaskara: `funcao bhaskara(a,b,c) {
  // A variável "d" vai simbolizar o Delta.
  // "a", "b", e "c" irão representar os coeficientes da equação.
  var d = b ** 2;
  var f = 4 * a * c; 
            
  d = d - f;
            
  escreva("O valor de Delta é: " + texto(d));
            
  d = d ** 0.5;
            
  // Encontrando os valores de X1 e X2.
  var x1 = -b + d;
  x1 = x1 / 2 * a;
  escreva("O valor de X1 é: "+ texto(x1));
            
  var x2 = -b-d;
  x2 = x2 / 2 * a;
  escreva("O valor de X2 é: "+ texto(x2));
  // Resultado das substituições de X por X1 e X2 na equação.
  var r1 = x1 ** 2;
  r1 = a * r1;
  r1 = b * x1 + r1;
  r1 = r1 + c;
  escreva("Substituindo X1 na equação obtém-se:"+ texto(r1));
  var r2 = x2 ** 2;
  r2 = a * r2;
  r2 = b * x2 + r2;
  r2 = r2 + c;
  escreva("Substituindo X2 na equação obtém-se:"+ texto(r2));
}
// Insira o valor do coeficiente A:
var a = 1;
// Insira o valor do coeficiente B:
var b = -1;
// Insira o valor do coeficiente C:
var c = -30;
bhaskara(a,b,c);`,
    Fibonacci: `// Recursão para o cálculo da sequência de Fibonacci
funcao fibonacci(n) {
  se (n == 0) {
    retorna(0);
  }
  se(n == 1) {
    retorna(1);
  }
          
  var n1 = n-1;
  var n2 = n-2;
  var f1 = fibonacci(n1);
  var f2 = fibonacci(n2);
  retorna(f1 + f2);
}
var a = fibonacci(0);
escreva(a);
a = fibonacci(1);
escreva(a);
a = fibonacci(2);
escreva(a);
a = fibonacci(3);
escreva(a);
a = fibonacci(4);
escreva(a);
a = fibonacci(5);
escreva(a);`,
    Perceptron: `var pesoInicial1 = 0.3;
var pesoInicial2 = 0.4;
var entrada1 = 1;
var entrada2 = 1;
var erro = 1;
var resultadoEsperado;
enquanto (erro != 0) {
  se (entrada1 == 1) {
    se (entrada2 == 1) {
      resultadoEsperado = 1;
    }
  } senão {
    resultadoEsperado = 0;
  }
          
  var somatoria = pesoInicial1 * entrada1;
  somatoria = pesoInicial2 * entrada2 + somatoria;
          
  var resultado;
          
  se (somatoria < 1) {
    resultado = 0;
  } senão {
    se (somatoria >= 1) {
      resultado = 1;
    }
  }
          
  escreva("resultado: " + texto(resultado));
  
  erro = resultadoEsperado - resultado;
  escreva("p1: " + texto(pesoInicial1));
  escreva("p2: " + texto(pesoInicial2));
  pesoInicial1 = 0.1 * entrada1 * erro + pesoInicial1;
  pesoInicial2 = 0.1 * entrada2 * erro + pesoInicial2;
  escreva("erro: " + texto(erro));
}`,
    Interface: `interface Forma {
    area(): numero;
    perimetro(): numero;
}

classe Retangulo implementa Forma {
    privado {
        largura: numero;
        altura: numero;
    }

    construtor(largura: numero, altura: numero) {
        isto.largura = largura;
        isto.altura = altura;
    }

    area(): numero {
        retorna isto.largura * isto.altura;
    }

    perimetro(): numero {
        retorna 2 * (isto.largura + isto.altura);
    }
}

var r = Retangulo(5, 3);
escreva("Área: " + texto(r.area()));
escreva("Perímetro: " + texto(r.perimetro()));`,
    HerancaMultipla: `classe Voador {
    voar() {
        escreva("Voando!");
    }
}

classe Nadador {
    nadar() {
        escreva("Nadando!");
    }
}

classe Pato herda Voador, Nadador {
    grasnar() {
        escreva("Quack!");
    }
}

var pato = Pato();
pato.voar();
pato.nadar();
pato.grasnar();`,
    ClasseAbstrata: `classe abstrata Animal {
    abstrato {
        fazerSom(): texto;
    }

    apresentar() {
        escreva("Eu faço: " + isto.fazerSom());
    }
}

classe Gato herda Animal {
    fazerSom(): texto {
        retorna "Miau!";
    }
}

classe Cachorro herda Animal {
    fazerSom(): texto {
        retorna "Au Au!";
    }
}

var gato = Gato();
var cachorro = Cachorro();
gato.apresentar();
cachorro.apresentar();`,
    FilaEstatica: `// Fila com capacidade fixa: o primeiro a entrar é o primeiro a sair.
classe FilaEstatica {
    privado {
        elementos: numero[];
        capacidade: numero;
    }

    construtor(capacidade: numero) {
        isto.elementos = [];
        isto.capacidade = capacidade;
    }

    estaVazia(): logico {
        retorna tamanho(isto.elementos) == 0;
    }

    estaCheia(): logico {
        retorna tamanho(isto.elementos) == isto.capacidade;
    }

    enfileirar(valor: numero) {
        se (isto.estaCheia()) {
            escreva("Fila cheia. Não foi possível inserir " + texto(valor) + ".");
            retorna;
        }
        isto.elementos.adicionar(valor);
        escreva("Valor inserido com sucesso: " + texto(valor));
    }

    desenfileirar() {
        se (isto.estaVazia()) {
            escreva("Fila vazia.");
            retorna nulo;
        }
        var valor = isto.elementos.removerPrimeiro();
        escreva("Valor retirado com sucesso: " + texto(valor));
        retorna valor;
    }

    mostrar() {
        se (isto.estaVazia()) {
            escreva("Fila vazia.");
            retorna;
        }
        para (var i = 0; i < tamanho(isto.elementos); i++) {
            escreva("Posição " + texto(i) + ": " + texto(isto.elementos[i]));
        }
    }
}

// Demonstração de uso:
var fila = FilaEstatica(4);
fila.mostrar();

para cada valor em [2, 8, 23, 7] {
    fila.enfileirar(valor);
}
fila.mostrar();

fila.enfileirar(99); // a fila já está cheia

fila.desenfileirar();
fila.mostrar();

fila.enfileirar(24);
fila.mostrar();`,
    Tuplas: `// Tuplas agrupam valores de tipos diferentes e não podem ser alteradas.
var pessoa = ("Ana", 32, verdadeiro);

// primeiro, segundo, terceiro... até décimo funcionam em qualquer tupla
escreva("Nome: \${pessoa.primeiro}");
escreva("Idade: \${pessoa.segundo}");
escreva("Ativa? \${pessoa.terceiro}");

// Também é possível acessar por índice e percorrer com "para cada"
escreva("Elementos: " + texto(tamanho(pessoa)));
para cada elemento em pessoa {
    escreva(elemento);
}

// Funções podem retornar vários valores de uma vez
funcao minimoEMaximo(valores) {
    var ordenados = valores.ordenar();
    retorna (ordenados[0], ordenados[tamanho(ordenados) - 1]);
}

var extremos = minimoEMaximo([7, 2, 9, 4]);
escreva("Mínimo: \${extremos.primeiro}, máximo: \${extremos.segundo}");

// Vetores podem ser convertidos em tuplas
var cores = ["vermelho", "verde", "azul"].paraTupla();
escreva(cores);`,
    TiposCompostos: `// Tipos compostos: vetores de vetores e dicionários com tipos de chave e valor.
var matriz: numero[][] = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

var somaDiagonal = 0;
para (var i = 0; i < tamanho(matriz); i++) {
    somaDiagonal += matriz[i][i];
}
escreva("Soma da diagonal: " + texto(somaDiagonal));

var estoque: dicionario<texto, numero> = {
    "maçã": 10,
    "banana": 25,
    "laranja": 7
};

estoque["maçã"] -= 3;
estoque["uva"] = 12;

para cada item em estoque {
    escreva("\${item[0]}: \${item[1]}");
}

// O tipo caractere usa aspas simples; textos usam aspas duplas.
var inicial: caractere = 'D';
var nome: texto = "Delégua";
escreva(nome + " começa com " + inicial);

// Tentar guardar um texto num dicionário de números gera erro:
// estoque["pera"] = "muitas";`,
    AtribuicaoComposta: `// Atribuição composta, incremento e atribuição encadeada
var x = 2;
x **= 3;    // x = x ** 3
escreva("x = \${x}");

x++;
escreva("Depois de x++: \${x}");

var placar = [0, 0];
placar[0] += 3;
placar[1]++;
escreva("Placar:", placar);

var a = 0;
var b = 0;
var c = 0;
a = b = c = 10;
escreva("a = \${a}, b = \${b}, c = \${c}");

// A atribuição também pode ser usada como valor
var total = 0;
escreva("Total agora vale " + texto(total = total + 5));`,
    TestesUnitarios: `importar { afirmar, teste, grupo } de "testes"

grupo("Matemática", funcao() {
    teste("soma dois números", funcao() {
        afirmar.igual(4, 2 + 2)
    })

    teste("subtração (exemplo de falha)", funcao() {
        // Este teste falha de propósito para mostrar o painel de erros.
        afirmar.igual(2, 5 - 2)
    })

    teste.pular("ainda não implementado", funcao() {
        afirmar.igual(1, 1)
    })
})

escreva("Testes executados. Veja o painel de resultados.")`,
    ArvoreBinaria: `importar { visualizarArvoreBinaria } de "visualizacao"

funcao criarNo(dado) {
    retorna {
        "dado": dado,
        "esquerda": nulo,
        "direita": nulo
    }
}

var raiz = criarNo(4)

raiz.esquerda = criarNo(2)
raiz.direita = criarNo(7)

raiz.esquerda.esquerda = criarNo(1)
raiz.esquerda.direita = criarNo(3)

raiz.direita.esquerda = criarNo(6)
raiz.direita.direita = criarNo(9)

visualizarArvoreBinaria(raiz)
escreva("Árvore montada. Veja o diagrama ao lado.")`,
    BrasilDocumentos: `// Exemplo de uso do módulo "brasil" (pacote @designliquido/delegua-brasil) para CPF e CNPJ.
var brasil = importar("brasil")

var cpf = "111.444.777-35"

escreva("CPF válido? " + brasil.cpfValido(cpf))
escreva("CPF limpo: " + brasil.limparCpf(cpf))
escreva("CPF formatado: " + brasil.formatarCpf(brasil.limparCpf(cpf)))

var cpfGerado = brasil.gerarCpf()
escreva("CPF gerado: " + brasil.formatarCpf(cpfGerado))
escreva("CPF gerado é válido? " + brasil.cpfValido(cpfGerado))

var cnpj = "11.222.333/0001-81"

escreva("CNPJ válido? " + brasil.cnpjValido(cnpj))
escreva("CNPJ limpo: " + brasil.limparCnpj(cnpj))
escreva("CNPJ formatado: " + brasil.formatarCnpj(brasil.limparCnpj(cnpj)))`,
    BrasilCep: `// Exemplo de uso do módulo "brasil" para CEP.
// As funções "obterEnderecoPorCep" e "obterCepPorEndereco" consultam um serviço externo (ViaCEP) pela rede.
var brasil = importar("brasil")

var cep = "01310-100"

escreva("CEP válido? " + brasil.cepValido(cep))
escreva("CEP limpo: " + brasil.limparCep(cep))
escreva("CEP formatado: " + brasil.formatarCep(brasil.limparCep(cep)))
escreva("CEP gerado: " + brasil.formatarCep(brasil.gerarCep()))

var endereco = brasil.obterEnderecoPorCep(cep)
escreva("Endereço encontrado: " + endereco["street"] + ", " + endereco["neighborhood"] + " - " + endereco["city"] + "/" + endereco["state"])

var ceps = brasil.obterCepPorEndereco("SP", "São Paulo", "Avenida Paulista")
escreva("Quantidade de CEPs encontrados: " + tamanho(ceps))`,
};
