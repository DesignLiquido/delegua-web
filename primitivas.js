(function(f){if(typeof exports==="object"&&typeof module!=="undefined"){module.exports=f()}else if(typeof define==="function"&&define.amd){define([],f)}else{var g;if(typeof window!=="undefined"){g=window}else if(typeof global!=="undefined"){g=global}else if(typeof self!=="undefined"){g=self}else{g=this}g.PrimitivasDelegua = f()}})(function(){var define,module,exports;return (function(){function r(e,n,t){function o(i,f){if(!n[i]){if(!e[i]){var c="function"==typeof require&&require;if(!f&&c)return c(i,!0);if(u)return u(i,!0);var a=new Error("Cannot find module '"+i+"'");throw a.code="MODULE_NOT_FOUND",a}var p=n[i]={exports:{}};e[i][0].call(p.exports,function(r){var n=e[i][1][r];return o(n||r)},p,p.exports,r,e,n,t)}return n[i].exports}for(var u="function"==typeof require&&require,i=0;i<t.length;i++)o(t[i]);return o}return r})()({1:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const metodos_biblioteca_global_1 = require("./metodos-biblioteca-global");
const primitivas_dicionario_1 = require("./primitivas-dicionario");
const primitivas_numero_1 = require("./primitivas-numero");
const primitivas_texto_1 = require("./primitivas-texto");
const primitivas_vetor_1 = require("./primitivas-vetor");
const primitivas_testes_1 = require("./primitivas-testes");
const ordenarPrimitivaPorNome = (a, b) => {
    const nome1 = a.nome.toUpperCase();
    const nome2 = b.nome.toUpperCase();
    if (nome1 > nome2)
        return 1;
    else if (nome1 < nome2)
        return -1;
    return 0;
};
const primitivas = [
    ...primitivas_dicionario_1.primitivasDicionario,
    ...primitivas_numero_1.primitivasNumero,
    ...primitivas_texto_1.primitivasTexto,
    ...primitivas_vetor_1.primitivasVetor,
    ...metodos_biblioteca_global_1.metodosBibliotecaGlobal,
    ...primitivas_testes_1.primitivasTestes
].sort(ordenarPrimitivaPorNome);
// Registro global
globalThis.primitivas = primitivas;
globalThis.funcoesNativas = metodos_biblioteca_global_1.metodosBibliotecaGlobal;

},{"./metodos-biblioteca-global":2,"./primitivas-dicionario":3,"./primitivas-numero":4,"./primitivas-testes":5,"./primitivas-texto":6,"./primitivas-vetor":7}],2:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.metodosBibliotecaGlobal = void 0;
exports.metodosBibliotecaGlobal = [
    {
        nome: 'aleatorio',
        documentacao: '### Descrição\n\n' +
            'Retorna um número aleatório entre 0 e 1.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var numeroAleatorio = aleatorio();\n' +
            'escreva(numeroAleatorio); // 0.8540051495195808\n' +
            '```',
        exemploCodigo: 'aleatorio()'
    },
    {
        nome: 'aleatorioEntre',
        documentacao: '### Descrição\n\n' +
            'Retorna um número inteiro aleatório entre os valores passados para a função. O primeiro parâmetro é o número mínimo e o segundo é o máximo. ' +
            'O valor gerado aleatoriamente nunca será igual ao número máximo passado para a função: sempre será uma unidade a menos que o máximo.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var numeroAleatorio = aleatorioEntre(1, 9);\n' +
            'escreva(numeroAleatorio); // Retorna um valor entre 1 e 8\n' +
            '```',
        exemploCodigo: 'aleatorioEntre(minimo, maximo)'
    },
    {
        nome: 'clonar',
        documentacao: '### Descrição\n\n' +
            'Cria uma cópia profunda de uma variável ou constante. Diferente de uma atribuição simples, a clonagem profunda garante que modificações na cópia não afetem o valor original, ' +
            'mesmo quando se trata de estruturas de dados aninhadas como vetores, dicionários ou objetos.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var original = [1, [2, 3], 4];\n' +
            'var copia = clonar(original);\n' +
            'var subVetor = copia[1];\n' +
            'subVetor[0] = 99;\n' +
            'escreva(original[1][0]); // 2\n' +
            'escreva(copia[1][0]); // 99\n' +
            '```',
        exemploCodigo: 'clonar(valor)'
    },
    {
        nome: 'algum',
        documentacao: '### Descrição\n\n' +
            'Verifica se pelo menos um elemento do vetor satisfaz a condição fornecida pela função de teste.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var numeros = [1, 2, 3, 4, 5];\n' +
            'funcao ehPar(valor) { retorna valor % 2 == 0; }\n' +
            'escreva(algum(numeros, ehPar)); // verdadeiro\n' +
            '```',
        exemploCodigo: 'algum(vetor, funcaoTeste)'
    },
    {
        nome: 'encontrar',
        documentacao: '### Descrição\n\n' +
            'Retorna o primeiro elemento do vetor que satisfaz a função de teste fornecida.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var numeros = [5, 12, 8, 130, 44];\n' +
            'funcao maiorQue10(valor) { retorna valor > 10; }\n' +
            'escreva(encontrar(numeros, maiorQue10)); // 12\n' +
            '```',
        exemploCodigo: 'encontrar(vetor, funcaoTeste)'
    },
    {
        nome: 'encontrarIndice',
        documentacao: '### Descrição\n\n' +
            'Retorna o índice do primeiro elemento do vetor que satisfaz a função de teste fornecida.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var numeros = [5, 12, 8, 130, 44];\n' +
            'funcao maiorQue10(valor) { retorna valor > 10; }\n' +
            'escreva(encontrarIndice(numeros, maiorQue10)); // 1\n' +
            '```',
        exemploCodigo: 'encontrarIndice(vetor, funcaoTeste)'
    },
    {
        nome: 'encontrarUltimo',
        documentacao: '### Descrição\n\n' +
            'Retorna o último elemento do vetor que satisfaz a função de teste fornecida, percorrendo o vetor do fim para o início.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var numeros = [5, 12, 8, 130, 44];\n' +
            'funcao maiorQue10(valor) { retorna valor > 10; }\n' +
            'escreva(encontrarUltimo(numeros, maiorQue10)); // 44\n' +
            '```',
        exemploCodigo: 'encontrarUltimo(vetor, funcaoTeste)'
    },
    {
        nome: 'encontrarUltimoIndice',
        documentacao: '### Descrição\n\n' +
            'Retorna o índice do último elemento do vetor que satisfaz a função de teste fornecida.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var numeros = [5, 12, 8, 130, 44];\n' +
            'funcao maiorQue10(valor) { retorna valor > 10; }\n' +
            'escreva(encontrarUltimoIndice(numeros, maiorQue10)); // 4\n' +
            '```',
        exemploCodigo: 'encontrarUltimoIndice(vetor, funcaoTeste)'
    },
    {
        nome: 'escreva',
        documentacao: '### Descrição\n\n' +
            'Escreve um ou mais argumentos na saída padrão da aplicação.\n\n' +
            '### Interpolação\n\n' +
            'Delégua suporta interpolação de variáveis:\n' +
            '```delegua\n' +
            'var comidaFavorita = "strogonoff";\n' +
            'escreva("Minha comida favorita é ${comidaFavorita}");\n' +
            '```',
        exemploCodigo: 'escreva(...argumentos)'
    },
    {
        nome: 'filtrarPor',
        documentacao: '### Descrição\n\n' +
            'Percorre um vetor executando uma função para cada item. Se o valor retornado pela função é verdadeiro, o valor testado é acumulado em um novo vetor.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var vetor = [1, 2, 3, 4, 5, 6];\n' +
            'var fn = funcao(valor) { retorna valor % 2 == 0; };\n' +
            'escreva(filtrarPor(vetor, fn)); // [2, 4, 6]\n' +
            '```',
        exemploCodigo: 'filtrarPor(vetor, funcaoTeste)'
    },
    {
        nome: 'inclui',
        documentacao: '### Descrição\n\n' +
            'Verifica se um elemento está presente em um vetor ou texto.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var frutas = ["maçã", "banana", "laranja"];\n' +
            'escreva(inclui(frutas, "banana")); // verdadeiro\n' +
            'escreva(inclui("Olá Mundo", "Mundo")); // verdadeiro\n' +
            '```',
        exemploCodigo: 'inclui(vetor, elemento)'
    },
    {
        nome: 'incluido',
        documentacao: '### Descrição\n\n' +
            'Sinônimo de `inclui`. Verifica se um elemento está presente em um vetor ou texto.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var numeros = [1, 2, 3, 4, 5];\n' +
            'escreva(incluido(numeros, 3)); // verdadeiro\n' +
            '```',
        exemploCodigo: 'incluido(vetor, elemento)'
    },
    {
        nome: 'incluído',
        documentacao: '### Descrição\n\n' +
            'Sinônimo de `inclui`. Verifica se um elemento está presente em um vetor ou texto.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var numeros = [1, 2, 3, 4, 5];\n' +
            'escreva(incluído(numeros, 3)); // verdadeiro\n' +
            '```',
        exemploCodigo: 'incluído(vetor, elemento)'
    },
    {
        nome: 'inteiro',
        documentacao: '### Descrição\n\n' +
            'Converte um número flutuante ou texto em um número inteiro.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var testeTexto = "111";\n' +
            'escreva(111 + inteiro(testeTexto)); // 222\n' +
            'escreva(inteiro(3.7)); // 3\n' +
            '```',
        exemploCodigo: 'inteiro(valor)'
    },
    {
        nome: 'numero',
        assinaturas: [
            {
                formato: 'numero(valor: inteiro ou texto)',
                parametros: [
                    {
                        nome: 'valor',
                        documentacao: 'O valor a ser convertido em número (real, ou com porção decimal).'
                    }
                ]
            }
        ],
        documentacao: '### Descrição\n\n' +
            'Converte um número inteiro ou texto em um número com porção decimal.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var testeTexto = "111.11";\n' +
            'escreva(111 + numero(testeTexto)); // 222.11\n' +
            '```',
        exemploCodigo: 'numero(valor)'
    },
    {
        nome: 'número',
        assinaturas: [
            {
                formato: 'número(valor: inteiro ou texto)',
                parametros: [
                    {
                        nome: 'valor',
                        documentacao: 'O valor a ser convertido em número (real, ou com porção decimal).'
                    }
                ]
            }
        ],
        documentacao: '### Descrição\n\n' +
            'Converte um número inteiro ou texto em um número com porção decimal.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var testeTexto = "111.11";\n' +
            'escreva(111 + número(testeTexto)); // 222.11\n' +
            '```',
        exemploCodigo: 'número(valor)'
    },
    {
        nome: 'paraCada',
        documentacao: '### Descrição\n\n' +
            'Percorre um vetor executando uma função para cada item. Diferentemente de filtrar e mapear, o retorno da função não é observado.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var vetor = [1, 2, 3];\n' +
            'var fn = funcao(valor) { escreva(valor * 2); };\n' +
            'paraCada(vetor, fn);\n' +
            '// 2\n' +
            '// 4\n' +
            '// 6\n' +
            '```',
        exemploCodigo: 'paraCada(vetor, funcao)'
    },
    {
        nome: 'primeiroEmCondicao',
        documentacao: '### Descrição\n\n' +
            'Retorna o primeiro elemento do vetor que satisfaz a condição fornecida.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var numeros = [5, 12, 8, 130, 44];\n' +
            'funcao maiorQue10(valor) { retorna valor > 10; }\n' +
            'escreva(primeiroEmCondicao(numeros, maiorQue10)); // 12\n' +
            '```',
        exemploCodigo: 'primeiroEmCondicao(vetor, funcaoCondicao)'
    },
    {
        nome: 'real',
        documentacao: '### Descrição\n\n' +
            'Converte um número inteiro ou texto em um número flutuante (real).' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var testeTexto = "504.69";\n' +
            'escreva(0.01 + real(testeTexto)); // 504.7\n' +
            '```',
        exemploCodigo: 'real(valor)'
    },
    {
        nome: 'reduzir',
        documentacao: '### Descrição\n\n' +
            'Executa uma função redutora para cada elemento do vetor, resultando em um único valor.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var numeros = [1, 2, 3, 4, 5];\n' +
            'funcao somar(acumulador, valor) { retorna acumulador + valor; }\n' +
            'escreva(reduzir(numeros, somar, 0)); // 15\n' +
            '```',
        exemploCodigo: 'reduzir(vetor, funcaoRedutora, valorInicial)'
    },
    {
        nome: 'tamanho',
        documentacao: '### Descrição\n\n' +
            'Retorna o número de elementos que compõem um vetor ou o número de caracteres de um texto.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var vetorNomes = ["Lucas", "Heictor", "Julio", "Brennus", "Arleson"];\n' +
            'escreva(tamanho(vetorNomes)); // 5\n' +
            '\n' +
            'var texto = "Egua";\n' +
            'escreva(tamanho(texto)); // 4\n' +
            '```',
        exemploCodigo: 'tamanho(vetor)'
    },
    {
        nome: 'texto',
        documentacao: '### Descrição\n\n' +
            'Transforma números flutuantes ou inteiros em texto.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var numero = 7;\n' +
            'escreva(texto(numero) + " é um número"); // "7 é um número"\n' +
            '```',
        exemploCodigo: 'texto(valor)'
    },
    {
        nome: 'todosEmCondicao',
        documentacao: '### Descrição\n\n' +
            'Retorna verdadeiro se todos os elementos do vetor retornam verdadeiro ao serem aplicados como argumentos da função passada como segundo parâmetro. Retorna falso em caso contrário.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'var meuVetor = [1, 2, 3, 4, 5, 6];\n' +
            'var f1 = funcao(x) { retorna x < 10; };\n' +
            'escreva(todosEmCondicao(meuVetor, f1)); // verdadeiro\n' +
            '\n' +
            'var f2 = funcao(x) { retorna x % 2 == 0; };\n' +
            'escreva(todosEmCondicao(meuVetor, f2)); // falso\n' +
            '```',
        exemploCodigo: 'todosEmCondicao(vetor, funcaoCondicao)'
    }
];

},{}],3:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.primitivasDicionario = void 0;
const primitivas_dicionario_1 = __importDefault(require("@designliquido/delegua/bibliotecas/primitivas-dicionario"));
exports.primitivasDicionario = [];
for (const [nomePrimitiva, conteudo] of Object.entries(primitivas_dicionario_1.default)) {
    exports.primitivasDicionario.push({
        nome: nomePrimitiva,
        documentacao: String(conteudo.documentacao),
        exemploCodigo: String(conteudo.exemploCodigo),
        assinaturas: [
            conteudo.assinaturaFormato
        ]
    });
}

},{"@designliquido/delegua/bibliotecas/primitivas-dicionario":8}],4:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.primitivasNumero = void 0;
const primitivas_numero_1 = __importDefault(require("@designliquido/delegua/bibliotecas/primitivas-numero"));
exports.primitivasNumero = [];
for (const [nomePrimitiva, conteudo] of Object.entries(primitivas_numero_1.default)) {
    exports.primitivasNumero.push({
        nome: nomePrimitiva,
        documentacao: String(conteudo.documentacao),
        exemploCodigo: String(conteudo.exemploCodigo),
        assinaturas: [
            conteudo.assinaturaFormato
        ]
    });
}

},{"@designliquido/delegua/bibliotecas/primitivas-numero":9}],5:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.primitivasTestes = void 0;
exports.primitivasTestes = [
    {
        nome: 'teste',
        documentacao: '### Descrição\n\n' +
            'Declara e executa um teste automatizado com uma descrição e uma função. ' +
            'Requer `importar { teste } de "testes";`. Se nenhuma assertiva de `afirmar` falhar dentro da função, o teste é registrado como aprovado.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'importar { afirmar, teste } de "testes"\n\n' +
            'teste("soma dois números", funcao() {\n' +
            '    afirmar.igual(4, 2 + 2)\n' +
            '})\n' +
            '```',
        exemploCodigo: 'teste("descrição", funcao() { })'
    },
    {
        nome: 'grupo',
        documentacao: '### Descrição\n\n' +
            'Agrupa vários `teste`s (ou outros `grupo`s aninhados) sob um mesmo nome de suíte. ' +
            'Requer `importar { grupo } de "testes";`. Os testes dentro do grupo só são executados após toda a função do grupo ser percorrida para coletá-los.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'importar { afirmar, teste, grupo } de "testes"\n\n' +
            'grupo("Matemática", funcao() {\n' +
            '    teste("soma dois números", funcao() {\n' +
            '        afirmar.igual(4, 2 + 2)\n' +
            '    })\n' +
            '})\n' +
            '```',
        exemploCodigo: 'grupo("descrição do grupo", funcao() { })'
    },
    {
        nome: 'antesDeCada',
        documentacao: '### Descrição\n\n' +
            'Registra uma função executada antes de cada `teste` do `grupo` atual. Requer `importar { antesDeCada } de "testes";`.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'importar { antesDeCada, teste, grupo } de "testes"\n\n' +
            'grupo("Preparação", funcao() {\n' +
            '    antesDeCada(funcao() {\n' +
            '        escreva("Preparando teste...")\n' +
            '    })\n' +
            '})\n' +
            '```',
        exemploCodigo: 'antesDeCada(funcao() { })'
    },
    {
        nome: 'antesDeTodos',
        documentacao: '### Descrição\n\n' +
            'Registra uma função executada uma única vez, antes de todos os testes coletados no `grupo` atual. Requer `importar { antesDeTodos } de "testes";`.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'importar { antesDeTodos, teste, grupo } de "testes"\n\n' +
            'grupo("Configuração", funcao() {\n' +
            '    antesDeTodos(funcao() {\n' +
            '        escreva("Configurando suíte...")\n' +
            '    })\n' +
            '})\n' +
            '```',
        exemploCodigo: 'antesDeTodos(funcao() { })'
    },
    {
        nome: 'depoisDeCada',
        documentacao: '### Descrição\n\n' +
            'Registra uma função executada após cada `teste` do `grupo` atual. Requer `importar { depoisDeCada } de "testes";`.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'importar { depoisDeCada, teste, grupo } de "testes"\n\n' +
            'grupo("Limpeza", funcao() {\n' +
            '    depoisDeCada(funcao() {\n' +
            '        escreva("Limpando estado...")\n' +
            '    })\n' +
            '})\n' +
            '```',
        exemploCodigo: 'depoisDeCada(funcao() { })'
    },
    {
        nome: 'depoisDeTodos',
        documentacao: '### Descrição\n\n' +
            'Registra uma função executada uma única vez, após todos os testes do `grupo` atual. Requer `importar { depoisDeTodos } de "testes";`.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'importar { depoisDeTodos, teste, grupo } de "testes"\n\n' +
            'grupo("Encerramento", funcao() {\n' +
            '    depoisDeTodos(funcao() {\n' +
            '        escreva("Suíte concluída.")\n' +
            '    })\n' +
            '})\n' +
            '```',
        exemploCodigo: 'depoisDeTodos(funcao() { })'
    },
    {
        nome: 'lancarErro',
        documentacao: '### Descrição\n\n' +
            'Lança manualmente um erro de assertiva com a mensagem informada, marcando o teste atual como falho. ' +
            'Útil para condições de falha personalizadas que não se encaixam nos métodos de `afirmar`. Requer `importar { lancarErro } de "testes";`.' +
            '\n\n### Exemplo de Código\n' +
            '```delegua\n' +
            'importar { lancarErro, teste } de "testes"\n\n' +
            'teste("condição inesperada", funcao() {\n' +
            '    lancarErro("Este caminho não deveria ser alcançado")\n' +
            '})\n' +
            '```',
        exemploCodigo: 'lancarErro("mensagem")'
    }
];

},{}],6:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.primitivasTexto = void 0;
const primitivas_texto_1 = __importDefault(require("@designliquido/delegua/bibliotecas/primitivas-texto"));
exports.primitivasTexto = [];
for (const [nomePrimitiva, conteudo] of Object.entries(primitivas_texto_1.default)) {
    exports.primitivasTexto.push({
        nome: nomePrimitiva,
        documentacao: String(conteudo.documentacao),
        exemploCodigo: String(conteudo.exemploCodigo),
        assinaturas: [
            conteudo.assinaturaFormato
        ]
    });
}

},{"@designliquido/delegua/bibliotecas/primitivas-texto":10}],7:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.primitivasVetor = void 0;
const primitivas_vetor_1 = __importDefault(require("@designliquido/delegua/bibliotecas/primitivas-vetor"));
exports.primitivasVetor = [];
for (const [nomePrimitiva, conteudo] of Object.entries(primitivas_vetor_1.default)) {
    exports.primitivasVetor.push({
        nome: nomePrimitiva,
        documentacao: String(conteudo.documentacao),
        exemploCodigo: String(conteudo.exemploCodigo),
        assinaturas: [
            conteudo.assinaturaFormato
        ]
    });
}

},{"@designliquido/delegua/bibliotecas/primitivas-vetor":11}],8:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pares_dicionario_1 = require("../interpretador/pares-dicionario");
const informacao_elemento_sintatico_1 = require("../informacao-elemento-sintatico");
const contemComum = (nome) => {
    return {
        tipoRetorno: 'lógico',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('chave', 'qualquer', true, [], 'O elemento como chave do dicionário.'),
        ],
        implementacao: (interpretador, valor, chave) => Promise.resolve(chave in valor),
        assinaturaFormato: `dicionário.${nome}(chave: qualquer)`,
        documentacao: `# \`dicionário.${nome}(chave)\`\n\n` +
            'Retorna verdadeiro se o elemento passado como parâmetro existe como chave do dicionário. Devolve falso em caso contrário.\n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\n' +
            'var d = {"a": 1, "b": 2, "c": 3}\n' +
            `escreva(d.${nome}("a")) // verdadeiro\n` +
            `escreva(d.${nome}("f")) // falso\n\`\`\`` +
            '\n\n## Formas de uso\n',
        exemploCodigo: 'dicionário.contem("minhaChave")',
    };
};
exports.default = {
    mesclar: {
        tipoRetorno: 'dicionário',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('outroDicionario', 'dicionário', true, [], 'Outro dicionário a ser mesclado com este dicionário.'),
        ],
        implementacao: (interpretador, valor, outroDicionario) => {
            if (!outroDicionario ||
                Array.isArray(outroDicionario) ||
                outroDicionario.constructor !== Object) {
                return Promise.reject(new Error('O argumento de dicionário.mesclar() deve ser um dicionário.'));
            }
            return Promise.resolve(Object.assign({}, valor, outroDicionario));
        },
        assinaturaFormato: 'dicionário.mesclar(outroDicionario: dicionário)',
    },
    // Compatibilidade retroativa com versões anteriores.
    concatenar: {
        tipoRetorno: 'dicionário',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('outroDicionario', 'dicionário', true, [], 'Outro dicionário a ser mesclado com este dicionário.'),
        ],
        implementacao: (interpretador, valor, outroDicionario) => {
            if (!outroDicionario ||
                Array.isArray(outroDicionario) ||
                outroDicionario.constructor !== Object) {
                return Promise.reject(new Error('O argumento de dicionário.mesclar() deve ser um dicionário.'));
            }
            return Promise.resolve(Object.assign({}, valor, outroDicionario));
        },
        assinaturaFormato: 'dicionário.concatenar(outroDicionario: dicionário)',
    },
    chaves: {
        tipoRetorno: 'texto[]',
        argumentos: [],
        implementacao: (interpretador, valor) => {
            return Promise.resolve(Object.keys(valor));
        },
        assinaturaFormato: 'dicionário.chaves()',
        documentacao: '# `dicionário.chaves()`\n\n' +
            'Retorna um vetor de texto com todas as chaves de um dicionário.\n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\n' +
            'var d = {"a": 1, "b": 2, "c": 3}\n' +
            'escreva(d.chaves()) // ["a", "b", "c"]\n```' +
            '\n\n## Formas de uso\n',
        exemploCodigo: 'dicionário.chaves()',
    },
    contem: contemComum('contem'),
    contém: contemComum('contém'),
    itens: {
        tipoRetorno: 'tupla[]',
        argumentos: [],
        implementacao: (interpretador, valor) => {
            // Os pares são tuplas, como as de `para cada par em dicionario` (issue #1511).
            return Promise.resolve((0, pares_dicionario_1.paresDoDicionario)(valor, interpretador.hashArquivoDeclaracaoAtual, interpretador.linhaDeclaracaoAtual));
        },
        assinaturaFormato: 'dicionário.itens()',
        documentacao: '# `dicionário.itens()`\n\n' +
            'Retorna um vetor contendo tuplas, sendo o primeiro valor a chave do dicionário, e o segundo valor o valor correspondente no dicionário. ' +
            'Funciona de maneira semelhante às funções `entries()` de JavaScript, e `items()` da linguagem Python.\n' +
            '\n\n## Exemplo de Código\n' +
            '\n```delegua\n' +
            'var d = {"a": 1, "b": 2, "c": 3}\n' +
            'escreva(d.itens())\n' +
            '// [("a", 1), ("b", 2), ("c", 3)]\n' +
            '```\n\n' +
            '## Formas de uso\n',
        exemploCodigo: 'dicionário.itens()',
    },
    obter: {
        tipoRetorno: 'qualquer',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('chave', 'qualquer', true, [], 'A chave a ser buscada no dicionário.'),
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('valorPadrao', 'qualquer', false, [], 'O valor devolvido quando a chave não existe. Se omitido, é `nulo`.'),
        ],
        implementacao: (interpretador, valor, chave, valorPadrao) => Promise.resolve(Object.prototype.hasOwnProperty.call(valor, chave)
            ? valor[chave]
            : valorPadrao === undefined
                ? null
                : valorPadrao),
        assinaturaFormato: 'dicionário.obter(chave: qualquer, valorPadrao?: qualquer)',
        documentacao: '# `dicionário.obter(chave, valorPadrao)`\n\n' +
            'Devolve o valor associado à chave. Se a chave não existe, devolve `valorPadrao`, ou `nulo` se ele for omitido.\n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\n' +
            'var d = {"a": 1}\n' +
            'escreva(d.obter("a", 0)) // 1\n' +
            'escreva(d.obter("b", 0)) // 0\n' +
            'escreva(d.obter("b")) // nulo\n```' +
            '\n\n## Formas de uso\n',
        exemploCodigo: 'dicionário.obter("minhaChave", valorPadrao)',
    },
    tamanho: {
        tipoRetorno: 'inteiro',
        argumentos: [],
        implementacao: (interpretador, valor) => Promise.resolve(Object.keys(valor).length),
        assinaturaFormato: 'dicionário.tamanho()',
        documentacao: '# `dicionário.tamanho()`\n\n' +
            'Retorna a quantidade de chaves do dicionário.\n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\n' +
            'var d = {"a": 1, "b": 2, "c": 3}\n' +
            'escreva(d.tamanho()) // 3\n```' +
            '\n\n## Formas de uso\n',
        exemploCodigo: 'dicionário.tamanho()',
    },
    remover: {
        tipoRetorno: 'lógico',
        argumentos: [new informacao_elemento_sintatico_1.InformacaoElementoSintatico('chave', 'texto')],
        implementacao: (interpretador, valor, chave) => Promise.resolve(delete valor[chave]),
        assinaturaFormato: `dicionário.remover(chave: qualquer)`,
    },
    valores: {
        tipoRetorno: '<T>[]',
        argumentos: [],
        implementacao: (interpretador, valor) => {
            return Promise.resolve(Object.values(valor));
        },
    },
};

},{"../informacao-elemento-sintatico":80,"../interpretador/pares-dicionario":101}],9:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const informacao_elemento_sintatico_1 = require("../informacao-elemento-sintatico");
exports.default = {
    absoluto: {
        tipoRetorno: 'número',
        argumentos: [],
        implementacao: (interpretador, valor) => {
            return Promise.resolve(Math.abs(valor));
        },
        assinaturaFormato: 'número.absoluto()',
        documentacao: '# `número.absoluto()`\n\n' +
            'Retorna a versão absoluta de um número, ou seja, seu valor sem sinal.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\n' +
            'var n = -5\n' +
            'escreva(n.absoluto()) // 5\n```' +
            '\n\n## Formas de uso\n',
        exemploCodigo: 'numero.absoluto()',
    },
    arredondarParaBaixo: {
        tipoRetorno: 'número',
        argumentos: [],
        implementacao: (interpretador, valor) => {
            return Promise.resolve(Math.floor(valor));
        },
        assinaturaFormato: 'número.arredondarParaBaixo()',
        documentacao: '# `número.arredondarParaBaixo()`\n\n' +
            'Retira as partes decimais de um número com partes decimais e retorna sua parte inteira. Se o número já é inteiro, devolve apenas o próprio número.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\n' +
            'var n = 2.5\n' +
            'escreva(n.arredondarParaBaixo()) // 2\n```' +
            '\n\n## Formas de uso\n',
        exemploCodigo: 'numero.arredondarParaBaixo()',
    },
    arredondarParaCima: {
        tipoRetorno: 'número',
        argumentos: [],
        implementacao: (interpretador, valor) => {
            return Promise.resolve(Math.ceil(valor));
        },
        assinaturaFormato: 'número.arredondarParaCima()',
        documentacao: '# `número.arredondarParaCima()`\n\n' +
            'Arredonda um número com partes decimais para cima, ou seja, para o próximo número inteiro.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\n' +
            'var n = 2.5\n' +
            'escreva(n.arredondarParaCima()) // 3\n```' +
            '\n\n## Formas de uso\n',
        exemploCodigo: 'numero.arredondarParaCima()',
    },
    formatar: {
        tipoRetorno: 'texto',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('opcoesFormatacao', 'dicionário', false, [], 'Dicionário com opções de formatação, como número de casas decimais.'),
        ],
        implementacao: (interpretador, valor, opcoes) => {
            let minimoCasasDecimais = 2;
            if (opcoes && opcoes.casasDecimais !== undefined) {
                minimoCasasDecimais = opcoes.casasDecimais;
            }
            let maximoCasasDecimais = 2;
            if (opcoes && opcoes.maximoCasasDecimais !== undefined) {
                maximoCasasDecimais = opcoes.maximoCasasDecimais;
            }
            return Promise.resolve(valor.toLocaleString('pt-BR', {
                minimumFractionDigits: minimoCasasDecimais,
                maximumFractionDigits: maximoCasasDecimais,
            }));
        },
        assinaturaFormato: 'número.formatar(opcoesFormatacao)',
        documentacao: '# `número.formatar(opcoesFormatacao)`\n\n' +
            'Formata um número para o padrão brasileiro, com separador de milhar e vírgula como separador decimal.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\n' +
            'var n = 1234.56\n' +
            'escreva(n.formatar()) // 1.234,56\n' +
            'escreva(n.formatar({ minimoCasasDecimais: 2, maximoCasasDecimais: 3 })) // 1.234,568\n```' +
            '\n\n## Formas de uso\n',
        exemploCodigo: 'numero.formatar({ maximoCasasDecimais: 2 })',
    },
};

},{"../informacao-elemento-sintatico":80}],10:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.implementacaoParticao = void 0;
const informacao_elemento_sintatico_1 = require("../informacao-elemento-sintatico");
const construtos_1 = require("../construtos");
const excecoes_1 = require("../excecoes");
const implementacaoParticao = (interpretador, texto, separador, ...args) => {
    if (args.length > 0) {
        return Promise.reject(new excecoes_1.ErroEmTempoDeExecucao(null, `A função "partição" aceita apenas um argumento.`, interpretador.linhaDeclaracaoAtual));
    }
    if (typeof texto !== 'string') {
        return Promise.reject(new excecoes_1.ErroEmTempoDeExecucao(null, `A função "partição" só pode ser chamada em textos.`, interpretador.linhaDeclaracaoAtual));
    }
    if (separador === undefined) {
        return Promise.reject(new excecoes_1.ErroEmTempoDeExecucao(null, `A função "partição" requer um argumento separador.`, interpretador.linhaDeclaracaoAtual));
    }
    if (typeof separador !== 'string') {
        return Promise.reject(new excecoes_1.ErroEmTempoDeExecucao(null, 'O separador deve ser do tipo texto.', interpretador.linhaDeclaracaoAtual));
    }
    if (separador === '') {
        return Promise.reject(new excecoes_1.ErroEmTempoDeExecucao(null, 'O separador não pode ser uma string vazia.', interpretador.linhaDeclaracaoAtual));
    }
    const indice = texto.indexOf(separador);
    let partes;
    if (indice === -1) {
        partes = [texto, '', ''];
    }
    else {
        const antes = texto.substring(0, indice);
        const depois = texto.substring(indice + separador.length);
        partes = [antes, separador, depois];
    }
    // Os textos da tupla são escritos entre aspas, como em toda tupla:
    // `("a", ",", "b")` (issue #1509).
    const elementos = partes.map((p) => new construtos_1.Literal(interpretador.hashArquivoDeclaracaoAtual, interpretador.linhaDeclaracaoAtual, p, 'texto'));
    const tupla = new construtos_1.TuplaN(interpretador.hashArquivoDeclaracaoAtual, interpretador.linhaDeclaracaoAtual, elementos);
    return Promise.resolve(tupla);
};
exports.implementacaoParticao = implementacaoParticao;
const primitivas = {
    aparar: {
        tipoRetorno: 'texto',
        argumentos: [],
        implementacao: (interpretador, texto) => Promise.resolve(texto.trim()),
        assinaturaFormato: 'texto.aparar()',
        documentacao: '# `texto.aparar()` \n \n' +
            'Remove espaços em branco no início e no fim de um texto.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "   meu texto com espaços no início e no fim       "\n' +
            'escreva("|" + t.aparar() + "|") // "|meu texto com espaços no início e no fim|"\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.aparar()',
    },
    apararFim: {
        tipoRetorno: 'texto',
        argumentos: [],
        implementacao: (interpretador, texto) => Promise.resolve(texto.trimEnd()),
        assinaturaFormato: 'texto.apararFim()',
        documentacao: '# `texto.apararFim()` \n \n' +
            'Remove espaços em branco no no fim de um texto.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "   meu texto com espaços no início e no fim       "\n' +
            'escreva("|" + t.apararFim() + "|") // "|   meu texto com espaços no início e no fim|"\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.apararFim()',
    },
    apararInicio: {
        tipoRetorno: 'texto',
        argumentos: [],
        implementacao: (interpretador, texto) => Promise.resolve(texto.trimStart()),
        assinaturaFormato: 'texto.apararInicio()',
        documentacao: '# `texto.apararInicio()` \n \n' +
            'Remover espaços em branco no início e no fim de um texto.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "   meu texto com espaços no início e no fim       "\n' +
            'escreva("|" + t.apararInicio() + "|") // "|meu texto com espaços no início e no fim       |"\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.apararInicio()',
    },
    comecaCom: {
        tipoRetorno: 'lógico',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('prefixo', 'texto', true, [], 'O prefixo a ser verificado no início do texto.'),
        ],
        implementacao: (interpretador, texto, prefixo) => Promise.resolve(texto.startsWith(prefixo)),
        assinaturaFormato: 'texto.comecaCom(prefixo: texto)',
        documentacao: '# `texto.comecaCom(prefixo)` \n \n' +
            'Verifica se um texto começa com o prefixo especificado e retorna um valor lógico (verdadeiro ou falso).' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar mensagem = "Olá, bem-vindo ao meu mundo."\n' +
            'escreva(mensagem.comecaCom("Olá")) // verdadeiro\n' +
            'escreva(mensagem.comecaCom("mundo")) // falso\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.comecaCom(prefixo)',
    },
    começaCom: {
        tipoRetorno: 'lógico',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('prefixo', 'texto', true, [], 'O prefixo a ser verificado no início do texto.'),
        ],
        implementacao: (interpretador, texto, prefixo) => Promise.resolve(texto.startsWith(prefixo)),
        assinaturaFormato: 'texto.começaCom(prefixo: texto)',
        documentacao: '# `texto.começaCom(prefixo)` \n \n' +
            'Verifica se um texto começa com o prefixo especificado e retorna um valor lógico (verdadeiro ou falso).' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar mensagem = "Olá, bem-vindo ao meu mundo."\n' +
            'escreva(mensagem.começaCom("Olá")) // verdadeiro\n' +
            'escreva(mensagem.começaCom("mundo")) // falso\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.começaCom(prefixo)',
    },
    concatenar: {
        tipoRetorno: 'texto',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('outroTexto', 'texto', true, [], 'O texto a ser concatenado.'),
        ],
        variadico: true,
        implementacao: (interpretador, ...textos) => Promise.resolve(''.concat(...textos)),
        assinaturaFormato: 'texto.concatenar(...outroTexto: texto)',
        documentacao: '# `texto.concatenar(outroTexto)` \n \n' +
            'Realiza a junção de palavras/textos.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t1 = "um"\n' +
            'var t2 = "dois três"\n' +
            'escreva(t1.concatenar(t2)) // "umdois três"\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.concatenar(outroTexto)',
    },
    dividir: {
        tipoRetorno: 'texto[]',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('delimitador', 'texto', true, [], 'O delimitador usado para dividir o texto.'),
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('limite', 'número', false, [], '(Opcional) Número limite de elementos a serem retornados.'),
        ],
        implementacao: (interpretador, texto, divisor, limite) => {
            if (limite) {
                return Promise.resolve(texto.split(divisor, limite));
            }
            return Promise.resolve(texto.split(divisor));
        },
        assinaturaFormato: 'texto.dividir(delimitador: texto, limite?: inteiro)',
        documentacao: '# `texto.dividir(delimitador)` \n \n' +
            'Divide o texto pelo separador passado como parâmetro.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "um dois três"\n' +
            "t.dividir(' ') // ['um','dois','três']\n```" +
            '\n\n ### Formas de uso  \n',
        exemploCodigo: "texto.dividir('<delimitador (, ; ' ')>')",
    },
    encontrar: {
        tipoRetorno: 'inteiro',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('subtexto', 'texto', true, [], 'O texto que deve ser buscado.'),
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('indiceInicio', 'número', false, [], '(Opcional) O índice opcional para iniciar a busca.'),
        ],
        implementacao: (interpretador, texto, subtexto, indiceInicio) => {
            if (indiceInicio !== undefined) {
                return Promise.resolve(texto.indexOf(subtexto, indiceInicio));
            }
            return Promise.resolve(texto.indexOf(subtexto));
        },
        assinaturaFormato: 'texto.encontrar(subtexto: texto, indiceInicio?: número)',
        documentacao: '# `texto.encontrar(subtexto, indiceInicio)` \n \n' +
            'Retorna o índice inicial de um subtexto. Retorna -1 caso não encontre.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "um dois três"\n' +
            't.encontrar("dois") // 3\n' +
            't.encontrar("quatro") // -1\n' +
            't.encontrar("dois", 4) // -1\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.encontre(subtexto, indiceInicio?)',
    },
    encontrarUltimo: {
        tipoRetorno: 'inteiro',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('subtexto', 'texto', true, [], 'O texto que deve ser buscado.'),
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('indiceFim', 'número', false, [], '(Opcional) O índice máximo para buscar a última ocorrência.'),
        ],
        implementacao: (interpretador, texto, subtexto, indiceFim) => {
            if (indiceFim !== undefined) {
                return Promise.resolve(texto.lastIndexOf(subtexto, indiceFim));
            }
            return Promise.resolve(texto.lastIndexOf(subtexto));
        },
        assinaturaFormato: 'texto.encontrarUltimo(subtexto: texto, indiceFim?: número)',
        documentacao: '# `texto.encontrarUltimo(subtexto, indiceFim)` \n \n' +
            'Retorna o índice da última ocorrência de um subtexto. Retorna -1 caso não encontre.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "um dois um"\n' +
            't.encontrarUltimo("um") // 8\n' +
            't.encontrarUltimo("três") // -1\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.encontrarUltimo(subtexto, indiceFim?)',
    },
    encontrarÚltimo: {
        tipoRetorno: 'inteiro',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('subtexto', 'texto', true, [], 'O texto que deve ser buscado.'),
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('indiceFim', 'número', false, [], '(Opcional) O índice máximo para buscar a última ocorrência.'),
        ],
        implementacao: (interpretador, texto, subtexto, indiceFim) => {
            if (indiceFim !== undefined) {
                return Promise.resolve(texto.lastIndexOf(subtexto, indiceFim));
            }
            return Promise.resolve(texto.lastIndexOf(subtexto));
        },
        assinaturaFormato: 'texto.encontrarÚltimo(subtexto: texto, indiceFim?: número)',
        documentacao: '# `texto.encontrarÚltimo(subtexto, indiceFim)` \n \n' +
            'Retorna o índice da última ocorrência de um subtexto. Retorna -1 caso não encontre.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "um dois um"\n' +
            't.encontrarÚltimo("um") // 8\n' +
            't.encontrarÚltimo("três") // -1\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.encontrarÚltimo(subtexto, indiceFim?)',
    },
    fatiar: {
        tipoRetorno: 'texto',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('inicio', 'número', true, [], 'A posição inicial da fatia.'),
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('fim', 'número', false, [], '(Opcional) A posição final da fatia. Se não fornecido, seleciona até o final do texto.'),
        ],
        implementacao: (interpretador, texto, inicio, fim) => Promise.resolve(texto.slice(inicio, fim)),
        assinaturaFormato: 'texto.fatiar(inicio: número, fim?: número)',
        documentacao: '# `texto.fatiar(inicio)` \n \n' +
            'Extrai uma fatia do texto, dadas posições de início e fim.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "Um dois três quatro"\n' +
            't.fatiar() // "um dois três quatro", ou seja, não faz coisa alguma.\n' +
            't.fatiar(2, 7) // "dois"\n' +
            't.fatiar(8, 12) // "três"\n' +
            't.fatiar(8) // "três quatro", ou seja, seleciona tudo da posição 8 até o final do texto.\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.fatiar(início, final)\n' + 'texto.fatiar(aPartirDaPosicao)',
    },
    inclui: {
        tipoRetorno: 'lógico',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('elemento', 'texto', true, [], 'O elemento a ser verificado se está contido no texto.'),
        ],
        implementacao: (interpretador, texto, elemento) => Promise.resolve(texto.includes(elemento)),
        assinaturaFormato: 'inclui(elemento: texto)',
        documentacao: '# `texto.inclui(elemento)` \n \n' +
            'Devolve verdadeiro se elemento passado por parâmetro está contido no texto, e falso em caso contrário.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "um dois três"\n' +
            't.inclui("dois") // verdadeiro\n' +
            't.inclui("quatro") // falso\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: "texto.inclui('palavra')",
    },
    inverter: {
        tipoRetorno: 'texto',
        argumentos: [],
        implementacao: (interpretador, texto) => Promise.resolve(texto.split('').reduce((texto, caracter) => (texto = caracter + texto), '')),
        assinaturaFormato: 'texto.inverter()',
        documentacao: '# `texto.inverter()` \n \n' +
            'Inverte as letras de um texto.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "um dois três"\n' +
            't.inverter() // "sêrt siod mu"```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.inverter()',
    },
    maiusculo: {
        tipoRetorno: 'texto',
        argumentos: [],
        implementacao: (interpretador, texto) => Promise.resolve(texto.toUpperCase()),
        assinaturaFormato: 'texto.maiusculo()',
        documentacao: '# `texto.maiusculo()` \n \n' +
            'Converte todos os caracteres alfabéticos para suas respectivas formas em maiúsculo.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "tudo em minúsculo"\n' +
            'escreva(t.maiusculo()) // "TUDO EM MINÚSCULO"\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.maiusculo()',
    },
    minusculo: {
        tipoRetorno: 'texto',
        argumentos: [],
        implementacao: (interpretador, texto) => Promise.resolve(texto.toLowerCase()),
        assinaturaFormato: 'texto.minusculo()',
        documentacao: '# `texto.minusculo()` \n \n' +
            'Converte todos os caracteres alfabéticos para suas respectivas formas em minúsculo.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "TUDO EM MAIÚSCULO"\n' +
            'escreva(t.minusculo()) // "tudo em maiúsculo"\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.minusculo()',
    },
    particao: {
        tipoRetorno: 'tupla',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('separador', 'texto', true, [], 'O separador usado para partir o texto.'),
        ],
        implementacao: exports.implementacaoParticao,
        assinaturaFormato: 'texto.particao(separador: texto)',
        documentacao: '# `texto.particao(separador)` \n \n' +
            'Divide o texto na primeira ocorrência do separador e retorna uma tupla com: ' +
            'o que vem antes, o separador e o que vem depois.',
        exemploCodigo: 'texto.particao(" ")',
    },
    partição: {
        tipoRetorno: 'tupla',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('separador', 'texto', true, [], 'O separador usado para partir o texto.'),
        ],
        implementacao: exports.implementacaoParticao,
        assinaturaFormato: 'texto.partição(separador: texto)',
        documentacao: '# `texto.partição(separador)` \n \n' +
            'Divide o texto na primeira ocorrência do separador e retorna uma tupla com: ' +
            'o que vem antes, o separador e o que vem depois.',
        exemploCodigo: 'texto.partição(" ")',
    },
    substituir: {
        tipoRetorno: 'texto',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('textoASerSubstituido', 'texto', true, [], 'Texto a ser substituído.'),
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('substituto', 'texto', true, [], 'A substituição'),
        ],
        implementacao: (interpretador, texto, elemento, substituto) => Promise.resolve(texto.replace(elemento, substituto)),
        assinaturaFormato: 'texto.substituir(textoASerSubstituido: texto, substituto: texto)',
        documentacao: '# `texto.substituir(textoASerSubstituido, substituto)` \n \n' +
            'Substitui a primeira ocorrência no texto do primeiro parâmetro pelo segundo parâmetro.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "Eu gosto de caju"\n' +
            't.substituir("caju", "graviola") // Resultado será "Eu gosto de graviola"\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: "texto.substituir('palavra a ser substituída','nova palavra')",
    },
    subtexto: {
        tipoRetorno: 'texto',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('inicio', 'inteiro', true, [], 'A posição de início do texto a ser extraído.'),
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('fim', 'inteiro', true, [], 'A posição de fim do texto a ser extraído.'),
        ],
        implementacao: (interpretador, texto, inicio, fim) => Promise.resolve(texto.slice(inicio, fim)),
        assinaturaFormato: 'texto.subtexto(inicio: inteiro, fim: inteiro)',
        documentacao: '# `texto.subtexto(inicio, fim)` \n\n' +
            'Extrai uma fatia do texto, dadas posições de início e fim.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "Eu gosto de caju e de graviola"\n' +
            't.subtexto(3, 16) // Resultado será "gosto de caju"\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.subtexto(posiçãoInicial, posiçãoFinal)',
    },
    tamanho: {
        tipoRetorno: 'inteiro',
        argumentos: [],
        implementacao: (interpretador, texto) => Promise.resolve(texto.length),
        assinaturaFormato: 'texto.tamanho()',
        documentacao: '# `texto.tamanho()` \n\n' +
            'Devolve um número inteiro com o número de caracteres do texto.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "Um dois três quatro"\n' +
            't.tamanho() // 19\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.tamanho()',
    },
    terminaCom: {
        tipoRetorno: 'lógico',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('sufixo', 'texto', true, [], 'O sufixo a ser verificado no final do texto.'),
        ],
        implementacao: (interpretador, texto, sufixo) => Promise.resolve(texto.endsWith(sufixo)),
        assinaturaFormato: 'texto.terminaCom(sufixo: texto)',
        documentacao: '# `texto.terminaCom(sufixo)` \n \n' +
            'Verifica se um texto termina com o sufixo especificado e retorna um valor lógico (verdadeiro ou falso).' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar mensagem = "Olá, bem-vindo ao meu mundo."\n' +
            'escreva(mensagem.terminaCom(".")) // verdadeiro\n' +
            'escreva(mensagem.terminaCom("mundo")) // falso\n' +
            'escreva(mensagem.terminaCom("mundo.")) // verdadeiro\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.terminaCom(sufixo)',
    },
    tudoMaiusculo: {
        tipoRetorno: 'lógico',
        argumentos: [],
        implementacao: (interpretador, texto) => Promise.resolve(texto === texto.toUpperCase()),
        assinaturaFormato: 'texto.tudoMaiusculo()',
        documentacao: '# `texto.tudoMaiusculo()` \n\n' +
            'Devolve verdadeiro se todos os caracteres alfabéticos do texto estão em maiúsculo, e falso em caso contrário.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t1 = "TUDO EM MAIÚSCULO"\n' +
            'var t2 = "Tudo em Maiúsculo"\n' +
            't1.tudoMaiusculo() // verdadeiro\n' +
            't2.tudoMaiusculo() // falso\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.tudoMaiusculo()',
    },
    tudoMinusculo: {
        tipoRetorno: 'lógico',
        argumentos: [],
        implementacao: (interpretador, texto) => Promise.resolve(texto === texto.toLowerCase()),
        assinaturaFormato: 'texto.tudoMinusculo()',
        documentacao: '# `texto.tudoMinusculo()` \n\n' +
            'Devolve verdadeiro se todos os caracteres alfabéticos do texto estão em minúsculo, e falso em caso contrário.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t1 = "tudo em minúsculo"\n' +
            'var t2 = "Tudo em Minúsculo"\n' +
            't1.tudoMinusculo() // verdadeiro\n' +
            't2.tudoMinusculo() // falso\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.tudoMinusculo()',
    },
    apararInício: {
        tipoRetorno: 'texto',
        argumentos: [],
        implementacao: (interpretador, texto) => Promise.resolve(texto.trimStart()),
        assinaturaFormato: 'texto.apararInício()',
        documentacao: '# `texto.apararInício()` \n \n' +
            'Remover espaços em branco no início e no fim de um texto.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "   meu texto com espaços no início e no fim       "\n' +
            'escreva("|" + t.apararInício() + "|") // "|meu texto com espaços no início e no fim       |"\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.apararInício()',
    },
    maiúsculo: {
        tipoRetorno: 'texto',
        argumentos: [],
        implementacao: (interpretador, texto) => Promise.resolve(texto.toUpperCase()),
        assinaturaFormato: 'texto.maiúsculo()',
        documentacao: '# `texto.maiúsculo()` \n \n' +
            'Converte todos os caracteres alfabéticos para suas respectivas formas em maiúsculo.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "tudo em minúsculo"\n' +
            'escreva(t.maiúsculo()) // "TUDO EM MINÚSCULO"\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.maiúsculo()',
    },
    minúsculo: {
        tipoRetorno: 'texto',
        argumentos: [],
        implementacao: (interpretador, texto) => Promise.resolve(texto.toLowerCase()),
        assinaturaFormato: 'texto.minúsculo()',
        documentacao: '# `texto.minúsculo()` \n \n' +
            'Converte todos os caracteres alfabéticos para suas respectivas formas em minúsculo.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t = "TUDO EM MAIÚSCULO"\n' +
            'escreva(t.minúsculo()) // "tudo em maiúsculo"\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.minúsculo()',
    },
    tudoMaiúsculo: {
        tipoRetorno: 'lógico',
        argumentos: [],
        implementacao: (interpretador, texto) => Promise.resolve(texto === texto.toUpperCase()),
        assinaturaFormato: 'texto.tudoMaiúsculo()',
        documentacao: '# `texto.tudoMaiúsculo()` \n\n' +
            'Devolve verdadeiro se todos os caracteres alfabéticos do texto estão em maiúsculo, e falso em caso contrário.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t1 = "TUDO EM MAIÚSCULO"\n' +
            'var t2 = "Tudo em Maiúsculo"\n' +
            't1.tudoMaiúsculo() // verdadeiro\n' +
            't2.tudoMaiúsculo() // falso\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.tudoMaiúsculo()',
    },
    tudoMinúsculo: {
        tipoRetorno: 'lógico',
        argumentos: [],
        implementacao: (interpretador, texto) => Promise.resolve(texto === texto.toLowerCase()),
        assinaturaFormato: 'texto.tudoMinúsculo()',
        documentacao: '# `texto.tudoMinúsculo()` \n\n' +
            'Devolve verdadeiro se todos os caracteres alfabéticos do texto estão em minúsculo, e falso em caso contrário.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar t1 = "tudo em minúsculo"\n' +
            'var t2 = "Tudo em Minúsculo"\n' +
            't1.tudoMinúsculo() // verdadeiro\n' +
            't2.tudoMinúsculo() // falso\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'texto.tudoMinúsculo()',
    },
};
/**
 * `contem` (e `contém`) é sinônimo de `inclui`.
 */
const sinonimoInclui = (nome) => ({
    ...primitivas.inclui,
    assinaturaFormato: 'texto.' + nome + '(elemento: texto)',
    documentacao: '# `texto.' + nome + '(elemento)`\n\n' +
        'Sinônimo de `texto.inclui(elemento)`. ' +
        'Devolve `verdadeiro` se o elemento está contido, e `falso` em caso contrário.',
    exemploCodigo: 'texto.' + nome + '(elemento)',
});
primitivas.contem = sinonimoInclui('contem');
primitivas.contém = sinonimoInclui('contém');
exports.default = primitivas;

},{"../construtos":42,"../excecoes":76,"../informacao-elemento-sintatico":80}],11:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const estruturas_1 = require("../interpretador/estruturas");
const informacao_elemento_sintatico_1 = require("../informacao-elemento-sintatico");
const construtos_1 = require("../construtos");
const excecoes_1 = require("../excecoes");
/**
 * Posição de um elemento no vetor. Um caractere é igual ao texto de mesma
 * letra, como em `["a"].inclui('a')` (issue #1537).
 * @param {unknown[]} vetor O vetor.
 * @param {unknown} elemento O elemento procurado.
 * @returns {number} A posição, ou -1 se o elemento não está no vetor.
 */
function indiceDoElemento(vetor, elemento) {
    const procurado = (0, estruturas_1.caractereParaTexto)(elemento);
    return vetor.findIndex((atual) => (0, estruturas_1.caractereParaTexto)(atual) === procurado);
}
const primitivas = {
    adicionar: {
        tipoRetorno: 'qualquer[]',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('elemento', 'qualquer', true, [], 'Os elementos a serem adicionados ao vetor.'),
        ],
        implementacao: (interpretador, vetor, elemento) => {
            vetor.push(elemento);
            return Promise.resolve(vetor);
        },
        assinaturaFormato: 'vetor.adicionar(...elemento: qualquer)',
        documentacao: '# `vetor.adicionar(elemento)` \n \n' +
            'Adiciona um ou mais elementos em um vetor.' +
            '\n\n ## Exemplo de Código\n' +
            '```delegua\nv.adicionar(7)\n' +
            'v.adicionar(5)\n' +
            'v.adicionar(3)\n' +
            'escreva(v) // [7, 5, 3]\n```' +
            '\n\n ### Formas de uso  \n',
        exemploCodigo: 'vetor.adicionar(elemento)',
    },
    concatenar: {
        tipoRetorno: 'qualquer[]',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('outroVetor', 'qualquer[]', true, [], 'O outro vetorm ou outros vetores, a serem concatenados a este vetor.'),
        ],
        variadico: true,
        implementacao: (interpretador, vetor, ...outrosVetores) => {
            return Promise.resolve(vetor.concat(...outrosVetores));
        },
        assinaturaFormato: 'vetor.concatenar(...outroVetor: qualquer[])',
        documentacao: '# `vetor.concatenar(outroVetor)` \n \n' +
            'Adiciona ao conteúdo do vetor um ou mais elementos' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar v = [7, 5, 3]\n' +
            'escreva(v.concatenar([1, 2, 4])) // [7, 5, 3, 1, 2, 4]\n```' +
            '\n\n ### Formas de uso  \n',
        exemploCodigo: 'vetor.concatenar(...argumentos)',
    },
    empilhar: {
        tipoRetorno: 'qualquer[]',
        argumentos: [new informacao_elemento_sintatico_1.InformacaoElementoSintatico('elemento', 'qualquer', true, [], '')],
        implementacao: (interpretador, vetor, elemento) => {
            vetor.push(elemento);
            return Promise.resolve(vetor);
        },
        assinaturaFormato: 'vetor.empilhar(elemento: qualquer)',
        documentacao: '# `vetor.empilhar(elemento)` \n \n' +
            'Adiciona um elemento ao final do vetor, como se o vetor fosse uma pilha na vertical.' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar v = []\n' +
            'v.empilhar(7)\n' +
            'v.empilhar(5)\n' +
            'v.empilhar(3)\n' +
            'escreva(v) // [7, 5, 3]\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'vetor.empilhar(elemento)',
    },
    encaixar: {
        tipoRetorno: 'qualquer[]',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('inicio', 'inteiro', false),
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('excluirQuantidade', 'número', false),
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('itens', 'qualquer[]', false),
        ],
        variadico: true,
        implementacao: (interpretador, vetor, posicaoInicial, quantidadeExclusao, ...itens) => {
            let elementos = [];
            // Sem argumentos, `encaixar()` não faz coisa alguma.
            if (posicaoInicial === undefined || posicaoInicial === null) {
                return Promise.resolve(vetor);
            }
            if (quantidadeExclusao || quantidadeExclusao === 0) {
                elementos = !itens.length
                    ? vetor.splice(posicaoInicial, quantidadeExclusao)
                    : vetor.splice(posicaoInicial, quantidadeExclusao, ...itens);
                return Promise.resolve(elementos);
            }
            else {
                elementos = !itens.length
                    ? vetor.splice(posicaoInicial)
                    : vetor.splice(posicaoInicial, ...itens);
                return Promise.resolve(elementos);
            }
        },
        assinaturaFormato: 'vetor.encaixar(posicaoInicial?: número, quantidadeExclusao?: número, itens?: qualquer[])',
        documentacao: '# `vetor.encaixar(posicaoInicial, quantidadeExclusao, itens)` \n \n' +
            'Encaixa um vetor em outro, dadas posições de início e quantidade de ítens a serem excluídos do vetor original. \n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar v = [1, 2, 3, 4, 5]\n' +
            'escreva(v.encaixar()) // "[1, 2, 3, 4, 5]", ou seja, não faz coisa alguma.\n' +
            `var v1 = v.encaixar(2)\n` +
            'escreva(v) // "[3, 4, 5]", ou seja, a posição 2, onde fica o 3, passa a ser a nova posição inicial do vetor.\n' +
            'escreva(v1) // "[1, 2]", ou seja, o retorno de `encaixar()` são as posições removidas do vetor original.\n' +
            'var v2 = [1, 2, 3, 4, 5]\n' +
            'escreva(v2.encaixar(2, 1)) // "[3]"\n' +
            'escreva(v2) // "[1, 2, 4, 5]"\n```' +
            'var v3 = [1, 2, 3, 4, 5]\n' +
            'escreva(v3.encaixar(2, 1, "teste")) // "[3]"\n' +
            'escreva(v3) // "[1, 2, "teste", 4, 5]"\n```' +
            '\n\n ### Formas de uso \n' +
            '`encaixar` suporta sobrecarga do método.\n\n',
        exemploCodigo: 'vetor.encaixar(<nova posição inicial>)\n' +
            'vetor.encaixar(<a partir desta posição>, <exclua esta quantidade de elementos>)\n' +
            'vetor.encaixar(<a partir desta posição>, <exclua esta quantidade de elementos>, <adicione estes elementos>)',
    },
    fatiar: {
        tipoRetorno: 'qualquer[]',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('inicio', 'número', false, [], 'A posição de início do vetor a ser fatiado. Se não fornecido, retorna o vetor inteiro.'),
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('fim', 'número', false, [], 'A posição de fim do vetor a ser fatiado.'),
        ],
        implementacao: (interpretador, vetor, inicio, fim) => Promise.resolve(vetor.slice(inicio, fim)),
        assinaturaFormato: 'vetor.fatiar(inicio?: número, fim?: número)',
        documentacao: '# `vetor.fatiar(inicio, fim)` \n \n' +
            'Extrai uma fatia do vetor, dadas posições de início e fim. \n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar v = [1, 2, 3, 4, 5]\n' +
            'escreva(v.fatiar()) // "[1, 2, 3, 4, 5]", ou seja, não faz coisa alguma.\n' +
            'escreva(v.fatiar(2, 4)) // "[3, 4]"\n' +
            'escreva(v.fatiar(2)) // "[3, 4, 5]", ou seja, extrai trecho da 3ª posição até o final do vetor.\n```' +
            '\n\n ### Formas de uso \n' +
            'Fatiar suporta sobrecarga do método.\n\n',
        exemploCodigo: 'vetor.fatiar(<a partir desta posição>)\n' +
            'vetor.fatiar(<a partir desta posição>, <até esta posição>)',
    },
    filtrarPor: {
        tipoRetorno: 'qualquer[]',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('funcao', 'função', true, [], 'A função de filtragem.'),
        ],
        implementacao: async (interpretador, vetor, funcao) => {
            if (funcao === undefined || funcao === null) {
                return Promise.reject("É necessário passar uma função para o método 'filtrarPor'");
            }
            const retorno = [];
            for (let elemento of vetor) {
                const resultadoChamada = await funcao.chamar(interpretador, [elemento]);
                if (resultadoChamada &&
                    resultadoChamada.hasOwnProperty('valorRetornado') &&
                    resultadoChamada.valorRetornado.valor === true) {
                    retorno.push(elemento);
                }
            }
            return retorno;
        },
        assinaturaFormato: 'vetor.filtrarPor(funcao: função)',
        documentacao: '# `vetor.filtrarPor(funcao)` \n \n' +
            'Devolve todos os elementos de um vetor cujo resultado da execução de uma função, passada por parâmetro, seja verdadeiro.\n' +
            '\n\n ### Exemplo de Código\n' +
            '\n\n```delegua\nvar v = [1, 2, 3, 4, 5]\n' +
            'var funcaoNumerosImpares = funcao (n) { retorna n % 2 > 0 }\n' +
            'escreva(v.filtrarPor(funcaoNumerosImpares)) // "[1, 3, 5]"\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'vetor.filtrarPor(funcao (argumento) { <corpo da função com retorna> })',
    },
    inclui: {
        tipoRetorno: 'lógico',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('elemento', 'qualquer', true, [], 'O elemento a ser verificado se está presente no vetor.'),
        ],
        implementacao: (interpretador, vetor, elemento) => Promise.resolve(indiceDoElemento(vetor, elemento) !== -1),
        assinaturaFormato: 'vetor.inclui(elemento: qualquer)',
        documentacao: '# `vetor.inclui(elemento)` \n \n' +
            'Verifica se o elemento existe no vetor. Devolve `verdadeiro` se existe, e `falso` em caso contrário.\n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar v = [1, 2, 3]\n' +
            'escreva(v.inclui(2)) // verdadeiro\n' +
            'escreva(v.inclui(4)) // falso\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'vetor.inclui(elemento)',
    },
    inverter: {
        tipoRetorno: 'qualquer[]',
        argumentos: [],
        implementacao: (interpretador, vetor) => Promise.resolve(vetor.reverse()),
        assinaturaFormato: 'vetor.inverter()',
        documentacao: '# `vetor.inverter()` \n \n' +
            'Inverte a ordem dos elementos de um vetor.\n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar v = [1, 2, 3]\n' +
            'escreva(v.inverter()) // [3, 2, 1]\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'vetor.inverter()',
    },
    juntar: {
        tipoRetorno: 'texto',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('separador', 'texto', true, [], 'O separador entre elementos do vetor para o texto.'),
        ],
        implementacao: (interpretador, vetor, separador) => Promise.resolve(vetor.join(separador)),
        assinaturaFormato: 'vetor.juntar(separador: texto)',
        documentacao: '# `vetor.juntar(separador = ",")` \n \n' +
            'Junta todos os elementos de um vetor em um texto, separando cada elemento pelo separador passado como parâmetro.\n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar v = [1, 2, 3]\n' +
            'escreva(v.juntar(":")) // "1:2:3"\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'vetor.juntar()\n' + 'vetor.juntar(<separador>)',
    },
    mapear: {
        tipoRetorno: 'qualquer[]',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('funcao', 'função', true, [], 'A função que transforma cada elemento de um vetor em outro elemento a ser retornado em um novo vetor.'),
        ],
        implementacao: async (interpretador, vetor, funcao) => {
            if (funcao === undefined || funcao === null) {
                return Promise.reject("É necessário passar uma função para o método 'mapear'");
            }
            const retorno = [];
            for (let elemento of vetor) {
                let resultado = await funcao.chamar(interpretador, [elemento]);
                retorno.push(interpretador.resolverValor(resultado));
            }
            return retorno;
        },
        assinaturaFormato: 'vetor.mapear(funcao: função)',
        documentacao: '# `vetor.mapear(funcao)`\n\n' +
            'Dada uma função passada como parâmetro, executa essa função para cada elemento do vetor. \n' +
            'Cada elemento retornado por esta função é adicionado ao vetor resultante. \n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar v = [1, 2, 3, 4, 5]\n' +
            'var funcaoPotenciasDeDois = funcao (n) { retorna n ** 2 }\n' +
            'escreva(v.mapear(funcaoPotenciasDeDois)) // [1, 4, 9, 16, 25]\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'vetor.mapear(funcao (argumento) { <corpo da função com retorna> })',
    },
    ordenar: {
        tipoRetorno: 'qualquer[]',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('funcaoOrdenacao', 'função', false, [], '(Opcional) Função para guiar a ordenação.'),
        ],
        implementacao: async (interpretador, vetor, funcaoOrdenacao) => {
            if (funcaoOrdenacao !== undefined && funcaoOrdenacao !== null) {
                for (let i = 0; i < vetor.length - 1; i++) {
                    for (let j = 1; j < vetor.length; j++) {
                        const valorComparacao = await funcaoOrdenacao.chamar(interpretador, [
                            vetor[j - 1],
                            vetor[j],
                        ]);
                        const valorComparacaoResolvido = interpretador.resolverValor(valorComparacao);
                        if (valorComparacaoResolvido > 0) {
                            const aux = vetor[j];
                            vetor[j] = vetor[j - 1];
                            vetor[j - 1] = aux;
                        }
                    }
                }
                return vetor;
            }
            if (!vetor.every((v) => typeof v === 'number')) {
                vetor.sort();
            }
            else {
                vetor.sort((a, b) => a - b);
            }
            return vetor;
        },
        assinaturaFormato: 'vetor.ordenar()',
        documentacao: '# `vetor.ordenar()` \n \n' +
            'Ordena valores de um vetor em ordem crescente.\n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\n// A ordenação padrão é ascendente, ou seja, para o caso de números, a ordem fica do menor para o maior.\n' +
            'var v = [4, 2, 12, 5]\n' +
            'escreva(v.ordenar()) // [2, 4, 5, 12]\n' +
            '// Para o caso de textos, a ordenação é feita em ordem alfabética, caractere a caractere.\n' +
            'var v = ["aaa", "a", "aba", "abb", "abc"]\n' +
            'escreva(v.ordenar()) // ["a", "aaa", "aba", "abb", "abc"]\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'vetor.ordenar()',
    },
    paraTupla: {
        tipoRetorno: 'tupla',
        argumentos: [],
        implementacao: (interpretador, vetor) => {
            if (vetor.length < 2) {
                return Promise.reject(new excecoes_1.ErroEmTempoDeExecucao({
                    hashArquivo: interpretador.hashArquivoDeclaracaoAtual,
                    linha: interpretador.linhaDeclaracaoAtual,
                }, 'Para converter um vetor em tupla, ele precisa ter no mínimo 2 elementos.'));
            }
            // Os elementos ficam em `Literal`, como nas tuplas literais.
            const elementos = vetor.map((item) => new construtos_1.Literal(interpretador.hashArquivoDeclaracaoAtual, interpretador.linhaDeclaracaoAtual, interpretador.resolverValor(item)));
            // Até 10 elementos, a tupla é de tamanho fixo (`Dupla`, `Trio` etc.), como
            // as criadas pela sintaxe `[(...)]`. Acima disso, `TuplaN`.
            if (elementos.length <= 10) {
                return Promise.resolve(new construtos_1.SeletorTuplas(...elementos));
            }
            return Promise.resolve(new construtos_1.TuplaN(interpretador.hashArquivoDeclaracaoAtual, interpretador.linhaDeclaracaoAtual, elementos));
        },
        assinaturaFormato: 'vetor.paraTupla()',
        documentacao: '# `vetor.paraTupla()` \n \n' +
            'Converte o vetor atual em uma tupla imutável. Requer no mínimo 2 elementos.',
        exemploCodigo: 'vetor.paraTupla()',
    },
    remover: {
        tipoRetorno: 'qualquer[]',
        argumentos: [
            new informacao_elemento_sintatico_1.InformacaoElementoSintatico('elemento', 'qualquer', true, [], 'O elemento a ser removido do vetor.'),
        ],
        implementacao: (interpretador, vetor, elemento) => {
            const index = indiceDoElemento(vetor, elemento);
            if (index !== -1)
                vetor.splice(index, 1);
            return Promise.resolve(vetor);
        },
        assinaturaFormato: 'vetor.remover(elemento: qualquer)',
        documentacao: '# `vetor.remover(elemento)` \n \n' +
            'Remove um elemento do vetor caso o elemento exista no vetor.\n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar vetor = [1, 2, 3]\n' +
            'vetor.remover(2)\n' +
            'escreva(vetor) // [1, 3]\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'vetor.remover(elemento)',
    },
    removerPrimeiro: {
        tipoRetorno: 'qualquer',
        argumentos: [],
        implementacao: (interpretador, vetor) => {
            let elemento = vetor.shift();
            return Promise.resolve(elemento);
        },
        assinaturaFormato: 'vetor.removerPrimeiro()',
        documentacao: '# `vetor.removerPrimeiro()` \n \n' +
            'Remove o primeiro elemento do vetor caso o elemento exista no vetor.\n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar vetor = [1, 2, 3]\n' +
            'var primeiroElemento = vetor.removerPrimeiro()\n' +
            'escreva(primeiroElemento) // 1\n' +
            'escreva(vetor) // [2, 3]\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'vetor.removerPrimeiro()',
    },
    removerUltimo: {
        tipoRetorno: 'qualquer',
        argumentos: [],
        implementacao: (interpretador, vetor) => {
            let elemento = vetor.pop();
            return Promise.resolve(elemento);
        },
        assinaturaFormato: 'vetor.removerUltimo()',
        documentacao: '# `vetor.removerUltimo()` \n \n' +
            'Remove o último elemento do vetor caso o elemento exista no vetor.\n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar vetor = [1, 2, 3]\n' +
            'var ultimoElemento = vetor.removerUltimo()\n' +
            'escreva(ultimoElemento) // 3\n' +
            'escreva(vetor) // [1, 2]\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'vetor.removerUltimo()',
    },
    removerÚltimo: {
        tipoRetorno: 'qualquer',
        argumentos: [],
        implementacao: (interpretador, vetor) => {
            let elemento = vetor.pop();
            return Promise.resolve(elemento);
        },
        assinaturaFormato: 'vetor.removerÚltimo()',
        documentacao: '# `vetor.removerÚltimo()` \n \n' +
            'Remove o último elemento do vetor caso o elemento exista no vetor.\n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar vetor = [1, 2, 3]\n' +
            'var ultimoElemento = vetor.removerÚltimo()\n' +
            'escreva(ultimoElemento) // 3\n' +
            'escreva(vetor) // [1, 2]\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'vetor.removerÚltimo()',
    },
    somar: {
        tipoRetorno: 'qualquer',
        argumentos: [],
        implementacao: (interpretador, vetor) => {
            // Valores lógicos contam como 1 (verdadeiro) ou 0 (falso), como em Python,
            // de modo que `[verdadeiro, verdadeiro].somar()` resulta em 2.
            const valores = vetor
                .map((item) => item !== null && typeof item === 'object' && 'valor' in item ? item.valor : item)
                .map((valor) => (typeof valor === 'boolean' ? Number(valor) : valor));
            // Vetor somente com números: soma.
            if (valores.every((valor) => typeof valor === 'number')) {
                return Promise.resolve(valores.reduce((acumulador, valor) => acumulador + valor, 0));
            }
            // Vetor numérico com pelo menos um longo: soma como longo.
            if (valores.every((valor) => typeof valor === 'number' || typeof valor === 'bigint')) {
                return Promise.resolve(valores.reduce((acumulador, valor) => acumulador +
                    (typeof valor === 'bigint' ? valor : BigInt(Math.floor(valor))), BigInt(0)));
            }
            // Vetores com textos: concatena, como o operador `+`.
            // Aqui os lógicos são escritos como texto, e não como 1 ou 0.
            return Promise.resolve(vetor
                .map((item) => interpretador.paraTexto(item !== null && typeof item === 'object' && 'valor' in item
                ? item.valor
                : item))
                .join(''));
        },
        assinaturaFormato: 'vetor.somar()',
        documentacao: '# `vetor.somar()` \n \n' +
            'Soma ou concatena todos os elementos do vetor (de acordo com o tipo de dados desses elementos) e retorna o resultado.\n' +
            'Valores lógicos contam como 1 (verdadeiro) ou 0 (falso), exceto em vetores com textos, onde são concatenados.\n' +
            '\n\n ### Exemplo de Código\n' +
            '\n\n```delegua\nvar vetor = [1, 2, 3, 4, 5]\n' +
            'escreva(vetor.somar()) // 15\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'vetor.somar()',
    },
    tamanho: {
        tipoRetorno: 'número',
        argumentos: [],
        implementacao: (interpretador, vetor) => Promise.resolve(vetor.length),
        assinaturaFormato: 'vetor.tamanho()',
        documentacao: '# `vetor.tamanho()` \n \n' +
            'Retorna o número de elementos que compõem o vetor.\n' +
            '\n\n ## Exemplo de Código\n' +
            '\n\n```delegua\nvar vetor = [0, 1, 2, 3, 4]\n' +
            'escreva(vetor.tamanho()) // 5\n```' +
            '\n\n ### Formas de uso \n',
        exemploCodigo: 'vetor.tamanho()',
    },
};
/**
 * `contem` (e `contém`) é sinônimo de `inclui`.
 */
const sinonimoInclui = (nome) => ({
    ...primitivas.inclui,
    assinaturaFormato: 'vetor.' + nome + '(elemento: qualquer)',
    documentacao: '# `vetor.' + nome + '(elemento)`\n\n' +
        'Sinônimo de `vetor.inclui(elemento)`. ' +
        'Devolve `verdadeiro` se o elemento está contido, e `falso` em caso contrário.',
    exemploCodigo: 'vetor.' + nome + '(elemento)',
});
primitivas.contem = sinonimoInclui('contem');
primitivas.contém = sinonimoInclui('contém');
exports.default = primitivas;

},{"../construtos":42,"../excecoes":76,"../informacao-elemento-sintatico":80,"../interpretador/estruturas":92}],12:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcessoElementoMatriz = void 0;
class AcessoElementoMatriz {
    constructor(hashArquivo, entidadeChamada, indicePrimario, indiceSegundario, simboloFechamento) {
        this.linha = entidadeChamada.linha;
        this.hashArquivo = hashArquivo;
        this.entidadeChamada = entidadeChamada;
        this.indicePrimario = indicePrimario;
        this.indiceSecundario = indiceSegundario;
        this.simboloFechamento = simboloFechamento;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoAcessoElementoMatriz(this);
    }
    paraTexto() {
        return (`<acesso-elemento-matriz entidadeChamada=${this.entidadeChamada.paraTexto()} ` +
            `indicePrimário=${this.indicePrimario.paraTexto()} ` +
            `indiceSecundário=${this.indiceSecundario.paraTexto()} ` +
            `/>`);
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.AcessoElementoMatriz = AcessoElementoMatriz;

},{}],13:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcessoIndiceVariavel = void 0;
/**
 * Definido como `Subscript` em Égua Clássico, esse construto serve para acessar índices de
 * vetores e dicionários.
 */
class AcessoIndiceVariavel {
    constructor(hashArquivo, entidadeChamada, indice, simboloFechamento, tipo = 'qualquer') {
        this.tipo = 'qualquer';
        this.linha = entidadeChamada.linha;
        this.hashArquivo = hashArquivo;
        this.entidadeChamada = entidadeChamada;
        this.indice = indice;
        this.simboloFechamento = simboloFechamento;
        this.tipo = tipo;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoAcessoIndiceVariavel(this);
    }
    paraTexto() {
        return (`<acesso-índice-variável entidadeChamada=${this.entidadeChamada.paraTexto()} ` +
            `índice=${this.indice.paraTexto()} ` +
            `/>`);
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.AcessoIndiceVariavel = AcessoIndiceVariavel;

},{}],14:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcessoIntervaloVariavel = void 0;
/**
 * Construto para acesso de intervalos (fatiamento/slicing) em vetores.
 * Ex: vetor[1:4], vetor[1:4:2], vetor[1:], vetor[:3] ou vetor[:]
 */
class AcessoIntervaloVariavel {
    constructor(hashArquivo, entidadeChamada, indiceInicio, indiceFim, indicePasso, simboloFechamento, tipo = 'qualquer') {
        this.tipo = 'qualquer';
        this.linha = entidadeChamada.linha;
        this.hashArquivo = hashArquivo;
        this.entidadeChamada = entidadeChamada;
        this.indiceInicio = indiceInicio;
        this.indiceFim = indiceFim;
        this.indicePasso = indicePasso;
        this.simboloFechamento = simboloFechamento;
        this.tipo = tipo;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoAcessoIntervaloVariavel(this);
    }
    paraTexto() {
        const inicio = this.indiceInicio ? this.indiceInicio.paraTexto() : '(sem início)';
        const fim = this.indiceFim ? this.indiceFim.paraTexto() : '(sem fim)';
        const passo = this.indicePasso ? this.indicePasso.paraTexto() : '(sem passo)';
        return (`<acesso-índice-variável entidadeChamada=${this.entidadeChamada.paraTexto()} ` +
            `inicio=${inicio} ` +
            `fim=${fim}` +
            `passo=${passo}` +
            `/>`);
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.AcessoIntervaloVariavel = AcessoIntervaloVariavel;

},{}],15:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcessoMetodoOuPropriedade = void 0;
/**
 * Chamado de `Get` em Égua Clássico, é o construto de acesso a métodos ou membros de
 * classe. Foi usado por Delégua até a versão 0.38.4, em que uma especialização maior
 * de tipos é necessária para o correto funcionamento da compilação por LLVM. Os demais
 * dialetos ainda a usam sem problemas.
 */
class AcessoMetodoOuPropriedade {
    constructor(hashArquivo, objeto, simbolo, tipo = 'qualquer') {
        this.linha = objeto.linha;
        this.hashArquivo = hashArquivo;
        this.objeto = objeto;
        this.simbolo = simbolo;
        this.tipo = tipo || objeto.tipo;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoAcessoMetodoOuPropriedade(this);
    }
    paraTexto() {
        return (`<acesso-método-ou-propriedade objeto=${this.objeto.paraTexto()} ` +
            `métodoOuPropriedade=${this.simbolo.lexema} ` +
            `/>`);
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.AcessoMetodoOuPropriedade = AcessoMetodoOuPropriedade;

},{}],16:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcessoMetodo = void 0;
class AcessoMetodo {
    constructor(hashArquivo, objeto, nomeMetodo, tipoRetornoMetodo = 'qualquer') {
        this.tipoRetornoMetodo = 'qualquer';
        this.linha = objeto.linha;
        this.hashArquivo = hashArquivo;
        this.objeto = objeto;
        this.nomeMetodo = nomeMetodo;
        this.tipoRetornoMetodo = tipoRetornoMetodo;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoAcessoMetodo(this);
    }
    paraTexto() {
        return `<acesso-método objeto=${this.objeto.paraTexto()} método=${this.nomeMetodo} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.AcessoMetodo = AcessoMetodo;

},{}],17:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcessoPropriedade = void 0;
class AcessoPropriedade {
    constructor(hashArquivo, objeto, nomePropriedade, tipoRetornoPropriedade = 'qualquer') {
        this.linha = objeto.linha;
        this.hashArquivo = hashArquivo;
        this.objeto = objeto;
        this.nomePropriedade = nomePropriedade;
        this.tipoRetornoPropriedade = tipoRetornoPropriedade;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoAcessoPropriedade(this);
    }
    paraTexto() {
        return `<acesso-propriedade objeto=${this.objeto.paraTexto()} propriedade=${this.nomePropriedade} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.AcessoPropriedade = AcessoPropriedade;

},{}],18:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Agrupamento = void 0;
/**
 * Um agrupamento é essencialmente uma expressão qualquer dentro de parênteses.
 * Usado para resolver precedência de operadores. Por exemplo:
 * `(2 + 2) * 5`, `(2 + 2)` é um agrupamento cuja expressão é `2 + 2`.
 */
class Agrupamento {
    constructor(hashArquivo, linha, expressao) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.expressao = expressao;
        this.tipo = expressao.tipo;
    }
    aceitar(visitante) {
        return visitante.visitarExpressaoAgrupamento(this);
    }
    paraTexto() {
        return `<agrupamento subExpressão=${this.expressao.paraTexto()} tipo=${this.tipo} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Agrupamento = Agrupamento;

},{}],19:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AjudaComoConstruto = void 0;
/**
 * Ajuda pode ser declaração ou construto. Para construto, o comportamento é
 * um pouco diferente do de ajuda como declaração. Por exemplo, se usado com
 * operadores, sempre resolve como um `texto`.
 */
class AjudaComoConstruto {
    constructor(hashArquivo, linha, elemento, funcao = true) {
        this.hashArquivo = hashArquivo;
        this.linha = linha;
        this.valor = elemento;
        this.funcao = funcao;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoAjuda(this);
    }
    paraTexto() {
        let retorno = `<ajuda `;
        if (this.valor) {
            retorno += `elemento=${this.valor.paraTexto()} `;
        }
        retorno += `funcao=${this.funcao ? 'Sim' : 'Não'} />`;
        return retorno;
    }
    paraTextoSaida() {
        throw new Error('Method not implemented.');
    }
}
exports.AjudaComoConstruto = AjudaComoConstruto;

},{}],20:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArgumentoReferenciaFuncao = void 0;
/**
 * Este construto é emitido pelo Avaliador Sintático, e indica para as
 * próximas etapas que este elemento é uma referência de função, mas
 * que não pode ser resolvido em tempo de avaliação sintática.
 */
class ArgumentoReferenciaFuncao {
    constructor(hashArquivo, linha, simboloFuncao) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.simboloFuncao = simboloFuncao;
    }
    async aceitar(visitante) {
        return visitante.visitarExpressaoArgumentoReferenciaFuncao(this);
    }
    paraTexto() {
        return `<argumento-referência-função nomeFunção=${this.simboloFuncao.lexema} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.ArgumentoReferenciaFuncao = ArgumentoReferenciaFuncao;

},{}],21:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AtribuicaoMultipla = void 0;
/**
 * Construto de atribuição múltipla a variáveis já declaradas, como em
 * `a, b = 10, 20`. A atribuição é simultânea: todos os valores à direita são
 * avaliados antes de qualquer variável receber valor, de modo que
 * `a, b = b, a` troca os valores de `a` e `b` (issue #1508).
 */
class AtribuicaoMultipla {
    constructor(hashArquivo, alvos, valores, simboloOperador) {
        this.linha = Number(alvos[0].linha);
        this.hashArquivo = hashArquivo;
        this.alvos = alvos;
        this.valores = valores;
        this.simboloOperador = simboloOperador;
    }
    aceitar(visitante) {
        // O método de visita é opcional na interface: visitantes de outros
        // pacotes podem não implementá-lo.
        if (visitante.visitarExpressaoAtribuicaoMultipla === undefined) {
            throw new Error(`Atribuição múltipla não é suportada por ${visitante.constructor.name}.`);
        }
        return visitante.visitarExpressaoAtribuicaoMultipla(this);
    }
    paraTexto() {
        const alvos = this.alvos.map((alvo) => alvo.paraTexto()).join(' ');
        const valores = this.valores.map((valor) => valor.paraTexto()).join(' ');
        return `<atribuição-múltipla alvos=(${alvos}) valores=(${valores}) />`;
    }
    paraTextoSaida() {
        const alvos = this.alvos.map((alvo) => alvo.simbolo.lexema).join(', ');
        const valores = this.valores.map((valor) => valor.paraTextoSaida()).join(', ');
        return `${alvos} = ${valores}`;
    }
}
exports.AtribuicaoMultipla = AtribuicaoMultipla;

},{}],22:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AtribuicaoPorIndice = void 0;
class AtribuicaoPorIndice {
    constructor(hashArquivo, linha, objeto, indice, valor, simboloOperador) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.objeto = objeto;
        this.indice = indice;
        this.valor = valor;
        this.tipo = valor?.tipo || 'qualquer';
        if (simboloOperador !== undefined) {
            this.simboloOperador = simboloOperador;
        }
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoAtribuicaoPorIndice(this);
    }
    paraTexto() {
        return (`<atribuição-por-índice objeto=${this.objeto.paraTexto()} ` +
            `índice=${this.indice.paraTexto()} ` +
            `valor=${this.valor.paraTexto()} ` +
            `/>`);
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.AtribuicaoPorIndice = AtribuicaoPorIndice;

},{}],23:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AtribuicaoPorIndicesMatriz = void 0;
class AtribuicaoPorIndicesMatriz {
    constructor(hashArquivo, linha, objeto, indicePrimario, indiceSecundario, valor) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.objeto = objeto;
        this.indicePrimario = indicePrimario;
        this.indiceSecundario = indiceSecundario;
        this.valor = valor;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoAtribuicaoPorIndicesMatriz(this);
    }
    paraTexto() {
        return (`<atribuição-por-índices-matriz objeto=${this.objeto.paraTexto()} ` +
            `índice-primário=${this.indicePrimario.paraTexto()} ` +
            `índice-secundário=${this.indiceSecundario.paraTexto()} ` +
            `valor=${this.valor.paraTexto()} ` +
            ` />`);
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.AtribuicaoPorIndicesMatriz = AtribuicaoPorIndicesMatriz;

},{}],24:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Atribuir = void 0;
const variavel_1 = require("./variavel");
/**
 * Construto de atribuição de um valor a um símbolo.
 */
class Atribuir {
    constructor(hashArquivo, alvo, valor, indice, simboloOperador) {
        this.linha = Number(alvo.linha);
        this.hashArquivo = hashArquivo;
        this.alvo = alvo;
        this.valor = valor;
        this.tipo = valor?.tipo || 'qualquer';
        if (indice !== undefined) {
            if (!Atribuir.alvoSuportaIndice(alvo)) {
                throw new Error('`indice` só pode ser informado quando o alvo for uma variável de vetor ou dicionário.');
            }
            this.indice = indice;
        }
        if (simboloOperador !== undefined) {
            this.simboloOperador = simboloOperador;
        }
    }
    /**
     * Se o alvo pode receber `indice`: uma variável de vetor, dicionário ou de tipo `qualquer`.
     * @param {ConstrutoInterface} alvo O alvo da atribuição.
     * @returns {boolean} Se o alvo suporta índice.
     */
    static alvoSuportaIndice(alvo) {
        if (!(alvo instanceof variavel_1.Variavel)) {
            return false;
        }
        const tipoAlvo = alvo.tipo;
        return (tipoAlvo === 'vetor' ||
            tipoAlvo === 'dicionário' ||
            tipoAlvo === 'qualquer' ||
            !!tipoAlvo?.endsWith('[]'));
    }
    aceitar(visitante) {
        return visitante.visitarExpressaoDeAtribuicao(this);
    }
    paraTexto() {
        let indiceResolvido = 'índice=(não definido)';
        if (this.indice) {
            indiceResolvido = `índice=${this.indice.paraTexto()}`;
        }
        return `<atribuir alvo=${this.alvo.paraTexto()} ${indiceResolvido} valor=${this.valor.paraTexto()} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Atribuir = Atribuir;

},{"./variavel":70}],25:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Binario = void 0;
const delegua_1 = __importDefault(require("../tipos-de-simbolos/delegua"));
/**
 * Binário é uma estrutura com um operador e dois operandos: esquerda e direita.
 * Implementa as seguintes operações para Delégua e todos os dialetos:
 *
 * - `+` (Adição);
 * - `-` (Subtração);
 * - `*` (Multiplicação);
 * - `/` (Divisão);
 * - `%` (Módulo);
 *
 * Algumas outras operações podem ser suportadas de dialeto para dialeto,
 * como por exemplo:
 *
 * - `+=` (Adição com Atribuição);
 * - `-=` (Subtração com Atribuição);
 * - `*=` (Multiplicação com Atribuição);
 * - `/=` (Divisão com Atribuição);
 * - `%=` (Módulo com Atribuição);
 * - `**` (Exponenciação);
 * - `::` (Concatenação);
 * - `\` (Divisão inteira).
 */
class Binario {
    constructor(hashArquivo, esquerda, operador, direita) {
        this.tipo = 'qualquer';
        this.linha = esquerda.linha;
        this.hashArquivo = hashArquivo;
        this.esquerda = esquerda;
        this.operador = operador;
        this.direita = direita;
        this.tipo = this.deduzirTipo();
    }
    /**
     * Dedução otimista de tipos para expressões binárias.
     * @returns O tipo deduzido.
     */
    deduzirTipo() {
        if ([
            delegua_1.default.MAIOR,
            delegua_1.default.MAIOR_IGUAL,
            delegua_1.default.MENOR,
            delegua_1.default.MENOR_IGUAL,
            delegua_1.default.IGUAL,
            delegua_1.default.IGUAL_IGUAL,
            delegua_1.default.DIFERENTE,
        ].includes(this.operador.tipo)) {
            return 'lógico';
        }
        if (['logico', 'lógico'].includes(this.esquerda.tipo) ||
            ['logico', 'lógico'].includes(this.direita.tipo)) {
            return 'lógico';
        }
        // Operações com caracteres resultam em texto, como `'a' + 'b'` (issue #1537).
        if (['texto', 'caractere'].includes(this.esquerda.tipo) ||
            ['texto', 'caractere'].includes(this.direita.tipo)) {
            return 'texto';
        }
        if (['numero', 'número'].includes(this.esquerda.tipo) ||
            ['numero', 'número'].includes(this.direita.tipo)) {
            return 'número';
        }
        if (this.esquerda.tipo === this.direita.tipo) {
            return this.esquerda.tipo;
        }
        return 'qualquer';
    }
    aceitar(visitante) {
        return visitante.visitarExpressaoBinaria(this);
    }
    paraTexto() {
        return (`<binário esquerda=${this.esquerda.paraTexto()} operador=${this.operador.lexema} ` +
            `direita=${this.direita.paraTexto()} ` +
            `tipo=${this.tipo} ` +
            `/>`);
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Binario = Binario;

},{"../tipos-de-simbolos/delegua":128}],26:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Bote = void 0;
class Bote {
    constructor(hashArquivo, linha, esquerda, direita) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.esquerda = esquerda;
        this.direita = direita;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoBote(this);
    }
    paraTexto() {
        return `<bote />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Bote = Bote;

},{}],27:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Chamada = void 0;
const geracao_identificadores_1 = require("../geracao-identificadores");
/**
 * Chamada de funções, métodos, etc.
 */
class Chamada {
    constructor(hashArquivo, entidadeChamada, argumentos) {
        this.id = (0, geracao_identificadores_1.uuidv4)();
        this.linha = entidadeChamada.linha;
        this.hashArquivo = hashArquivo;
        this.entidadeChamada = entidadeChamada;
        this.argumentos = argumentos;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoDeChamada(this);
    }
    paraTexto() {
        let argumentos = '';
        for (let indice = 0; indice < this.argumentos.length; indice++) {
            argumentos += this.argumentos[indice].paraTexto();
        }
        return `<chamada entidadeChamada=${this.entidadeChamada.paraTexto()} argumentos=[${argumentos}] />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Chamada = Chamada;

},{"../geracao-identificadores":78}],28:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComentarioComoConstruto = void 0;
/**
 * Diferentemente da declaração de comentário, este construto ocorre
 * dentro de expressões, como por exemplo, em especificação de elementos de um vetor.
 */
class ComentarioComoConstruto {
    constructor(simboloComentario) {
        this.linha = simboloComentario.linha;
        this.hashArquivo = simboloComentario.hashArquivo;
        this.conteudo = simboloComentario.lexema || simboloComentario.literal || '';
        this.multilinha = ['COMENTARIO_MULTILINHA', 'DOCUMENTARIO'].includes(simboloComentario.tipo);
    }
    aceitar(visitante) {
        return Promise.resolve(visitante.visitarExpressaoComentario(this));
    }
    paraTexto() {
        return `<comentário-como-construto conteúdo=${this.conteudo} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.ComentarioComoConstruto = ComentarioComoConstruto;

},{}],29:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComponenteLinguagem = void 0;
/**
 * Construto especial utilizado para especificar o tipo de
 * estruturas reservadas da linguagem.
 */
class ComponenteLinguagem {
    constructor(hashArquivo, simbolo) {
        this.hashArquivo = hashArquivo;
        this.linha = simbolo.linha;
        this.valor = simbolo.lexema;
    }
    aceitar(visitante) {
        throw new Error('Um componente de linguagem não tem método de visita.');
    }
    paraTexto() {
        return `<componente-linguagem valor=${this.valor} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.ComponenteLinguagem = ComponenteLinguagem;

},{}],30:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Constante = void 0;
/**
 * O construto de constante.
 */
class Constante {
    constructor(hashArquivo, simbolo) {
        this.linha = Number(simbolo.linha);
        this.hashArquivo = hashArquivo;
        this.simbolo = simbolo;
    }
    async aceitar(visitante) {
        return Promise.resolve(visitante.visitarExpressaoDeVariavel(this));
    }
    paraTexto() {
        return `<constante nome=${this.simbolo.lexema} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Constante = Constante;

},{}],31:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Decorador = void 0;
/**
 * Um decorador é um construto especial que, em código, existe antes de uma declaração, e
 * na avaliação sintática, é colocado juntamente com a próxima declaração.
 */
class Decorador {
    constructor(hashArquivo, linha, nome, atributos) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.nome = nome;
        this.atributos = atributos;
    }
    async aceitar(visitante) {
        return Promise.reject(new Error('Este método não deveria ser chamado.'));
    }
    paraTexto() {
        let atributos = '';
        for (const chave in this.atributos) {
            if (!Object.prototype.hasOwnProperty.call(this.atributos, chave)) {
                continue;
            }
            const valor = this.atributos[chave];
            const valorTexto = valor && typeof valor === 'object' && typeof valor.paraTexto === 'function'
                ? valor.paraTexto()
                : valor;
            atributos += `${chave}=${valorTexto} `;
        }
        if (atributos.length > 0) {
            return `<decorador nome=${this.nome} ${atributos.slice(0, -1)} />`;
        }
        return `<decorador nome=${this.nome} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Decorador = Decorador;

},{}],32:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DefinirValor = void 0;
class DefinirValor {
    constructor(hashArquivo, linha, objeto, nome, valor) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.objeto = objeto;
        this.nome = nome;
        this.valor = valor;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoDefinirValor(this);
    }
    paraTexto() {
        return `<definir-valor objeto=${this.objeto.paraTexto()} nome=${this.nome.lexema} valor=${this.valor} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.DefinirValor = DefinirValor;

},{}],33:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dicionario = void 0;
class Dicionario {
    constructor(hashArquivo, linha, chaves, valores, esSpread) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.chaves = chaves;
        this.valores = valores;
        this.tipo = 'dicionário';
        this.esSpread = esSpread || chaves.map(() => false);
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoDicionario(this);
    }
    paraTexto() {
        return `<dicionário chaves=${this.chaves} valores=${this.valores} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Dicionario = Dicionario;

},{}],34:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Elvis = void 0;
class Elvis {
    constructor(hashArquivo, esquerda, direita, tipo = 'qualquer') {
        this.linha = esquerda.linha;
        this.hashArquivo = hashArquivo;
        this.esquerda = esquerda;
        this.direita = direita;
        this.tipo = tipo;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoElvis(this);
    }
    paraTexto() {
        return (`<elvis esquerda=${this.esquerda.paraTexto()} ` +
            `direita=${this.direita.paraTexto()} ` +
            `/>`);
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Elvis = Elvis;

},{}],35:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnquantoComoConstruto = void 0;
class EnquantoComoConstruto {
    constructor(condicao, corpo) {
        this.hashArquivo = condicao.hashArquivo;
        this.linha = condicao.linha;
        this.condicao = condicao;
        this.corpo = corpo;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoEnquanto(this);
    }
    paraTexto() {
        return `<enquanto-como-construto />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.EnquantoComoConstruto = EnquantoComoConstruto;

},{}],36:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpressaoRegular = void 0;
class ExpressaoRegular {
    constructor(hashArquivo, simbolo, valor) {
        this.tipo = 'qualquer';
        this.linha = Number(simbolo.linha);
        this.hashArquivo = hashArquivo;
        this.valor = valor;
        this.simbolo = simbolo;
    }
    async aceitar(visitante) {
        return Promise.resolve(visitante.visitarExpressaoExpressaoRegular(this));
    }
    paraTexto() {
        return `<expressão-regular valor=${this.valor} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.ExpressaoRegular = ExpressaoRegular;

},{}],37:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FazerComoConstruto = void 0;
class FazerComoConstruto {
    constructor(hashArquivo, linha, caminhoFazer, condicaoEnquanto) {
        this.hashArquivo = hashArquivo;
        this.linha = linha;
        this.caminhoFazer = caminhoFazer;
        this.condicaoEnquanto = condicaoEnquanto;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoFazer(this);
    }
    paraTexto() {
        return `<fazer-como-construto />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.FazerComoConstruto = FazerComoConstruto;

},{}],38:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FimPara = void 0;
/**
 * Construto especial para algumas linguagens como VisuAlg, que combina a
 * avaliação da condição de continuação com o incremento.
 *
 * No caso específico do VisuAlg, ao final da última execução do bloco `para`,
 * o incremento não deve acontecer.
 *
 * Considerando como o depurador executa, o efeito visualnusando apenas as
 * declarações já existentes causava umansérie de comportamentos estranhos.
 */
class FimPara {
    constructor(hashArquivo, linha, condicaoPara, blocoIncremento) {
        this.hashArquivo = hashArquivo;
        this.linha = linha;
        this.condicaoPara = condicaoPara;
        this.incremento = blocoIncremento;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoFimPara(this);
    }
    paraTexto() {
        return `<fim-para condiçãoPara=${this.condicaoPara.paraTexto()} incremento=${this.incremento.paraTexto()} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.FimPara = FimPara;

},{}],39:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormatacaoEscrita = void 0;
/**
 * Um construto de formatação de escrita é utilizado por instruções `escreva`
 * e derivadas para adição de espaços e casas decimais, este último para quando
 * o conteúdo da escrita é um número.
 */
class FormatacaoEscrita {
    constructor(hashArquivo, linha, expressao, espacos, casasDecimais) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.expressao = expressao;
        this.espacos = espacos || -1;
        this.casasDecimais = casasDecimais || -1;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoFormatacaoEscrita(this);
    }
    paraTexto() {
        return `<formatação-escrita expressão=${this.expressao.paraTexto()} espaços=${this.espacos} casasDecimais=${this.casasDecimais} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.FormatacaoEscrita = FormatacaoEscrita;

},{}],40:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FuncaoConstruto = void 0;
class FuncaoConstruto {
    constructor(hashArquivo, linha, parametros, corpo, tipoRetorno, tipoExplicito, documentacao) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.parametros = parametros;
        this.corpo = corpo;
        this.tipo = tipoRetorno;
        this.tipoExplicito = tipoExplicito || false;
        this.documentacao = documentacao;
    }
    async aceitar(visitante) {
        return Promise.resolve(visitante.visitarExpressaoFuncaoConstruto(this));
    }
    paraTexto() {
        let parametros = '';
        for (let indice = 0; indice < this.parametros.length; indice++) {
            const parametro = this.parametros[indice];
            parametros += `${parametro.nome.lexema}:${parametro.tipoDado}`;
            if (indice < this.parametros.length - 1) {
                parametros += ',';
            }
        }
        let corpo = '';
        for (let indice = 0; indice < this.corpo.length; indice++) {
            corpo += this.corpo[indice].paraTexto();
        }
        return `<construto-função parâmetros=[${parametros}] corpo=[${corpo}] tipoRetorno=${this.tipo} tipoExplícito=${this.tipoExplicito ? 'Sim' : 'Não'} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.FuncaoConstruto = FuncaoConstruto;

},{}],41:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportarComoConstruto = void 0;
/**
 * Expressão usada para importação resolvida em tempo de execução.
 * Implementa a primeira forma de importação, também conhecida como importação dinâmica.
 */
class ImportarComoConstruto {
    constructor(caminho) {
        this.tipo = 'qualquer';
        this.hashArquivo = caminho.hashArquivo;
        this.linha = caminho.linha;
        this.caminho = caminho;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoImportar(this);
    }
    paraTexto() {
        return `<importar-como-construto caminho=${this.caminho.valor} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.ImportarComoConstruto = ImportarComoConstruto;

},{}],42:[function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
__exportStar(require("./acesso-elemento-matriz"), exports);
__exportStar(require("./acesso-indice-variavel"), exports);
__exportStar(require("./acesso-intervalo-variavel"), exports);
__exportStar(require("./acesso-metodo"), exports);
__exportStar(require("./acesso-metodo-ou-propriedade"), exports);
__exportStar(require("./acesso-propriedade"), exports);
__exportStar(require("./agrupamento"), exports);
__exportStar(require("./ajuda-como-construto"), exports);
__exportStar(require("./argumento-referencia-funcao"), exports);
__exportStar(require("./atribuicao-multipla"), exports);
__exportStar(require("./atribuicao-por-indice"), exports);
__exportStar(require("./atribuicao-por-indices-matriz"), exports);
__exportStar(require("./atribuir"), exports);
__exportStar(require("./binario"), exports);
__exportStar(require("./bote"), exports);
__exportStar(require("./chamada"), exports);
__exportStar(require("./comentario-como-construto"), exports);
__exportStar(require("./componente-linguagem"), exports);
__exportStar(require("./constante"), exports);
__exportStar(require("./decorador"), exports);
__exportStar(require("./definir-valor"), exports);
__exportStar(require("./dicionario"), exports);
__exportStar(require("./elvis"), exports);
__exportStar(require("./enquanto-como-construto"), exports);
__exportStar(require("./expressao-regular"), exports);
__exportStar(require("./fazer-como-construto"), exports);
__exportStar(require("./fim-para"), exports);
__exportStar(require("./formatacao-escrita"), exports);
__exportStar(require("./funcao"), exports);
__exportStar(require("./importar-como-construto"), exports);
__exportStar(require("./isto"), exports);
__exportStar(require("./leia"), exports);
__exportStar(require("./lista-compreensao"), exports);
__exportStar(require("./literal"), exports);
__exportStar(require("./logico"), exports);
__exportStar(require("./morsa"), exports);
__exportStar(require("./para-cada-como-construto"), exports);
__exportStar(require("./para-como-construto"), exports);
__exportStar(require("./referencia-biblioteca-global"), exports);
__exportStar(require("./referencia-funcao"), exports);
__exportStar(require("./se-ternario"), exports);
__exportStar(require("./separador"), exports);
__exportStar(require("./super"), exports);
__exportStar(require("./tipo-de"), exports);
__exportStar(require("./tupla"), exports);
__exportStar(require("./tuplas"), exports);
__exportStar(require("./tupla-n"), exports);
__exportStar(require("./unario"), exports);
__exportStar(require("./variavel"), exports);
__exportStar(require("./vetor"), exports);

},{"./acesso-elemento-matriz":12,"./acesso-indice-variavel":13,"./acesso-intervalo-variavel":14,"./acesso-metodo":16,"./acesso-metodo-ou-propriedade":15,"./acesso-propriedade":17,"./agrupamento":18,"./ajuda-como-construto":19,"./argumento-referencia-funcao":20,"./atribuicao-multipla":21,"./atribuicao-por-indice":22,"./atribuicao-por-indices-matriz":23,"./atribuir":24,"./binario":25,"./bote":26,"./chamada":27,"./comentario-como-construto":28,"./componente-linguagem":29,"./constante":30,"./decorador":31,"./definir-valor":32,"./dicionario":33,"./elvis":34,"./enquanto-como-construto":35,"./expressao-regular":36,"./fazer-como-construto":37,"./fim-para":38,"./formatacao-escrita":39,"./funcao":40,"./importar-como-construto":41,"./isto":43,"./leia":44,"./lista-compreensao":45,"./literal":46,"./logico":47,"./morsa":48,"./para-cada-como-construto":49,"./para-como-construto":50,"./referencia-biblioteca-global":51,"./referencia-funcao":52,"./se-ternario":53,"./separador":54,"./super":55,"./tipo-de":56,"./tupla":58,"./tupla-n":57,"./tuplas":61,"./unario":69,"./variavel":70,"./vetor":71}],43:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Isto = void 0;
class Isto {
    constructor(hashArquivo, linha, simboloChave) {
        this.tipo = 'qualquer';
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.simboloChave = simboloChave;
    }
    async aceitar(visitante) {
        return Promise.resolve(visitante.visitarExpressaoIsto(this));
    }
    paraTexto() {
        return `<isto />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Isto = Isto;

},{}],44:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Leia = void 0;
const geracao_identificadores_1 = require("../geracao-identificadores");
/**
 * Declaração que pede a leitura de uma informação pela entrada
 * configurada no início da aplicação (por exemplo, o console).
 */
class Leia {
    constructor(simbolo, argumentos) {
        this.tipo = 'texto';
        this.linha = simbolo.linha;
        this.hashArquivo = simbolo.hashArquivo;
        this.simbolo = simbolo;
        this.id = (0, geracao_identificadores_1.uuidv4)();
        this.argumentos = argumentos;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoLeia(this);
    }
    paraTexto() {
        return `<leia argumentos=[${this.argumentos.reduce((anterior, atual) => (anterior += atual.paraTexto()), '')}] />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Leia = Leia;

},{"../geracao-identificadores":78}],45:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListaCompreensao = void 0;
class ListaCompreensao {
    constructor(hashArquivo, linha, expressaoRetorno, referenciaVariavelIteracao, paraCada, tipo) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.expressaoRetorno = expressaoRetorno;
        this.referenciaVariavelIteracao = referenciaVariavelIteracao;
        this.paraCada = paraCada;
        this.tipo = tipo;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoListaCompreensao(this);
    }
    paraTexto() {
        return `<lista-compreensão />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.ListaCompreensao = ListaCompreensao;

},{}],46:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Literal = void 0;
class Literal {
    constructor(hashArquivo, linha, valor, tipo = 'qualquer', delimitadorTexto) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.valor = valor;
        this.tipo = tipo;
        this.delimitadorTexto = delimitadorTexto;
    }
    aceitar(visitante) {
        return visitante.visitarExpressaoLiteral(this);
    }
    paraTexto() {
        let valor = this.valor;
        if (this.valor.hasOwnProperty('paraTextoSaida')) {
            valor = this.valor.paraTextoSaida();
        }
        return `<literal valor=${this.valor} tipo=${this.tipo} />`;
    }
    paraTextoSaida() {
        if (this.tipo === 'texto') {
            return `"${this.valor}"`;
        }
        return `${this.valor}`;
    }
}
exports.Literal = Literal;

},{}],47:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Logico = void 0;
const delegua_1 = __importDefault(require("../tipos-de-simbolos/delegua"));
class Logico {
    constructor(hashArquivo, esquerda, operador, direita) {
        this.negado = false;
        this.tipo = 'qualquer';
        this.linha = esquerda.linha;
        this.hashArquivo = hashArquivo;
        this.esquerda = esquerda;
        this.operador = operador;
        this.direita = direita;
        this.tipo = this.deduzirTipo();
    }
    /**
     * Dedução de tipos para expressões lógicas.
     * - `em` e `contém` resultam em `lógico`.
     * - `e` e `ou` entre dois lógicos resultam em `lógico`. Entre dois números são operações
     *   bit a bit e resultam em número. Nos demais casos, o resultado é um dos operandos,
     *   então o tipo é `qualquer`.
     * @returns O tipo deduzido.
     */
    deduzirTipo() {
        if ([delegua_1.default.EM, delegua_1.default.CONTEM].includes(this.operador.tipo)) {
            return 'lógico';
        }
        const tipoEsquerda = this.esquerda?.tipo;
        const tipoDireita = this.direita?.tipo;
        const logicos = ['logico', 'lógico'];
        if (logicos.includes(tipoEsquerda) && logicos.includes(tipoDireita)) {
            return 'lógico';
        }
        const numericos = ['número', 'numero', 'inteiro', 'real', 'longo'];
        if (numericos.includes(tipoEsquerda) && numericos.includes(tipoDireita)) {
            return tipoEsquerda === tipoDireita ? tipoEsquerda : 'número';
        }
        return 'qualquer';
    }
    aceitar(visitante) {
        return visitante.visitarExpressaoLogica(this);
    }
    paraTexto() {
        return (`<lógico esquerda=${this.esquerda.paraTexto()} operador=${this.operador.lexema} ` +
            `direita=${this.direita.paraTexto()} ` +
            `/>`);
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Logico = Logico;

},{"../tipos-de-simbolos/delegua":128}],48:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Morsa = void 0;
class Morsa {
    constructor(hashArquivo, variavel, valor) {
        this.linha = Number(variavel.linha);
        this.hashArquivo = hashArquivo;
        this.variavel = variavel;
        this.valor = valor;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoMorsa(this);
    }
    paraTexto() {
        return `<morsa />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Morsa = Morsa;

},{}],49:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParaCadaComoConstruto = void 0;
class ParaCadaComoConstruto {
    constructor(hashArquivo, linha, variavelIteracao, vetorOuDicionario, corpo) {
        this.hashArquivo = hashArquivo;
        this.linha = linha;
        this.variavelIteracao = variavelIteracao;
        this.vetorOuDicionario = vetorOuDicionario;
        this.corpo = corpo;
        this.posicaoAtual = 0;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoParaCada(this);
    }
    paraTexto() {
        return `<para-cada-como-construto />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.ParaCadaComoConstruto = ParaCadaComoConstruto;

},{}],50:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParaComoConstruto = void 0;
class ParaComoConstruto {
    constructor(hashArquivo, linha, inicializador, condicao, incrementar, corpo, comParenteses = true) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.inicializador = inicializador;
        this.condicao = condicao;
        this.incrementar = incrementar;
        this.corpo = corpo;
        this.inicializada = false;
        this.blocoPosExecucao = undefined;
        this.resolverIncrementoEmExecucao = false;
        this.comParenteses = comParenteses;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoPara(this);
    }
    paraTexto() {
        return `<para-como-construto />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.ParaComoConstruto = ParaComoConstruto;

},{}],51:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReferenciaBibliotecaGlobal = void 0;
/**
 * Um decorador é um construto especial que, em código, existe antes de uma declaração, e
 * na avaliação sintática, é colocado juntamente com a próxima declaração.
 */
class ReferenciaBibliotecaGlobal {
    constructor(hashArquivo, linha, nome) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.nome = nome;
    }
    async aceitar(visitante) {
        return Promise.reject(new Error('Este método não deveria ser chamado.'));
    }
    paraTexto() {
        return `<referência-biblioteca-global nome=${this.nome} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.ReferenciaBibliotecaGlobal = ReferenciaBibliotecaGlobal;

},{}],52:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReferenciaFuncao = void 0;
class ReferenciaFuncao {
    constructor(hashArquivo, linha, simboloFuncao, tipo, idfuncao) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.simboloFuncao = simboloFuncao;
        this.tipo = tipo;
        this.idFuncao = idfuncao;
    }
    async aceitar(visitante) {
        return visitante.visitarExpressaoReferenciaFuncao(this);
    }
    paraTexto() {
        return `<referência-função nome=${this.simboloFuncao.lexema} tipo=${this.tipo} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.ReferenciaFuncao = ReferenciaFuncao;

},{}],53:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeTernario = void 0;
class SeTernario {
    constructor(hashArquivo, condicao, expressaoSe, operador, expressaoSenao) {
        this.tipo = 'qualquer';
        this.linha = condicao.linha;
        this.hashArquivo = hashArquivo;
        this.condicao = condicao;
        this.expressaoSe = expressaoSe;
        this.expressaoSenao = expressaoSenao;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoSeTernario(this);
    }
    paraTexto() {
        return `<se-ternário condicao=${this.condicao.paraTexto()} expressaoSe=${this.expressaoSe.paraTexto()} expressaoSenao=${this.expressaoSenao.paraTexto()} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.SeTernario = SeTernario;

},{}],54:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Separador = void 0;
class Separador {
    constructor(simboloSeparador) {
        this.linha = simboloSeparador.linha;
        this.hashArquivo = simboloSeparador.hashArquivo;
        this.conteudo = simboloSeparador.lexema || simboloSeparador.literal || '';
    }
    aceitar(visitante) {
        return Promise.resolve(visitante.visitarExpressaoSeparador(this));
    }
    paraTexto() {
        return `<separador símbolo=${this.conteudo} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Separador = Separador;

},{}],55:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Super = void 0;
class Super {
    constructor(hashArquivo, simboloChave, superclasse) {
        this.linha = Number(simboloChave.linha);
        this.hashArquivo = hashArquivo;
        this.simboloChave = simboloChave;
        this.superclasse = superclasse;
    }
    async aceitar(visitante) {
        return Promise.resolve(visitante.visitarExpressaoSuper(this));
    }
    paraTexto() {
        return `<super superClasse=${this.superclasse} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Super = Super;

},{}],56:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TipoDe = void 0;
/**
 * Construto que solicita o tipo do valor. Normalmente usado em operações de
 * reflexão e metaprogramação.
 */
class TipoDe {
    constructor(hashArquivo, simbolo, valor) {
        // `tipo de x` resulta no nome do tipo, um texto.
        this.tipo = 'texto';
        this.linha = Number(simbolo.linha);
        this.hashArquivo = hashArquivo;
        this.valor = valor;
        this.simbolo = simbolo;
    }
    async aceitar(visitante) {
        return Promise.resolve(visitante.visitarExpressaoTipoDe(this));
    }
    paraTexto() {
        return `<tipo-de valor=${this.valor.paraTexto()} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.TipoDe = TipoDe;

},{}],57:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TuplaN = void 0;
const tupla_1 = require("./tupla");
class TuplaN extends tupla_1.Tupla {
    constructor(hashArquivo, linha, elementos) {
        super();
        this.hashArquivo = hashArquivo;
        this.linha = linha;
        this.elementos = elementos;
        this.tipo = 'tupla';
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoTuplaN(this);
    }
    paraTexto() {
        const elementosTexto = this.elementos.map((elemento) => elemento.paraTexto()).join(', ');
        return `(${elementosTexto})`;
    }
    paraTextoSaida() {
        const elementosTexto = this.elementos
            .map((elemento) => elemento.paraTextoSaida())
            .join(', ');
        return `(${elementosTexto})`;
    }
}
exports.TuplaN = TuplaN;

},{"./tupla":58}],58:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tupla = void 0;
class Tupla {
    async aceitar(visitante) {
        return await visitante.visitarExpressaoTupla(this);
    }
}
exports.Tupla = Tupla;

},{}],59:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Deceto = void 0;
const tupla_1 = require("../tupla");
class Deceto extends tupla_1.Tupla {
    constructor(primeiro, segundo, terceiro, quarto, quinto, sexto, setimo, oitavo, nono, decimo) {
        super();
        this.primeiro = primeiro;
        this.segundo = segundo;
        this.terceiro = terceiro;
        this.quarto = quarto;
        this.quinto = quinto;
        this.sexto = sexto;
        this.setimo = setimo;
        this.oitavo = oitavo;
        this.nono = nono;
        this.decimo = decimo;
    }
    // Propriedades extras apenas de formas acentuadas.
    get sétimo() {
        return this.setimo;
    }
    set sétimo(valor) {
        this.setimo = valor;
    }
    get décimo() {
        return this.decimo;
    }
    set décimo(valor) {
        this.decimo = valor;
    }
    paraTexto() {
        return (`<deceto primeiro=${this.primeiro.paraTexto()} ` +
            `segundo=${this.segundo.paraTexto()} ` +
            `terceiro=${this.terceiro.paraTexto()} ` +
            `quarto=${this.quarto.paraTexto()} ` +
            `quinto=${this.quinto.paraTexto()} ` +
            `sexto=${this.sexto.paraTexto()} ` +
            `sétimo=${this.setimo.paraTexto()} ` +
            `oitavo=${this.oitavo.paraTexto()} ` +
            `nono=${this.nono.paraTexto()} ` +
            `décimo=${this.decimo.paraTexto()} ` +
            ` />`);
    }
    paraTextoSaida() {
        return `(${this.primeiro.paraTextoSaida()}, ${this.segundo.paraTextoSaida()}, ${this.terceiro.paraTextoSaida()}, ${this.quarto.paraTextoSaida()}, ${this.quinto.paraTextoSaida()}, ${this.sexto.paraTextoSaida()}, ${this.setimo.paraTextoSaida()}, ${this.oitavo.paraTextoSaida()}, ${this.nono.paraTextoSaida()}, ${this.decimo.paraTextoSaida()})`;
    }
}
exports.Deceto = Deceto;

},{"../tupla":58}],60:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dupla = void 0;
const tupla_1 = require("../tupla");
class Dupla extends tupla_1.Tupla {
    constructor(primeiro, segundo) {
        super();
        this.primeiro = primeiro;
        this.segundo = segundo;
    }
    paraTexto() {
        return (`<dupla primeiro=${this.primeiro.paraTexto()} ` +
            `segundo=${this.segundo.paraTexto()} ` +
            ` />`);
    }
    paraTextoSaida() {
        return `(${this.primeiro.paraTextoSaida()}, ${this.segundo.paraTextoSaida()})`;
    }
}
exports.Dupla = Dupla;

},{"../tupla":58}],61:[function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeletorTuplas = void 0;
const deceto_1 = require("./deceto");
const dupla_1 = require("./dupla");
const noneto_1 = require("./noneto");
const octeto_1 = require("./octeto");
const quarteto_1 = require("./quarteto");
const quinteto_1 = require("./quinteto");
const septeto_1 = require("./septeto");
const sexteto_1 = require("./sexteto");
const trio_1 = require("./trio");
__exportStar(require("./deceto"), exports);
__exportStar(require("./dupla"), exports);
__exportStar(require("./noneto"), exports);
__exportStar(require("./octeto"), exports);
__exportStar(require("./quarteto"), exports);
__exportStar(require("./quinteto"), exports);
__exportStar(require("./septeto"), exports);
__exportStar(require("./sexteto"), exports);
__exportStar(require("./trio"), exports);
class SeletorTuplas {
    constructor(...argumentos) {
        if (argumentos.length > 10) {
            throw new Error('Tuplas com mais de 10 elementos não são suportadas.');
        }
        if (argumentos.length < 2) {
            throw new Error('Tuplas devem ter no mínimo 2 elementos.');
        }
        switch (argumentos.length) {
            case 2:
                return new dupla_1.Dupla(argumentos[0], argumentos[1]);
            case 3:
                return new trio_1.Trio(argumentos[0], argumentos[1], argumentos[2]);
            case 4:
                return new quarteto_1.Quarteto(argumentos[0], argumentos[1], argumentos[2], argumentos[3]);
            case 5:
                return new quinteto_1.Quinteto(argumentos[0], argumentos[1], argumentos[2], argumentos[3], argumentos[4]);
            case 6:
                return new sexteto_1.Sexteto(argumentos[0], argumentos[1], argumentos[2], argumentos[3], argumentos[4], argumentos[5]);
            case 7:
                return new septeto_1.Septeto(argumentos[0], argumentos[1], argumentos[2], argumentos[3], argumentos[4], argumentos[5], argumentos[6]);
            case 8:
                return new octeto_1.Octeto(argumentos[0], argumentos[1], argumentos[2], argumentos[3], argumentos[4], argumentos[5], argumentos[6], argumentos[7]);
            case 9:
                return new noneto_1.Noneto(argumentos[0], argumentos[1], argumentos[2], argumentos[3], argumentos[4], argumentos[5], argumentos[6], argumentos[7], argumentos[8]);
            case 10:
                return new deceto_1.Deceto(argumentos[0], argumentos[1], argumentos[2], argumentos[3], argumentos[4], argumentos[5], argumentos[6], argumentos[7], argumentos[8], argumentos[9]);
        }
    }
}
exports.SeletorTuplas = SeletorTuplas;

},{"./deceto":59,"./dupla":60,"./noneto":62,"./octeto":63,"./quarteto":64,"./quinteto":65,"./septeto":66,"./sexteto":67,"./trio":68}],62:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Noneto = void 0;
const tupla_1 = require("../tupla");
class Noneto extends tupla_1.Tupla {
    constructor(primeiro, segundo, terceiro, quarto, quinto, sexto, setimo, oitavo, nono) {
        super();
        this.primeiro = primeiro;
        this.segundo = segundo;
        this.terceiro = terceiro;
        this.quarto = quarto;
        this.quinto = quinto;
        this.sexto = sexto;
        this.setimo = setimo;
        this.oitavo = oitavo;
        this.nono = nono;
    }
    get sétimo() {
        return this.setimo;
    }
    set sétimo(valor) {
        this.setimo = valor;
    }
    paraTexto() {
        return (`<noneto primeiro=${this.primeiro.paraTexto()} ` +
            `segundo=${this.segundo.paraTexto()} ` +
            `terceiro=${this.terceiro.paraTexto()} ` +
            `quarto=${this.quarto.paraTexto()} ` +
            `quinto=${this.quinto.paraTexto()} ` +
            `sexto=${this.sexto.paraTexto()} ` +
            `sétimo=${this.setimo.paraTexto()} ` +
            `oitavo=${this.oitavo.paraTexto()} ` +
            `nono=${this.nono.paraTexto()} ` +
            ` />`);
    }
    paraTextoSaida() {
        return `(${this.primeiro.paraTextoSaida()}, ${this.segundo.paraTextoSaida()}, ${this.terceiro.paraTextoSaida()}, ${this.quarto.paraTextoSaida()}, ${this.quinto.paraTextoSaida()}, ${this.sexto.paraTextoSaida()}, ${this.setimo.paraTextoSaida()}, ${this.oitavo.paraTextoSaida()}, ${this.nono.paraTextoSaida()})`;
    }
}
exports.Noneto = Noneto;

},{"../tupla":58}],63:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Octeto = void 0;
const tupla_1 = require("../tupla");
class Octeto extends tupla_1.Tupla {
    constructor(primeiro, segundo, terceiro, quarto, quinto, sexto, setimo, oitavo) {
        super();
        this.primeiro = primeiro;
        this.segundo = segundo;
        this.terceiro = terceiro;
        this.quarto = quarto;
        this.quinto = quinto;
        this.sexto = sexto;
        this.setimo = setimo;
        this.oitavo = oitavo;
    }
    get sétimo() {
        return this.setimo;
    }
    set sétimo(valor) {
        this.setimo = valor;
    }
    paraTexto() {
        return (`<octeto primeiro=${this.primeiro.paraTexto()} ` +
            `segundo=${this.segundo.paraTexto()} ` +
            `terceiro=${this.terceiro.paraTexto()} ` +
            `quarto=${this.quarto.paraTexto()} ` +
            `quinto=${this.quinto.paraTexto()} ` +
            `sexto=${this.sexto.paraTexto()} ` +
            `sétimo=${this.setimo.paraTexto()} ` +
            `oitavo=${this.oitavo.paraTexto()} ` +
            ` />`);
    }
    paraTextoSaida() {
        return `(${this.primeiro.paraTextoSaida()}, ${this.segundo.paraTextoSaida()}, ${this.terceiro.paraTextoSaida()}, ${this.quarto.paraTextoSaida()}, ${this.quinto.paraTextoSaida()}, ${this.sexto.paraTextoSaida()}, ${this.setimo.paraTextoSaida()}, ${this.oitavo.paraTextoSaida()})`;
    }
}
exports.Octeto = Octeto;

},{"../tupla":58}],64:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Quarteto = void 0;
const tupla_1 = require("../tupla");
class Quarteto extends tupla_1.Tupla {
    constructor(primeiro, segundo, terceiro, quarto) {
        super();
        this.primeiro = primeiro;
        this.segundo = segundo;
        this.terceiro = terceiro;
        this.quarto = quarto;
    }
    paraTexto() {
        return (`<quarteto primeiro=${this.primeiro.paraTexto()} ` +
            `segundo=${this.segundo.paraTexto()} ` +
            `terceiro=${this.terceiro.paraTexto()} ` +
            `quarto=${this.quarto.paraTexto()} ` +
            ` />`);
    }
    paraTextoSaida() {
        return `(${this.primeiro.paraTextoSaida()}, ${this.segundo.paraTextoSaida()}, ${this.terceiro.paraTextoSaida()}, ${this.quarto.paraTextoSaida()})`;
    }
}
exports.Quarteto = Quarteto;

},{"../tupla":58}],65:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Quinteto = void 0;
const tupla_1 = require("../tupla");
class Quinteto extends tupla_1.Tupla {
    constructor(primeiro, segundo, terceiro, quarto, quinto) {
        super();
        this.primeiro = primeiro;
        this.segundo = segundo;
        this.terceiro = terceiro;
        this.quarto = quarto;
        this.quinto = quinto;
    }
    paraTexto() {
        return (`<quinteto primeiro=${this.primeiro.paraTexto()} ` +
            `segundo=${this.segundo.paraTexto()} ` +
            `terceiro=${this.terceiro.paraTexto()} ` +
            `quarto=${this.quarto.paraTexto()} ` +
            `quinto=${this.quinto.paraTexto()} ` +
            ` />`);
    }
    paraTextoSaida() {
        return `(${this.primeiro.paraTextoSaida()}, ${this.segundo.paraTextoSaida()}, , ${this.terceiro.paraTextoSaida()}, ${this.quarto.paraTextoSaida()}, ${this.quinto.paraTextoSaida()})`;
    }
}
exports.Quinteto = Quinteto;

},{"../tupla":58}],66:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Septeto = void 0;
const tupla_1 = require("../tupla");
class Septeto extends tupla_1.Tupla {
    constructor(primeiro, segundo, terceiro, quarto, quinto, sexto, setimo) {
        super();
        this.primeiro = primeiro;
        this.segundo = segundo;
        this.terceiro = terceiro;
        this.quarto = quarto;
        this.quinto = quinto;
        this.sexto = sexto;
        this.setimo = setimo;
    }
    get sétimo() {
        return this.setimo;
    }
    set sétimo(valor) {
        this.setimo = valor;
    }
    paraTexto() {
        return (`<septeto primeiro=${this.primeiro.paraTexto()} ` +
            `segundo=${this.segundo.paraTexto()} ` +
            `terceiro=${this.terceiro.paraTexto()} ` +
            `quarto=${this.quarto.paraTexto()} ` +
            `quinto=${this.quinto.paraTexto()} ` +
            `sexto=${this.sexto.paraTexto()} ` +
            `sétimo=${this.setimo.paraTexto()} ` +
            ` />`);
    }
    paraTextoSaida() {
        return `(${this.primeiro.paraTextoSaida()}, ${this.segundo.paraTextoSaida()}, ${this.terceiro.paraTextoSaida()}, ${this.quarto.paraTextoSaida()}, ${this.quinto.paraTextoSaida()}, ${this.sexto.paraTextoSaida()}, ${this.setimo.paraTextoSaida()})`;
    }
}
exports.Septeto = Septeto;

},{"../tupla":58}],67:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sexteto = void 0;
const tupla_1 = require("../tupla");
class Sexteto extends tupla_1.Tupla {
    constructor(primeiro, segundo, terceiro, quarto, quinto, sexto) {
        super();
        this.primeiro = primeiro;
        this.segundo = segundo;
        this.terceiro = terceiro;
        this.quarto = quarto;
        this.quinto = quinto;
        this.sexto = sexto;
    }
    paraTexto() {
        return (`<sexteto primeiro=${this.primeiro.paraTexto()} ` +
            `segundo=${this.segundo.paraTexto()} ` +
            `terceiro=${this.terceiro.paraTexto()} ` +
            `quarto=${this.quarto.paraTexto()} ` +
            `quinto=${this.quinto.paraTexto()} ` +
            `sexto=${this.sexto.paraTexto()} ` +
            ` />`);
    }
    paraTextoSaida() {
        return `(${this.primeiro.paraTextoSaida()}, ${this.segundo.paraTextoSaida()}, ${this.terceiro.paraTextoSaida()}, ${this.quarto.paraTextoSaida()}, ${this.quinto.paraTextoSaida()}, ${this.sexto.paraTextoSaida()})`;
    }
}
exports.Sexteto = Sexteto;

},{"../tupla":58}],68:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Trio = void 0;
const tupla_1 = require("../tupla");
class Trio extends tupla_1.Tupla {
    constructor(primeiro, segundo, terceiro) {
        super();
        this.primeiro = primeiro;
        this.segundo = segundo;
        this.terceiro = terceiro;
    }
    paraTexto() {
        return (`<trio primeiro=${this.primeiro.paraTexto()} ` +
            `segundo=${this.segundo.paraTexto()} ` +
            `terceiro=${this.terceiro.paraTexto()} ` +
            ` />`);
    }
    paraTextoSaida() {
        return `(${this.primeiro.paraTextoSaida()}, ${this.segundo.paraTextoSaida()}, ${this.terceiro.paraTextoSaida()})`;
    }
}
exports.Trio = Trio;

},{"../tupla":58}],69:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Unario = void 0;
class Unario {
    constructor(hashArquivo, operador, operando, incidenciaOperador = 'ANTES') {
        this.tipo = 'qualquer';
        this.linha = operador.linha;
        this.hashArquivo = hashArquivo;
        this.operador = operador;
        this.operando = operando;
        this.incidenciaOperador = incidenciaOperador;
        this.tipo = operando.tipo;
    }
    aceitar(visitante) {
        return visitante.visitarExpressaoUnaria(this);
    }
    paraTexto() {
        return `<unário operando=${this.operando.paraTexto()} operador=${this.operador.lexema} incidênciaOperador=${this.incidenciaOperador} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Unario = Unario;

},{}],70:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Variavel = void 0;
class Variavel {
    constructor(hashArquivo, simbolo, tipo = 'qualquer') {
        this.linha = Number(simbolo.linha);
        this.hashArquivo = hashArquivo;
        this.simbolo = simbolo;
        this.tipo = tipo;
    }
    aceitar(visitante) {
        return visitante.visitarExpressaoDeVariavel(this);
    }
    paraTexto() {
        return `<variável nome=${this.simbolo.lexema} tipo=${this.tipo} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Variavel = Variavel;

},{}],71:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Vetor = void 0;
const comentario_como_construto_1 = require("./comentario-como-construto");
const separador_1 = require("./separador");
class Vetor {
    constructor(hashArquivo, linha, valores, tipo) {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.tipo = tipo;
        this.valores = valores;
    }
    /**
     * Retorna apenas os elementos de dados do vetor, excluindo nós sintáticos
     * (Separador, comentários) que podem aparecer entre os elementos.
     */
    get elementos() {
        return this.valores.filter((v) => v.constructor !== separador_1.Separador && v.constructor !== comentario_como_construto_1.ComentarioComoConstruto);
    }
    get tamanho() {
        return this.elementos.length;
    }
    async aceitar(visitante) {
        return await visitante.visitarExpressaoVetor(this);
    }
    paraTexto() {
        return `<vetor tipo=${this.tipo} valores=${this.valores.reduce((anterior, atual) => (anterior += atual.paraTexto()), '')} />`;
    }
    paraTextoSaida() {
        throw new Error('Método não implementado.');
    }
}
exports.Vetor = Vetor;

},{"./comentario-como-construto":28,"./separador":54}],72:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Classe = exports.MEMBROS_IMPLICITOS_CLASSE_ESTRANGEIRA = void 0;
exports.tipoMembroImplicito = tipoMembroImplicito;
const declaracao_1 = require("./declaracao");
/**
 * Membros que toda classe estrangeira (`classe estrangeira`) oferece sem
 * declaração, com o tipo de cada um. São definidos pela realização que
 * compila a classe (por exemplo, `Estrutura.tamanhoEmBytes()` em Delégua LLVM
 * devolve o `sizeof` da estrutura na plataforma alvo).
 */
exports.MEMBROS_IMPLICITOS_CLASSE_ESTRANGEIRA = {
    tamanhoEmBytes: 'inteiro',
};
/**
 * Tipo de um membro implícito de classe estrangeira, ou `undefined` se a
 * classe não é estrangeira ou o membro não é implícito.
 */
function tipoMembroImplicito(classe, nomeMembro) {
    if (!classe?.estrangeira || !Object.prototype.hasOwnProperty.call(exports.MEMBROS_IMPLICITOS_CLASSE_ESTRANGEIRA, nomeMembro)) {
        return undefined;
    }
    return exports.MEMBROS_IMPLICITOS_CLASSE_ESTRANGEIRA[nomeMembro];
}
class Classe extends declaracao_1.Declaracao {
    /** Compat com tradutores e analisador semântico que ainda usam .superClasse */
    get superClasse() {
        return this.superClasses[0] ?? null;
    }
    constructor(simbolo, superClasses = [], metodos, propriedades = [], decoradores = [], abstrata = false, estrangeira = false, classeEstatica = false, implementa = [], mesclas = []) {
        super(Number(simbolo.linha), simbolo.hashArquivo);
        this.simbolo = simbolo;
        this.superClasses = superClasses;
        this.mesclas = mesclas;
        this.metodos = metodos;
        this.propriedades = propriedades;
        this.decoradores = decoradores;
        this.abstrata = abstrata;
        this.estrangeira = estrangeira;
        this.classeEstatica = classeEstatica;
        this.implementa = implementa;
    }
    async aceitar(visitante) {
        return await visitante.visitarDeclaracaoClasse(this);
    }
    paraTexto() {
        let resultado = `<classe nome=${this.simbolo.lexema} `;
        if (this.superClasses.length > 0) {
            resultado += `herda=${this.superClasses.map((s) => s?.simbolo?.lexema ?? s).join(', ')} `;
        }
        if (this.mesclas.length > 0) {
            resultado += `mescla=${this.mesclas.map((m) => m?.simbolo?.lexema ?? m).join(', ')} `;
        }
        resultado += '>';
        for (const propriedade of this.propriedades) {
            resultado += `${propriedade.paraTexto()}`;
        }
        for (const metodo of this.metodos) {
            resultado += `${metodo.paraTexto()}`;
        }
        resultado += `</classe>`;
        return resultado;
    }
}
exports.Classe = Classe;

},{"./declaracao":73}],73:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Declaracao = void 0;
class Declaracao {
    constructor(linha, hashArquivo, decoradores = [], assinaturaMetodo = '<principal>') {
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.decoradores = decoradores;
        // TODO: Por ora, todos os testes são feitos num script só.
        // Quando iniciarem os testes em múltiplos arquivos e módulos,
        // pensar numa forma melhor de preencher isso.
        this.assinaturaMetodo = assinaturaMetodo;
    }
    async aceitar(visitante) {
        return Promise.reject(new Error('Este método não deveria ser chamado.'));
    }
    toString() {
        return this.paraTexto();
    }
}
exports.Declaracao = Declaracao;

},{}],74:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErroDeAssertiva = void 0;
const erro_em_tempo_de_execucao_1 = require("./erro-em-tempo-de-execucao");
class ErroDeAssertiva extends erro_em_tempo_de_execucao_1.ErroEmTempoDeExecucao {
    constructor(simbolo, mensagem, esperado, obtido) {
        super(simbolo, mensagem);
        this.esperado = esperado;
        this.obtido = obtido;
        Object.setPrototypeOf(this, ErroDeAssertiva.prototype);
    }
}
exports.ErroDeAssertiva = ErroDeAssertiva;

},{"./erro-em-tempo-de-execucao":75}],75:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErroEmTempoDeExecucao = void 0;
class ErroEmTempoDeExecucao extends Error {
    constructor(simbolo, mensagem, linha) {
        super(mensagem);
        this.simbolo = simbolo;
        this.mensagem = mensagem;
        this.linha = linha;
        Object.setPrototypeOf(this, ErroEmTempoDeExecucao.prototype);
    }
}
exports.ErroEmTempoDeExecucao = ErroEmTempoDeExecucao;

},{}],76:[function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
__exportStar(require("./erro-de-assertiva"), exports);
__exportStar(require("./erro-em-tempo-de-execucao"), exports);
__exportStar(require("./mensagem-erro"), exports);

},{"./erro-de-assertiva":74,"./erro-em-tempo-de-execucao":75,"./mensagem-erro":77}],77:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.obterMensagemErro = obterMensagemErro;
/**
 * Obtém a mensagem de erro de forma padronizada, independentemente do tipo de erro.
 *
 * Apenas erros do ecossistema Delégua (que possuem a propriedade `mensagem`)
 * têm sua mensagem extraída diretamente. Demais erros e valores são convertidos
 * para string via `String()`, que para erros nativos do JavaScript produz o
 * formato "NomeDoErro: mensagem" (ex: "Error: algo deu errado").
 *
 * O uso de `unknown` como tipo do parâmetro garante que a função seja segura
 * para qualquer valor que venha de `catch` blocks ou da propriedade `erroInterno`
 * (tipada como `any`), sem perder informações por type narrowing excessivo.
 *
 * @param erro O valor a ser convertido em mensagem (qualquer tipo)
 * @returns A mensagem de erro como string
 */
function obterMensagemErro(erro) {
    if (typeof erro === 'object'
        && erro !== null
        && 'mensagem' in erro) {
        const mensagem = erro.mensagem;
        if (typeof mensagem === 'string'
            && mensagem) {
            return mensagem;
        }
    }
    return String(erro);
}

},{}],78:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cyrb53 = cyrb53;
exports.uuidv4 = uuidv4;
/**
 * Função de geração de hashes copiada de https://stackoverflow.com/a/52171480/1314276.
 * A ideia é gerar _hashes_ únicos para nomes de arquivos importados e usar o _hash_ para os
 * pragmas de elementos catalogados pelo lexador e usados pelo interpretador.
 * @param {string} nomeArquivo Nome do arquivo
 * @param {number} semente Uma semente de dispersão, padrão: 0
 * @returns {number} Número inteiro com o hash correspondente ao nome do arquivo
 */
function cyrb53(nomeArquivo, semente = 0) {
    let h1 = 0xdeadbeef ^ semente, h2 = 0x41c6ce57 ^ semente;
    for (let i = 0, ch; i < nomeArquivo.length; i++) {
        ch = nomeArquivo.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}
function uuidv4() {
    // Public Domain/MIT
    let d = new Date().getTime(); // Timestamp
    let d2 = (typeof performance !== 'undefined' && performance.now && performance.now() * 1000) || 0; // Time in microseconds since page-load or 0 if unsupported
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        let r = Math.random() * 16; // random number between 0 and 16
        if (d > 0) {
            // Use timestamp until depleted
            r = ((d + r) % 16) | 0;
            d = Math.floor(d / 16);
        }
        else {
            // Use microseconds since page-load if supported
            r = ((d2 + r) % 16) | 0;
            d2 = Math.floor(d2 / 16);
        }
        return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });
}

},{}],79:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TipoNativoSimbolo = void 0;
exports.inferirTipoVariavel = inferirTipoVariavel;
const literal_1 = require("./construtos/literal");
const tupla_1 = require("./construtos/tupla");
const vetor_1 = require("./construtos/vetor");
const caractere_1 = require("./interpretador/estruturas/caractere");
const classe_1 = require("./declaracoes/classe");
const delegua_funcao_1 = require("./interpretador/estruturas/delegua-funcao");
const descritor_tipo_classe_1 = require("./interpretador/estruturas/descritor-tipo-classe");
const funcao_padrao_1 = require("./interpretador/estruturas/funcao-padrao");
const modulo_1 = require("./interpretador/estruturas/modulo");
const objeto_delegua_classe_1 = require("./interpretador/estruturas/objeto-delegua-classe");
const lexador_1 = require("./lexador");
const primitivos_1 = __importDefault(require("./tipos-de-dados/primitivos"));
const delegua_1 = __importDefault(require("./tipos-de-dados/delegua"));
const delegua_2 = __importDefault(require("./tipos-de-simbolos/delegua"));
var TipoNativoSimbolo;
(function (TipoNativoSimbolo) {
    TipoNativoSimbolo["ESCREVA"] = "<palavra reservada escreva ajuda=\"palavra reservada usada para apresentar informa\u00E7\u00F5es\">";
    TipoNativoSimbolo["LEIA"] = "<palavra reservada leia ajuda=\"palavra reservada usada para entrada de dados\">";
    TipoNativoSimbolo["FUNCAO"] = "<palavra reservada funcao ajuda=\"palavra reservada usada para criar fun\u00E7\u00F5es\">";
    TipoNativoSimbolo["SE"] = "<palavra reservada se ajuda=\"palavra reservada usada para estruturas condicionais\">";
    TipoNativoSimbolo["ENQUANTO"] = "<palavra reservada enquanto ajuda=\"palavra reservada usada para loops enquanto\">";
    TipoNativoSimbolo["PARA"] = "<palavra reservada para ajuda=\"palavra reservada usada para loops para\">";
    TipoNativoSimbolo["RETORNA"] = "<palavra reservada retornar ajuda=\"palavra reservada usada para retornar valores em fun\u00E7\u00F5es\">";
    TipoNativoSimbolo["INTEIRO"] = "<palavra reservada inteiro ajuda=\"palavra reservada usada para definir vari\u00E1veis do tipo inteiro\">";
    TipoNativoSimbolo["TEXTO"] = "<palavra reservada texto ajuda=\"palavra reservada usada para definir vari\u00E1veis do tipo texto\">";
    TipoNativoSimbolo["BOOLEANO"] = "<palavra reservada booleano ajuda=\"palavra reservada usada para definir vari\u00E1veis do tipo booleano\">";
    TipoNativoSimbolo["VAZIO"] = "<palavra reservada vazio ajuda=\"palavra reservada usada para definir fun\u00E7\u00F5es que n\u00E3o retornam valores\">";
})(TipoNativoSimbolo || (exports.TipoNativoSimbolo = TipoNativoSimbolo = {}));
function inferirVetor(vetor) {
    // Construtos são comparados pela classe, e não por `constructor.name`,
    // que muda quando o código passa por empacotadores.
    const tiposEmVetor = new Set(vetor.map((elemento) => {
        if (elemento === null || elemento === undefined)
            return 'nulo';
        return elemento.constructor;
    }));
    if (tiposEmVetor.size > 1) {
        return 'vetor';
    }
    const tipoVetor = tiposEmVetor.values().next().value;
    switch (tipoVetor) {
        case 'bigint':
            return 'longo[]';
        case 'boolean':
            return 'lógico[]';
        case 'number':
            return 'número[]';
        case 'string':
            return 'texto[]';
        case caractere_1.Caractere:
            return 'caractere[]';
        case 'object':
            const tiposObjetosEmVetor = new Set(vetor.map((elemento) => elemento.tipo));
            if (tiposObjetosEmVetor.size > 1) {
                return 'vetor';
            }
            return `${tiposObjetosEmVetor.values().next().value}[]`;
        case literal_1.Literal:
            const tiposLiterais = new Set(vetor.map((e) => e.tipo));
            if (tiposLiterais.size > 1)
                return 'vetor';
            return `${tiposLiterais.values().next().value}[]`;
        default:
            return 'vetor';
    }
}
function inferirTipoVariavel(variavel) {
    if (variavel === null) {
        return 'nulo';
    }
    // Qualquer tupla (`TuplaN`, `Dupla`, `Trio` etc.) tem tipo `tupla` (issue #1510).
    if (variavel instanceof tupla_1.Tupla) {
        return 'tupla';
    }
    // Com construtor, compara pela classe (nomes de classes não sobrevivem a
    // empacotadores); sem construtor, pelo `typeof`.
    const tipo = variavel && variavel.constructor ? variavel.constructor : typeof variavel;
    switch (tipo) {
        case String:
        case 'string':
            return 'texto';
        case caractere_1.Caractere:
            return 'caractere';
        case Number:
        case 'number':
            return 'número';
        case BigInt:
        case 'bigint':
            return 'longo';
        case Boolean:
        case 'boolean':
            return 'lógico';
        case 'undefined':
            return 'nulo';
        case Object:
        case 'object':
            if (variavel === null)
                return 'nulo';
            return 'dicionário';
        case Array:
        case vetor_1.Vetor:
            return inferirVetor(variavel);
        case delegua_funcao_1.DeleguaFuncao:
            return 'função';
        case modulo_1.DeleguaModulo:
            return 'módulo';
        case classe_1.Classe:
        case descritor_tipo_classe_1.DescritorTipoClasse:
        case objeto_delegua_classe_1.ObjetoDeleguaClasse:
            return 'objeto';
        case lexador_1.Simbolo:
            const simbolo = variavel;
            switch (simbolo.tipo) {
                case primitivos_1.default.BOOLEANO:
                    return TipoNativoSimbolo.BOOLEANO;
                case delegua_2.default.ENQUANTO:
                    return TipoNativoSimbolo.ENQUANTO;
                case delegua_2.default.ESCREVA:
                    return TipoNativoSimbolo.ESCREVA;
                case delegua_2.default.FUNCAO:
                case delegua_2.default.FUNÇÃO:
                    return TipoNativoSimbolo.FUNCAO;
                case delegua_2.default.LEIA:
                    return TipoNativoSimbolo.LEIA;
                case delegua_2.default.PARA:
                    return TipoNativoSimbolo.PARA;
                case delegua_2.default.RETORNA:
                    return TipoNativoSimbolo.RETORNA;
                case delegua_2.default.SE:
                    return TipoNativoSimbolo.SE;
                case primitivos_1.default.TEXTO:
                    return TipoNativoSimbolo.TEXTO;
                case delegua_1.default.VAZIO:
                    return TipoNativoSimbolo.VAZIO;
            }
        case 'function':
        case funcao_padrao_1.FuncaoPadrao:
            return 'função';
        case Symbol:
        case 'symbol':
            return 'símbolo';
    }
}

},{"./construtos/literal":46,"./construtos/tupla":58,"./construtos/vetor":71,"./declaracoes/classe":72,"./interpretador/estruturas/caractere":83,"./interpretador/estruturas/delegua-funcao":88,"./interpretador/estruturas/descritor-tipo-classe":89,"./interpretador/estruturas/funcao-padrao":91,"./interpretador/estruturas/modulo":95,"./interpretador/estruturas/objeto-delegua-classe":97,"./lexador":117,"./tipos-de-dados/delegua":125,"./tipos-de-dados/primitivos":126,"./tipos-de-simbolos/delegua":128}],80:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InformacaoElementoSintatico = void 0;
class InformacaoElementoSintatico {
    constructor(nome, tipo, obrigatorio = true, subElementos = [], documentacao = '') {
        this.subElementos = [];
        this.nome = nome;
        this.tipo = tipo;
        this.obrigatorio = obrigatorio;
        this.subElementos = subElementos;
        this.documentacao = documentacao;
    }
    toString() {
        return `<informação-elemento-sintático nome=${this.nome}, tipo=${this.tipo}, obrigatório=${this.obrigatorio ? 'verdadeiro' : 'falso'} sub-elementos=${this.subElementos.map((el) => el.toString()).join(', ')}>`;
    }
}
exports.InformacaoElementoSintatico = InformacaoElementoSintatico;

},{}],81:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tiposVerificaveisEmExecucao = exports.tiposEscalaresNaoAnulaveis = exports.tiposLogicos = exports.tiposNumericos = void 0;
exports.ehTipoAnulavel = ehTipoAnulavel;
exports.removerAnulabilidade = removerAnulabilidade;
exports.ehTipoEscalarNaoAnulavel = ehTipoEscalarNaoAnulavel;
exports.tiposCompativeis = tiposCompativeis;
exports.textoUnicoParaCaractere = textoUnicoParaCaractere;
exports.converterValorParaTipo = converterValorParaTipo;
exports.valorPadraoParaTipo = valorPadraoParaTipo;
exports.decomporTipoComposto = decomporTipoComposto;
exports.ehTipoComposto = ehTipoComposto;
exports.valorCompativelComTipo = valorCompativelComTipo;
exports.descreverTipoValor = descreverTipoValor;
exports.descreverIncompatibilidadeTipoComposto = descreverIncompatibilidadeTipoComposto;
exports.verificarElementoTipoComposto = verificarElementoTipoComposto;
const caractere_1 = require("./estruturas/caractere");
/**
 * Regras de compatibilidade e conversão de valores para tipos anotados,
 * compartilhadas entre variáveis com tipo explícito (`var x: inteiro`) e
 * parâmetros e retornos de funções com tipo anotado.
 */
exports.tiposNumericos = ['inteiro', 'número', 'numero', 'real', 'longo'];
exports.tiposLogicos = ['logico', 'lógico'];
/**
 * Tipos escalares que não admitem `nulo` sem anotação anulável (`?`) (issue #1554).
 */
exports.tiposEscalaresNaoAnulaveis = [...exports.tiposNumericos, ...exports.tiposLogicos, 'caractere'];
/**
 * Verifica se um tipo possui sufixo de nulabilidade (`?`), como `inteiro?` (issue #1554).
 * @param {string | undefined} tipo O tipo anotado.
 * @returns {boolean} Verdadeiro se o tipo é anulável.
 */
function ehTipoAnulavel(tipo) {
    return tipo !== undefined && tipo.endsWith('?');
}
/**
 * Remove o sufixo `?` de um tipo anulável (`inteiro?` -> `inteiro`).
 * @param {string} tipo O tipo anotado.
 * @returns {string} O tipo base sem `?`.
 */
function removerAnulabilidade(tipo) {
    if (!tipo) {
        return '';
    }
    return tipo.endsWith('?') ? tipo.slice(0, -1) : tipo;
}
/**
 * Verifica se um tipo é um escalar não anulável (sem `?`), que não aceita `nulo` (issue #1554).
 * @param {string | undefined} tipo O tipo anotado ou inferido.
 * @returns {boolean} Verdadeiro se o tipo é um escalar não anulável.
 */
function ehTipoEscalarNaoAnulavel(tipo) {
    return tipo !== undefined && exports.tiposEscalaresNaoAnulaveis.includes(tipo);
}
/**
 * Tipos cuja compatibilidade é verificada em tempo de execução para
 * parâmetros e retornos de funções.
 */
exports.tiposVerificaveisEmExecucao = [...exports.tiposNumericos, ...exports.tiposLogicos, 'texto', 'caractere'];
/**
 * Verifica se um valor de um tipo pode ser atribuído a um destino de outro tipo.
 * Tipos numéricos são compatíveis entre si, assim como as grafias de lógico.
 * @param {string} tipoDestino O tipo anotado do destino.
 * @param {string} tipoValor O tipo do valor.
 * @returns {boolean} Verdadeiro se os tipos são compatíveis.
 */
function tiposCompativeis(tipoDestino, tipoValor) {
    const destinoBase = removerAnulabilidade(tipoDestino);
    if (destinoBase === tipoValor)
        return true;
    if (exports.tiposNumericos.includes(destinoBase) && exports.tiposNumericos.includes(tipoValor))
        return true;
    if (exports.tiposLogicos.includes(destinoBase) && exports.tiposLogicos.includes(tipoValor))
        return true;
    // Um caractere pode ser usado onde se espera um texto (issue #1537).
    if (destinoBase === 'texto' && tipoValor === 'caractere')
        return true;
    return false;
}
/**
 * Um texto de exatamente um caractere atribuído a um destino do tipo `caractere`
 * é convertido para `Caractere` (issue #1537). Outros valores não são alterados.
 * @param {string | undefined} tipoDestino O tipo anotado do destino.
 * @param {T} valor O valor.
 * @returns {T | Caractere} O valor, convertido se for o caso.
 */
function textoUnicoParaCaractere(tipoDestino, valor) {
    if (tipoDestino !== undefined &&
        removerAnulabilidade(tipoDestino) === 'caractere' &&
        typeof valor === 'string' &&
        (0, caractere_1.ehUmCaractere)(valor)) {
        return new caractere_1.Caractere(valor);
    }
    return valor;
}
/**
 * Converte um valor para o tipo anotado (por exemplo, `1.5` para `inteiro` resulta em `1`).
 * @param {string} tipo O tipo anotado.
 * @param {any} valor O valor a ser convertido.
 * @returns {any} O valor convertido.
 */
function converterValorParaTipo(tipo, valor) {
    // `nulo` não deve virar o texto "null", o número 0 ou o lógico falso.
    if (valor === null || valor === undefined) {
        return valor;
    }
    const tipoBase = removerAnulabilidade(tipo);
    switch (tipoBase) {
        case 'inteiro':
            return parseInt(valor);
        case 'longo':
            if (typeof valor === 'bigint')
                return valor;
            if (typeof valor === 'number')
                return BigInt(Math.floor(valor));
            // Para textos, remove a parte decimal antes de converter.
            const textoLongo = String(valor).split('.')[0].trim();
            return BigInt(textoLongo || '0');
        case 'logico':
        case 'lógico':
            return Boolean(valor);
        case 'numero':
        case 'número':
            // Não converter objetos (ex: instâncias de classe de sobrecarga de operador)
            // para número, pois resultaria em NaN.
            if (typeof valor === 'object') {
                return valor;
            }
            return Number(valor);
        case 'texto':
            return String(valor);
        case 'caractere':
            return textoUnicoParaCaractere(tipoBase, valor);
        default:
            return valor;
    }
}
/**
 * Valor inicial de uma propriedade de classe ou variável escalar declarada sem
 * valor, de acordo com seu tipo. Aceita as grafias com e sem acento (`número`/`numero`,
 * `lógico`/`logico`). Tipos anuláveis (`inteiro?`, `lógico?` etc.) e tipos sem
 * valor inicial natural (vetores, dicionários, objetos, `qualquer`) começam como nulo.
 * @param {string} tipo O tipo anotado.
 * @returns {any} O valor inicial.
 */
function valorPadraoParaTipo(tipo) {
    switch (tipo) {
        case 'inteiro':
        case 'número':
        case 'numero':
        case 'real':
            return 0;
        case 'longo':
            return BigInt(0);
        case 'texto':
            return '';
        case 'lógico':
        case 'logico':
            return false;
        case 'caractere':
            return new caractere_1.Caractere('\0');
        default:
            return null;
    }
}
/**
 * Decompõe um tipo anotado composto (issue #1507).
 * @param {string} tipo O tipo anotado.
 * @returns {DescricaoTipoComposto | undefined} A descrição, ou `undefined` se o tipo não é composto.
 */
function decomporTipoComposto(tipo) {
    const tipoSemAnulavel = removerAnulabilidade(tipo);
    if (tipoSemAnulavel.endsWith('[]')) {
        return { categoria: 'vetor', elemento: tipoSemAnulavel.slice(0, -2) };
    }
    if (tipoSemAnulavel === 'vetor') {
        return { categoria: 'vetor', elemento: 'qualquer' };
    }
    if (tipoSemAnulavel === 'dicionario' || tipoSemAnulavel === 'dicionário') {
        return { categoria: 'dicionário', chave: 'qualquer', valor: 'qualquer' };
    }
    const generico = /^dicion[aá]rio<(.*)>$/.exec(tipoSemAnulavel);
    if (generico) {
        // Separa chave e valor pela vírgula de primeiro nível, pois o tipo do
        // valor pode ser outro dicionário: `dicionario<texto, dicionario<texto, inteiro>>`.
        let profundidade = 0;
        for (let i = 0; i < generico[1].length; i++) {
            const caractere = generico[1][i];
            if (caractere === '<')
                profundidade++;
            else if (caractere === '>')
                profundidade--;
            else if (caractere === ',' && profundidade === 0) {
                return {
                    categoria: 'dicionário',
                    chave: generico[1].slice(0, i).trim(),
                    valor: generico[1].slice(i + 1).trim(),
                };
            }
        }
    }
    return undefined;
}
/**
 * Verifica se um tipo anotado é composto (vetor ou dicionário).
 * @param {string | undefined} tipo O tipo anotado.
 * @returns {boolean} Verdadeiro se o tipo é composto.
 */
function ehTipoComposto(tipo) {
    return tipo !== undefined && decomporTipoComposto(tipo) !== undefined;
}
function ehDicionarioEmExecucao(valor) {
    return (valor !== null &&
        typeof valor === 'object' &&
        !Array.isArray(valor) &&
        valor.constructor === Object);
}
/**
 * Verifica um valor elementar (número, texto, lógico) contra um tipo elementar.
 * Tipos não elementares (classes, interfaces, funções etc.) não são verificados.
 */
function valorElementarCompativel(tipo, valor) {
    const tipoBase = removerAnulabilidade(tipo);
    if (exports.tiposNumericos.includes(tipoBase)) {
        return typeof valor === 'number' || typeof valor === 'bigint';
    }
    if (exports.tiposLogicos.includes(tipoBase)) {
        return typeof valor === 'boolean';
    }
    if (tipoBase === 'texto') {
        return typeof valor === 'string' || valor instanceof caractere_1.Caractere;
    }
    if (tipoBase === 'caractere') {
        return valor instanceof caractere_1.Caractere || (typeof valor === 'string' && (0, caractere_1.ehUmCaractere)(valor));
    }
    return true;
}
/**
 * Chaves de dicionários são guardadas como texto: `{1: "a"}` guarda a chave "1".
 * Por isso, a chave é compatível com um tipo numérico se for um número escrito
 * como texto, e com lógico se for `verdadeiro` ou `falso`.
 */
function chaveCompativel(tipo, chave) {
    if (exports.tiposNumericos.includes(tipo)) {
        const numero = Number(chave);
        if (chave.trim() === '' || Number.isNaN(numero))
            return false;
        return tipo === 'inteiro' || tipo === 'longo' ? Number.isInteger(numero) : true;
    }
    if (exports.tiposLogicos.includes(tipo)) {
        return chave === 'verdadeiro' || chave === 'falso';
    }
    return true;
}
/**
 * Verifica se um valor é compatível com um tipo anotado, inclusive os elementos
 * de vetores e as chaves e valores de dicionários, em qualquer profundidade
 * (`inteiro[][]`, `dicionario<texto, inteiro[]>`) (issue #1507). `nulo` é aceito
 * em qualquer posição.
 * @param {string} tipo O tipo anotado.
 * @param {unknown} valor O valor.
 * @param {(valor: unknown) => unknown} resolver Resolve referências (ex.: ao montão) antes da verificação.
 * @returns {boolean} Verdadeiro se o valor é compatível.
 */
function valorCompativelComTipo(tipo, valor, resolver = (valorOriginal) => valorOriginal) {
    const valorResolvido = resolver(valor);
    if (tipo === 'qualquer') {
        return true;
    }
    if (valorResolvido === null || valorResolvido === undefined) {
        return !ehTipoEscalarNaoAnulavel(tipo);
    }
    const composto = decomporTipoComposto(tipo);
    if (composto === undefined) {
        return valorElementarCompativel(tipo, valorResolvido);
    }
    if (composto.categoria === 'vetor') {
        return (Array.isArray(valorResolvido) &&
            valorResolvido.every((elemento) => valorCompativelComTipo(composto.elemento, elemento, resolver)));
    }
    return (ehDicionarioEmExecucao(valorResolvido) &&
        Object.entries(valorResolvido).every(([chave, valorDicionario]) => chaveCompativel(composto.chave, chave) &&
            valorCompativelComTipo(composto.valor, valorDicionario, resolver)));
}
/**
 * Descreve o tipo de um valor para mensagens de erro de tipos compostos, como
 * `texto[]`, `vetor` (elementos de tipos diferentes) ou `dicionário`.
 * @param {unknown} valor O valor.
 * @param {(valor: unknown) => unknown} resolver Resolve referências antes da descrição.
 * @returns {string} A descrição do tipo.
 */
function descreverTipoValor(valor, resolver = (valorOriginal) => valorOriginal) {
    const valorResolvido = resolver(valor);
    if (valorResolvido === null || valorResolvido === undefined)
        return 'nulo';
    if (Array.isArray(valorResolvido)) {
        const tiposElementos = new Set(valorResolvido.map((elemento) => descreverTipoValor(elemento, resolver)));
        return tiposElementos.size === 1 ? `${tiposElementos.values().next().value}[]` : 'vetor';
    }
    if (ehDicionarioEmExecucao(valorResolvido))
        return 'dicionário';
    if (valorResolvido instanceof caractere_1.Caractere)
        return 'caractere';
    switch (typeof valorResolvido) {
        case 'number':
            return 'número';
        case 'bigint':
            return 'longo';
        case 'string':
            return 'texto';
        case 'boolean':
            return 'lógico';
        default:
            return 'objeto';
    }
}
/**
 * Procura, num vetor ou dicionário atribuído por inteiro a uma variável de tipo
 * composto, o primeiro elemento, chave ou valor incompatível, e descreve o problema
 * com as mesmas mensagens da atribuição por índice, mais a posição ou a chave
 * (issue #1532). Estruturas aninhadas são percorridas: o nome passa a ser, por
 * exemplo, `m[1]` ou `d["a"]`.
 * @param {string} nome O nome da variável, para a mensagem de erro.
 * @param {string} tipo O tipo composto declarado.
 * @param {unknown} valor O valor atribuído.
 * @param {(valor: unknown) => unknown} resolver Resolve referências antes da verificação.
 * @returns {string | undefined} A mensagem de erro, ou `undefined` se o valor não é
 * um vetor ou dicionário da categoria do tipo (nesse caso, vale a mensagem geral)
 * ou se nenhum elemento incompatível foi encontrado.
 */
function descreverIncompatibilidadeTipoComposto(nome, tipo, valor, resolver = (valorOriginal) => valorOriginal) {
    const composto = decomporTipoComposto(tipo);
    const valorResolvido = resolver(valor);
    if (composto === undefined) {
        return undefined;
    }
    const descreverElemento = (nomeElemento, tipoElemento, elemento, localizacao) => {
        if (valorCompativelComTipo(tipoElemento, elemento, resolver)) {
            return undefined;
        }
        // Um vetor ou dicionário aninhado do tipo esperado é percorrido, para
        // apontar o elemento incompatível lá dentro.
        const aninhado = descreverIncompatibilidadeTipoComposto(nomeElemento, tipoElemento, elemento, resolver);
        if (aninhado !== undefined) {
            return aninhado;
        }
        return (`Elementos de '${nome}' devem ser do tipo '${tipoElemento}', ` +
            `e não '${descreverTipoValor(elemento, resolver)}' (${localizacao}).`);
    };
    if (composto.categoria === 'vetor') {
        if (!Array.isArray(valorResolvido)) {
            return undefined;
        }
        for (let posicao = 0; posicao < valorResolvido.length; posicao++) {
            const mensagem = descreverElemento(`${nome}[${posicao}]`, composto.elemento, valorResolvido[posicao], `posição ${posicao}`);
            if (mensagem !== undefined) {
                return mensagem;
            }
        }
        return undefined;
    }
    if (!ehDicionarioEmExecucao(valorResolvido)) {
        return undefined;
    }
    for (const [chave, valorDicionario] of Object.entries(valorResolvido)) {
        if (!chaveCompativel(composto.chave, chave)) {
            return (`Chaves de '${nome}' devem ser do tipo '${composto.chave}', ` +
                `e não '${descreverTipoValor(chave)}' (chave "${chave}").`);
        }
        const mensagem = descreverElemento(`${nome}["${chave}"]`, composto.valor, valorDicionario, `chave "${chave}"`);
        if (mensagem !== undefined) {
            return mensagem;
        }
    }
    return undefined;
}
/**
 * Verifica a atribuição de um elemento (`v[0] = x`) ou do valor de uma chave
 * (`d["a"] = x`) em uma variável de tipo composto (issue #1507).
 * @param {string} nome O nome da variável, para a mensagem de erro.
 * @param {string} tipo O tipo composto declarado da variável.
 * @param {unknown} indice O índice ou a chave.
 * @param {unknown} valor O valor atribuído.
 * @param {(valor: unknown) => unknown} resolver Resolve referências antes da verificação.
 * @returns {string | undefined} A mensagem de erro, ou `undefined` se a atribuição é válida.
 */
function verificarElementoTipoComposto(nome, tipo, indice, valor, resolver = (valorOriginal) => valorOriginal) {
    const composto = decomporTipoComposto(tipo);
    if (composto === undefined) {
        return undefined;
    }
    if (composto.categoria === 'dicionário' && !chaveCompativel(composto.chave, String(indice))) {
        return `Chaves de '${nome}' devem ser do tipo '${composto.chave}', e não '${descreverTipoValor(indice)}'.`;
    }
    const tipoElemento = composto.categoria === 'vetor' ? composto.elemento : composto.valor;
    if (!valorCompativelComTipo(tipoElemento, valor, resolver)) {
        return `Elementos de '${nome}' devem ser do tipo '${tipoElemento}', e não '${descreverTipoValor(valor, resolver)}'.`;
    }
    return undefined;
}

},{"./estruturas/caractere":83}],82:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EspacoMemoria = void 0;
/**
 * Um espaço de memória é ligado a um `EscopoExecucao`.
 * Contém valores de variáveis, endereços utilizados no montão,
 * referências a funções (Delégua e Pituguês) e resoluções de chamadas.
 *
 * As resoluções de chamadas são utilizadas pelo depurador quando
 * uma certa linha precisa "executar duas vezes". Isso acontece quando
 * um ponto de parada é ativado dentro de um escopo relacionado com
 * a chamada. É apenas usado pelo Interpretador com Depuração.
 * @see EscopoExecucao
 */
class EspacoMemoria {
    constructor() {
        this.valores = {};
        this.enderecosMontao = new Set();
        this.resolucoesChamadas = {};
        this.referenciasFuncoes = {};
    }
}
exports.EspacoMemoria = EspacoMemoria;

},{}],83:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Caractere = void 0;
exports.caractereParaTexto = caractereParaTexto;
exports.ehUmCaractere = ehUmCaractere;
/**
 * Valor do tipo `caractere` em tempo de execução: um único caractere, escrito
 * entre aspas simples (`'a'`) (issue #1537).
 *
 * Em operações, um caractere se comporta como um texto de uma letra:
 * `valueOf()` e `toString()` devolvem o caractere como texto, de modo que
 * concatenações e comparações do JavaScript funcionam sem conversão explícita.
 * Quem precisa do texto deve usar `caractereParaTexto()`.
 */
class Caractere {
    constructor(valor) {
        this.conteudo = valor;
    }
    valueOf() {
        return this.conteudo;
    }
    toString() {
        return this.conteudo;
    }
    toJSON() {
        return this.conteudo;
    }
}
exports.Caractere = Caractere;
/**
 * Converte um `Caractere` para texto. Outros valores são devolvidos sem alteração.
 * @param {T} valor O valor.
 * @returns {T | string} O texto do caractere, ou o próprio valor.
 */
function caractereParaTexto(valor) {
    return valor instanceof Caractere ? valor.conteudo : valor;
}
/**
 * Verifica se um texto tem exatamente um caractere. Pares substitutos
 * (como emojis) contam como um único caractere.
 * @param {string} texto O texto.
 * @returns {boolean} Se o texto tem exatamente um caractere.
 */
function ehUmCaractere(texto) {
    return Array.from(texto).length === 1;
}

},{}],84:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Chamavel = void 0;
class Chamavel {
    constructor() {
        this.valorAridade = 0;
    }
    aridade() {
        return this.valorAridade;
    }
    async chamar(visitante, argumentos, simbolo) {
        return Promise.reject(new Error('Este método não deveria ser chamado.'));
    }
}
exports.Chamavel = Chamavel;

},{}],85:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClasseDeModulo = void 0;
const chamavel_1 = require("./chamavel");
/**
 * Uma classe de módulo não é muito diferente de uma `ClassePadrao`, com o adicional
 * de ter documentações extras para métodos e propriedades.
 */
class ClasseDeModulo extends chamavel_1.Chamavel {
    constructor(nome, modulo, implementacao, metodos, propriedades) {
        super();
        this.nome = nome;
        this.modulo = modulo;
        this.implementacao = implementacao;
        this.metodos = metodos;
        this.propriedades = propriedades;
    }
}
exports.ClasseDeModulo = ClasseDeModulo;

},{"./chamavel":84}],86:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClassePadrao = void 0;
const chamavel_1 = require("./chamavel");
/**
 * Classe de importação de classes de bibliotecas do JavaScript.
 */
class ClassePadrao extends chamavel_1.Chamavel {
    constructor(nome, funcaoDeClasse) {
        super();
        this.nome = nome;
        this.funcaoDeClasse = funcaoDeClasse;
    }
    /**
     * Método utilizado pelo VSCode para inspecionar esta classe em depuração.
     * @returns {string} A representação da classe como texto.
     */
    toString() {
        return `<classe-padrão nome=${this.nome} />`;
    }
    /**
     * Método utilizado por Delégua para representar esta classe quando impressa.
     * @returns {string} A representação da classe como texto.
     */
    paraTexto() {
        return `<classe-padrão nome=${this.nome} />`;
    }
    /**
     * Para o caso de uma classe padrão, instanciá-la é chamá-la
     * como função tendo a palavra 'new' na frente.
     * @param argumentos
     * @param simbolo
     */
    chamar(visitante, argumentos, simbolo) {
        const novoObjeto = new this.funcaoDeClasse(argumentos);
        return novoObjeto;
    }
}
exports.ClassePadrao = ClassePadrao;

},{"./chamavel":84}],87:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleguaFuncaoNativa = void 0;
const delegua_funcao_1 = require("./delegua-funcao");
/**
 * Uma função nativa que implementa lógica em TypeScript em vez de código Delégua.
 * Usada internamente para métodos embutidos como os da classe base `Objeto`.
 */
class DeleguaFuncaoNativa extends delegua_funcao_1.DeleguaFuncao {
    constructor(nome, aridade, funcaoASerChamada) {
        super(nome, null, undefined, false);
        this._aridade = aridade;
        this.funcaoASerChamada = funcaoASerChamada;
    }
    aridade() {
        return this._aridade;
    }
    async chamar(visitante, argumentos) {
        // Argumentos chegam como ArgumentoInterface = { nome, valor: VariavelInterface }.
        // VariavelInterface tem a forma { tipo, valor: valorReal, imutavel }.
        // Usamos o método resolverValor() do interpretador para remover ambas as camadas de encapsulamento.
        const resolver = visitante.resolverValor?.bind(visitante) ?? ((v) => v);
        const args = argumentos.map((a) => {
            const nivel1 = a && Object.prototype.hasOwnProperty.call(a, 'valor') ? a.valor : a;
            return resolver(nivel1);
        });
        return await this.funcaoASerChamada(this.instancia, args);
    }
    funcaoPorMetodoDeClasse(instancia) {
        const nativa = new DeleguaFuncaoNativa(this.nome, this._aridade, this.funcaoASerChamada);
        nativa.instancia = instancia;
        return nativa;
    }
    paraTexto() {
        return `<função-nativa nome=${this.nome} />`;
    }
    toString() {
        return this.paraTexto();
    }
}
exports.DeleguaFuncaoNativa = DeleguaFuncaoNativa;

},{"./delegua-funcao":88}],88:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleguaFuncao = void 0;
const chamavel_1 = require("./chamavel");
const espaco_memoria_1 = require("../espaco-memoria");
const quebras_1 = require("../../quebras");
const objeto_delegua_classe_1 = require("./objeto-delegua-classe");
const inferenciador_1 = require("../../inferenciador");
const referencia_montao_1 = require("./referencia-montao");
const excecoes_1 = require("../../excecoes");
const conversao_tipos_1 = require("../conversao-tipos");
/**
 * Qualquer função declarada em código é uma DeleguaFuncao.
 */
class DeleguaFuncao extends chamavel_1.Chamavel {
    constructor(nome, declaracao, instancia = undefined, eInicializador = false) {
        super();
        /** Classe que declarou este método; usado para calcular a posição no OReM em chamadas a `super()`. */
        this.classeDefinidora = null;
        this.nome = nome;
        this.declaracao = declaracao;
        this.instancia = instancia;
        this.eInicializador = eInicializador;
    }
    /**
     * Fotografa a pilha de escopos de execução corrente como o ambiente léxico desta função.
     * Deve ser chamado uma única vez, no ponto em que a função é definida (expressão de função
     * avaliada, declaração de função ou método processada) — nunca em `funcaoPorMetodoDeClasse`
     * ou `funcaoPorExtensao`, que apenas revinculam `isto` e devem preservar o ambiente original.
     * @param pilhaEscoposExecucao A pilha de escopos no momento da definição.
     * @returns A própria instância, para uso encadeado: `new DeleguaFuncao(...).capturarEscopo(...)`.
     */
    capturarEscopo(pilhaEscoposExecucao) {
        this.escoposCapturados = [...pilhaEscoposExecucao.pilha];
        return this;
    }
    aridade() {
        return this.declaracao?.parametros?.filter((p) => p.abrangencia !== 'multiplo').length || 0;
    }
    /**
     * Método utilizado por Delégua para representar esta função quando impressa.
     * @returns {string} A representação da função como texto.
     */
    paraTexto() {
        if (!this.nome)
            return '<função />';
        let resultado = `<função nome=${this.nome}`;
        let parametros = '';
        let retorno = '';
        for (let parametro of this.declaracao.parametros) {
            parametros += `${parametro.nome.lexema}: ${parametro.tipoDado || 'qualquer'}, `;
        }
        if (this.declaracao.parametros.length > 0) {
            parametros = `argumentos=<${parametros.slice(0, -2)}>`;
        }
        // Como nos argumentos, o retorno é descrito pelo seu tipo anotado (issue #1513).
        if (this.declaracao.tipoExplicito && this.declaracao.tipo) {
            retorno = `retorna=<${this.declaracao.tipo}>`;
        }
        if (parametros) {
            resultado += ` ${parametros}`;
        }
        if (retorno) {
            resultado += ` ${retorno}`;
        }
        resultado += ' />';
        return resultado;
    }
    /**
     * Método utilizado pelo VSCode para inspecionar esta função em depuração.
     * @returns {string} A representação da função como texto.
     */
    toString() {
        return this.paraTexto();
    }
    resolverParametrosEspalhados(argumentos, indiceArgumentoAtual) {
        const argumentosResolvidos = [];
        for (let i = indiceArgumentoAtual; i < argumentos.length; i++) {
            const argumentoAtual = argumentos[i];
            argumentosResolvidos.push(argumentoAtual && argumentoAtual.hasOwnProperty('valor')
                ? argumentoAtual.valor
                : argumentoAtual);
        }
        return argumentosResolvidos;
    }
    /**
     * Verifica se um valor é compatível com um tipo anotado (de parâmetro ou de
     * retorno) e o converte para esse tipo, com as mesmas regras de variáveis com
     * tipo explícito. Somente tipos primitivos (números, texto e lógico) são verificados,
     * e qualquer valor é aceito (e convertido) para texto.
     * @param visitante O interpretador.
     * @param tipo O tipo anotado.
     * @param valor O valor.
     * @param simbolo O símbolo usado para indicar a posição do erro.
     * @param mensagemErro Função que monta a mensagem de erro a partir do tipo do valor.
     * @param nomeAlvo Nome do destino (ex.: o parâmetro), para apontar o elemento
     * incompatível de um vetor ou dicionário (issue #1532).
     * @returns O valor convertido.
     */
    verificarEConverterTipo(visitante, tipo, valor, simbolo, mensagemErro, nomeAlvo) {
        // Tipos compostos (`inteiro[]`, `dicionario<texto, inteiro>`): cada elemento,
        // chave e valor é verificado, sem conversão (issue #1507).
        if (tipo && (0, conversao_tipos_1.ehTipoComposto)(tipo)) {
            const resolver = (valorOriginal) => visitante.resolverValor(valorOriginal);
            if (!(0, conversao_tipos_1.valorCompativelComTipo)(tipo, valor, resolver)) {
                const mensagemEspecifica = nomeAlvo !== undefined
                    ? (0, conversao_tipos_1.descreverIncompatibilidadeTipoComposto)(nomeAlvo, tipo, valor, resolver)
                    : undefined;
                throw new excecoes_1.ErroEmTempoDeExecucao(simbolo, mensagemEspecifica ?? mensagemErro((0, conversao_tipos_1.descreverTipoValor)(valor, resolver)));
            }
            return valor;
        }
        if (!tipo || !conversao_tipos_1.tiposVerificaveisEmExecucao.includes(tipo)) {
            return valor;
        }
        if (valor === null || valor === undefined) {
            return valor;
        }
        // Um texto de uma letra é aceito por um destino `caractere` (issue #1537).
        const valorResolvido = (0, conversao_tipos_1.textoUnicoParaCaractere)(tipo, visitante.resolverValor(valor));
        if (valorResolvido === null || valorResolvido === undefined) {
            return valorResolvido;
        }
        // Qualquer valor pode ser convertido para texto, como em `var t: texto = 3`.
        // Usa a representação de Delégua (ex.: `verdadeiro`, e não `true`).
        if (tipo === 'texto') {
            return typeof valorResolvido === 'string'
                ? valorResolvido
                : visitante.paraTexto(valorResolvido);
        }
        const tipoValor = (0, inferenciador_1.inferirTipoVariavel)(valorResolvido);
        if (!(0, conversao_tipos_1.tiposCompativeis)(tipo, tipoValor)) {
            throw new excecoes_1.ErroEmTempoDeExecucao(simbolo, mensagemErro(tipoValor));
        }
        return (0, conversao_tipos_1.converterValorParaTipo)(tipo, valorResolvido);
    }
    /**
     * Verifica e converte o valor retornado para o tipo de retorno anotado.
     * Retornos `longo` também são convertidos quando o tipo foi inferido (issue #1429).
     * @param visitante O interpretador.
     * @param valor O valor retornado.
     * @returns O valor convertido.
     */
    verificarEConverterRetorno(visitante, valor) {
        const tipo = this.declaracao.tipo;
        if (!this.declaracao.tipoExplicito && tipo !== 'longo') {
            return valor;
        }
        return this.verificarEConverterTipo(visitante, tipo, valor, {
            linha: this.declaracao.linha,
            hashArquivo: this.declaracao.hashArquivo,
        }, (tipoValor) => `A função '${this.nome || 'anônima'}' deve retornar um valor do tipo '${tipo}', ` +
            `mas retornou um valor do tipo '${tipoValor}'.`);
    }
    /**
     * Tipos de parâmetro que, como em variáveis com tipo explícito, são verificados
     * e convertidos quando o parâmetro recebe novos valores na função.
     * @param {string | undefined} tipo O tipo anotado do parâmetro.
     * @returns {boolean} Se o parâmetro deve ser registrado com tipo explícito.
     */
    ehTipoParametroVerificavel(tipo) {
        return tipo !== undefined && (conversao_tipos_1.tiposVerificaveisEmExecucao.includes(tipo) || (0, conversao_tipos_1.ehTipoComposto)(tipo));
    }
    /**
     * Avalia o valor padrão de um parâmetro. Os parâmetros anteriores, já resolvidos
     * em `ambiente`, ficam visíveis durante a avaliação, de modo que `funcao g(a, b = a)`
     * funciona (issue #1530).
     * @param visitante O interpretador.
     * @param parametro O parâmetro cujo valor padrão é avaliado.
     * @param ambiente O espaço de memória com os parâmetros já resolvidos.
     * @returns O valor padrão avaliado.
     */
    async avaliarValorPadrao(visitante, parametro, ambiente) {
        const pilha = visitante.pilhaEscoposExecucao;
        pilha.empilhar({
            declaracoes: [],
            declaracaoAtual: 0,
            espacoMemoria: ambiente,
            finalizado: false,
            tipo: 'outro',
            emLacoRepeticao: false,
        });
        try {
            return await visitante.avaliar(parametro.valorPadrao);
        }
        finally {
            pilha.removerUltimo();
        }
    }
    async resolverAmbiente(visitante, argumentos) {
        const ambiente = new espaco_memoria_1.EspacoMemoria();
        const parametros = this.declaracao.parametros || [];
        for (let i = 0; i < parametros.length; i++) {
            const parametro = parametros[i];
            const nome = parametro['nome'].lexema;
            if (parametro.abrangencia === 'multiplo') {
                const argumentosResolvidos = this.resolverParametrosEspalhados(argumentos, i);
                // TODO: Verificar se `imutavel` é `true` aqui mesmo.
                ambiente.valores[nome] = {
                    tipo: 'vetor',
                    valor: argumentosResolvidos,
                    imutavel: true,
                };
            }
            else {
                let valorFinal;
                const argumento = argumentos[i];
                const valorExtraido = (argumento && argumento.hasOwnProperty('valor'))
                    ? argumento.valor
                    : argumento;
                if (i < argumentos.length &&
                    valorExtraido !== undefined &&
                    valorExtraido !== null) {
                    valorFinal = valorExtraido;
                }
                else if (parametro.valorPadrao) {
                    valorFinal = await this.avaliarValorPadrao(visitante, parametro, ambiente);
                }
                else {
                    valorFinal = null;
                }
                // Parâmetro com tipo anotado: o argumento é verificado e convertido
                // com as mesmas regras de variáveis com tipo explícito. Por exemplo,
                // `longo` recebe o argumento como `BigInt` (issue #1429), `inteiro`
                // trunca números e um texto passado para `inteiro` é um erro (issue #1513).
                valorFinal = this.verificarEConverterTipo(visitante, parametro.tipoDado, valorFinal, parametro.nome, (tipoValor) => `O argumento '${nome}' da função '${this.nome || 'anônima'}' é do tipo ` +
                    `'${parametro.tipoDado}' e não pode receber um valor do tipo '${tipoValor}'.`, nome);
                if (parametro.fixo) {
                    // Vetores e dicionários vivem no montão; `valorFinal` é apenas
                    // o ponteiro (`ReferenciaMontao`). É preciso congelar o valor
                    // real armazenado no montão, não o ponteiro em si.
                    if (valorFinal instanceof referencia_montao_1.ReferenciaMontao) {
                        congelarProfundamente(visitante.resolverValor(valorFinal));
                    }
                    else {
                        valorFinal = congelarProfundamente(valorFinal);
                    }
                }
                // Variáveis passadas como argumento com tipo composto chegam ainda
                // embrulhadas em VariavelInterface (`{ valor, tipo, imutavel }`);
                // desempacotamos antes de criar o registro do parâmetro para evitar
                // duplo empacotamento, preservando `ReferenciaMontao`.
                const valorArmazenado = valorFinal &&
                    typeof valorFinal === 'object' &&
                    !(valorFinal instanceof referencia_montao_1.ReferenciaMontao) &&
                    valorFinal.hasOwnProperty('valor') &&
                    valorFinal.hasOwnProperty('tipo') &&
                    valorFinal.hasOwnProperty('imutavel')
                    ? valorFinal.valor
                    : valorFinal;
                if (parametro.imutavel || parametro.fixo) {
                    ambiente.valores[nome] = {
                        valor: valorArmazenado,
                        tipo: (0, inferenciador_1.inferirTipoVariavel)(valorArmazenado),
                        imutavel: true,
                    };
                }
                else if (this.ehTipoParametroVerificavel(parametro.tipoDado)) {
                    // Parâmetro com tipo anotado segue as regras de variáveis com tipo
                    // explícito também quando recebe novos valores na função (issue #1505).
                    ambiente.valores[nome] = {
                        valor: valorArmazenado,
                        tipo: parametro.tipoDado,
                        imutavel: false,
                        tipoExplicito: true,
                    };
                }
                else {
                    ambiente.valores[nome] = valorFinal;
                }
                // Se o argumento é `DeleguaFuncao`, para habilitar o recurso de _currying_,
                // copiamos seu valor para o escopo atual. Nem sempre podemos contar com a tipagem explícita aqui.
                if (valorFinal &&
                    typeof valorFinal === 'object' &&
                    ['funcao', 'função'].includes(valorFinal.tipo)) {
                    parametro.referencia = true;
                }
            }
        }
        return ambiente;
    }
    async chamar(visitante, argumentos) {
        const interpretador = visitante;
        const pilhaEscoposExecucao = interpretador.pilhaEscoposExecucao;
        const pilhaDeQuemChamou = pilhaEscoposExecucao.pilha;
        let ambiente;
        let retornoBloco;
        const classeAnteriorEmExecucao = interpretador.classeAtualEmExecucao;
        try {
            // Fecho léxico (_closure_): enquanto os parâmetros são resolvidos (valores padrão
            // podem referenciar variáveis do ambiente de definição) e o corpo é executado, a
            // função enxerga a pilha de escopos tal como estava no momento em que foi DEFINIDA,
            // não a pilha dinâmica de quem a está chamando agora. Sem isto, uma função devolvida
            // por outra (ex.: fábrica de contador) perde acesso a tudo que capturou assim que a
            // chamada que a criou retorna e desempilha seu escopo.
            // `escoposCapturados` fica `undefined` para funções construídas fora de uma execução
            // (ex.: alguns testes); nesse caso mantemos o comportamento anterior de executar
            // sobre a pilha corrente.
            // Em modo de depuração, este mecanismo é desligado: o depurador indexa a pilha por
            // posição absoluta e por comprimento (passo a passo, pontos de parada) e depende
            // dela ser um único histórico monotônico da execução real (ver `emModoDepuracao`).
            if (this.escoposCapturados && !interpretador.emModoDepuracao) {
                pilhaEscoposExecucao.pilha = [...this.escoposCapturados];
            }
            ambiente = await this.resolverAmbiente(visitante, argumentos);
            if (this.instancia !== undefined) {
                ambiente.valores['isto'] = {
                    valor: this.instancia,
                    tipo: this.instancia instanceof objeto_delegua_classe_1.ObjetoDeleguaClasse
                        ? 'objeto'
                        : tipoDeDados(this.instancia),
                    imutavel: false,
                };
                if (this.classeDefinidora) {
                    ambiente.valores['classeExecutora'] = {
                        valor: this.classeDefinidora,
                        tipo: 'classe',
                        imutavel: true,
                    };
                }
            }
            interpretador.proximoEscopo = 'funcao';
            // Rastrear a classe atual em execução para verificação de acesso.
            if (this.instancia instanceof objeto_delegua_classe_1.ObjetoDeleguaClasse) {
                interpretador.classeAtualEmExecucao = this.instancia.classe;
            }
            retornoBloco = await interpretador.executarBloco(this.declaracao.corpo, ambiente);
        }
        finally {
            interpretador.classeAtualEmExecucao = classeAnteriorEmExecucao;
            // Restaura a pilha de quem chamou ANTES de qualquer lógica abaixo (propagação de
            // parâmetros de referência, valor de retorno): essas etapas devem enxergar o
            // ambiente dinâmico de quem chamou, não o léxico capturado da função chamada.
            pilhaEscoposExecucao.pilha = pilhaDeQuemChamou;
        }
        const referencias = this.declaracao.parametros
            .map((p, indice) => {
            if (p.referencia) {
                return {
                    indice: indice,
                    parametro: p,
                };
            }
        })
            .filter((r) => r);
        const pilha = interpretador.pilhaEscoposExecucao;
        for (let referencia of referencias) {
            let argumentoReferencia = ambiente.valores[referencia.parametro.nome.lexema];
            pilha.definirVariavel(referencia.parametro.nome.lexema, argumentoReferencia.valor);
        }
        if (retornoBloco instanceof quebras_1.RetornoQuebra) {
            return this.verificarEConverterRetorno(visitante, retornoBloco.valor);
        }
        if (this.eInicializador) {
            return this.instancia;
        }
        // O resultado do bloco normalmente vem envelopado por `executar()`
        // (`{ valorRetornado: ... }`), inclusive quando o `retorna` está dentro
        // de blocos aninhados (`se`, laços, `tente`). Quem chama desenvelopa.
        if (retornoBloco !== null &&
            typeof retornoBloco === 'object' &&
            retornoBloco.valorRetornado instanceof quebras_1.RetornoQuebra) {
            retornoBloco.valorRetornado.valor = this.verificarEConverterRetorno(visitante, retornoBloco.valorRetornado.valor);
            return retornoBloco;
        }
        // Função sem `retorna` devolve nulo, e não o valor da última
        // expressão executada (issue #1513).
        return null;
    }
    funcaoPorMetodoDeClasse(instancia) {
        const funcao = new DeleguaFuncao(this.nome, this.declaracao, instancia, this.eInicializador);
        funcao.documentacao = this.documentacao;
        funcao.classeDefinidora = this.classeDefinidora;
        // Revincula `isto`, mas a posição léxica da função continua sendo onde o método
        // foi originalmente declarado — preserva o ambiente capturado, não recaptura.
        funcao.escoposCapturados = this.escoposCapturados;
        return funcao;
    }
    funcaoPorExtensao(valor) {
        const funcao = new DeleguaFuncao(this.nome, this.declaracao, valor, false);
        funcao.documentacao = this.documentacao;
        funcao.escoposCapturados = this.escoposCapturados;
        return funcao;
    }
}
exports.DeleguaFuncao = DeleguaFuncao;
/**
 * Congela recursivamente vetores e objetos (dicionários), usados para
 * implementar parâmetros `fixo`: qualquer tentativa de mutação do valor,
 * mesmo através de um alias, deve resultar em erro em tempo de execução.
 * Não congela instâncias de classe, funções ou outras estruturas de Delégua,
 * pois isso quebraria comportamento esperado (ex.: métodos, `isto`).
 */
function congelarProfundamente(valor) {
    if (valor === null || typeof valor !== 'object') {
        return valor;
    }
    if (!Array.isArray(valor) && valor.constructor !== Object) {
        return valor;
    }
    if (Object.isFrozen(valor)) {
        return valor;
    }
    Object.freeze(valor);
    const valores = Array.isArray(valor) ? valor : Object.values(valor);
    for (const item of valores) {
        congelarProfundamente(item);
    }
    return valor;
}
/**
 * Mapeia o tipo JS de um valor primitivo para o nome de tipo de Delégua.
 */
function tipoDeDados(valor) {
    if (Array.isArray(valor))
        return 'vetor';
    switch (typeof valor) {
        case 'number':
        case 'bigint':
            return 'número';
        case 'string':
            return 'texto';
        case 'boolean':
            return 'lógico';
        default:
            return 'objeto';
    }
}

},{"../../excecoes":76,"../../inferenciador":79,"../../quebras":124,"../conversao-tipos":81,"../espaco-memoria":82,"./chamavel":84,"./objeto-delegua-classe":97,"./referencia-montao":99}],89:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DescritorTipoClasse = void 0;
const excecoes_1 = require("../../excecoes");
const chamavel_1 = require("./chamavel");
const metodo_polimorfico_1 = require("./metodo-polimorfico");
const objeto_delegua_classe_1 = require("./objeto-delegua-classe");
const mapaDeNormalizacao = {
    numero: 'número',
    logico: 'lógico',
    funcao: 'função',
    dicionario: 'dicionário',
    modulo: 'módulo',
};
function normalizarTipo(tipo) {
    if (!tipo || tipo === 'qualquer')
        return 'qualquer';
    const tipoMinusculo = tipo.toLowerCase();
    return mapaDeNormalizacao[tipoMinusculo] || tipoMinusculo;
}
function assinaturasIguais(a, b) {
    const paramsA = a.declaracao?.parametros || [];
    const paramsB = b.declaracao?.parametros || [];
    if (paramsA.length !== paramsB.length)
        return false;
    for (let i = 0; i < paramsA.length; i++) {
        if (normalizarTipo(paramsA[i].tipoDado) !== normalizarTipo(paramsB[i].tipoDado)) {
            return false;
        }
    }
    return true;
}
/**
 * Descritor de tipo de classe. Quando uma declaração de classe é visitada, o que
 * vai para a pilha de escopos de execução é esta estrutura. Quando uma nova instância
 * de classe é criada, a referência para a instância é implementada aqui.
 */
class DescritorTipoClasse extends chamavel_1.Chamavel {
    /** Obtenedor de compat: primeiro pai direto (usado por tradutores e partes do interpretador). */
    get superClasse() {
        return this.superClasses[0] ?? null;
    }
    /** Definidor de compat: atribui um único pai direto (usado pela atribuição implícita de OBJETO_BASE). */
    set superClasse(v) {
        this.superClasses = v ? [v] : [];
    }
    constructor(simboloOriginal, superClasses, metodos, propriedades) {
        super();
        this.dialetoRequerExpansaoPropriedadesEspacoMemoria = false;
        this.sombrearPropriedadesDeClasse = false;
        /**
         * Se verdadeiro, sobrecargas de mesmo nome das superclasses são mescladas às da
         * classe, como em Delégua. Dialetos como Égua Clássico procuram primeiro o método
         * da própria classe e só recorrem à superclasse quando ele não existe.
         */
        this.mesclarSobrecargasDaHierarquia = true;
        this.simboloOriginal = simboloOriginal;
        if (Array.isArray(superClasses)) {
            this.superClasses = superClasses;
        }
        else if (superClasses) {
            this.superClasses = [superClasses];
        }
        else {
            this.superClasses = [];
        }
        this.orem = [this];
        this.metodos = metodos || {};
        this.metodosEstaticos = {};
        this.membrosEstaticos = {};
        this.obtenedores = {};
        this.definidores = {};
        this.obtenedoresEstaticos = {};
        this.definidoresEstaticos = {};
        this.propriedades = propriedades || [];
        this.dialetoRequerDeclaracaoPropriedades = false;
        this.abstrata = false;
        this.estrangeira = false;
        this.classeEstatica = false;
        this.metodosAbstratos = [];
        this.acessoMetodos = {};
        this.acessoPropriedades = {};
    }
    // ─── C3 OReM ──────────────────────────────────────────────────────────────
    static mesclaC3(listas) {
        const resultado = [];
        while (true) {
            const listasNaoVazias = listas.filter((l) => l.length > 0);
            if (listasNaoVazias.length === 0)
                break;
            let candidato = null;
            for (const lista of listasNaoVazias) {
                const cabeca = lista[0];
                const naCauda = listasNaoVazias.some((l) => l.slice(1).indexOf(cabeca) >= 0);
                if (!naCauda) {
                    candidato = cabeca;
                    break;
                }
            }
            if (candidato === null) {
                throw new excecoes_1.ErroEmTempoDeExecucao(undefined, 'Hierarquia de classes inconsistente: não foi possível calcular o OReM (C3).');
            }
            resultado.push(candidato);
            for (const lista of listas) {
                const idx = lista.indexOf(candidato);
                if (idx === 0)
                    lista.shift();
            }
        }
        return resultado;
    }
    /** Calcula e armazena o OReM (linearização C3) para esta classe e retorna a lista resultante. */
    static computarOReM(cls) {
        if (cls.superClasses.length === 0) {
            return [cls];
        }
        const oremsDePais = cls.superClasses.map((p) => DescritorTipoClasse.computarOReM(p));
        const listas = [...oremsDePais.map((m) => [...m]), [...cls.superClasses]];
        return [cls, ...DescritorTipoClasse.mesclaC3(listas)];
    }
    // ─── Verificação abstrata ─────────────────────────────────────────────────
    /**
     * Verifica se todos os métodos abstratos da superclasse estão implementados
     * na subclasse fornecida. Lança erro em tempo de execução se algum faltar.
     */
    verificarImplementacaoAbstrata(subclasse) {
        for (const nomeAbstrato of this.metodosAbstratos) {
            const implementado = subclasse.metodos.hasOwnProperty(nomeAbstrato);
            if (!implementado) {
                throw new excecoes_1.ErroEmTempoDeExecucao(subclasse.simboloOriginal, `Classe '${subclasse.simboloOriginal?.lexema}' não implementa o método abstrato '${nomeAbstrato}' ` +
                    `da classe '${this.simboloOriginal?.lexema}'.`);
            }
        }
    }
    // ─── Obtenedores e definidores ────────────────────────────────────────────
    encontrarObtenedor(nome, estatico = false) {
        const mapa = estatico ? this.obtenedoresEstaticos : this.obtenedores;
        if (Object.prototype.hasOwnProperty.call(mapa, nome)) {
            return mapa[nome];
        }
        for (const ancestral of this.orem.slice(1)) {
            const mapaAnc = estatico ? ancestral.obtenedoresEstaticos : ancestral.obtenedores;
            if (Object.prototype.hasOwnProperty.call(mapaAnc, nome)) {
                return mapaAnc[nome];
            }
        }
        return undefined;
    }
    encontrarDefinidor(nome, estatico = false) {
        const mapa = estatico ? this.definidoresEstaticos : this.definidores;
        if (Object.prototype.hasOwnProperty.call(mapa, nome)) {
            return mapa[nome];
        }
        for (const ancestral of this.orem.slice(1)) {
            const mapaAnc = estatico ? ancestral.definidoresEstaticos : ancestral.definidores;
            if (Object.prototype.hasOwnProperty.call(mapaAnc, nome)) {
                return mapaAnc[nome];
            }
        }
        return undefined;
    }
    // ─── Membros estáticos ────────────────────────────────────────────────────
    async obterEstatico(nome, visitante) {
        const obtenedor = this.encontrarObtenedor(nome, true);
        if (obtenedor) {
            if (!visitante) {
                throw new excecoes_1.ErroEmTempoDeExecucao(this.simboloOriginal, `Obtenedor estático '${nome}' requer contexto de execução.`);
            }
            return await obtenedor.chamar(visitante, []);
        }
        if (Object.prototype.hasOwnProperty.call(this.metodosEstaticos, nome)) {
            return this.metodosEstaticos[nome];
        }
        if (Object.prototype.hasOwnProperty.call(this.membrosEstaticos, nome)) {
            return this.membrosEstaticos[nome];
        }
        throw new excecoes_1.ErroEmTempoDeExecucao(this.simboloOriginal, `Membro estático '${nome}' não encontrado na classe '${this.simboloOriginal?.lexema}'.`);
    }
    async definirEstatico(nome, valor, visitante) {
        const definidor = this.encontrarDefinidor(nome, true);
        if (definidor) {
            if (!visitante) {
                throw new excecoes_1.ErroEmTempoDeExecucao(this.simboloOriginal, `Definidor estático '${nome}' requer contexto de execução.`);
            }
            await definidor.chamar(visitante, [{ nome: null, valor }]);
            return;
        }
        this.membrosEstaticos[nome] = valor;
    }
    // ─── Resolução de métodos via OReM ─────────────────────────────────────────
    /**
     * Mescla sobrecargas da classe atual com as de ancestrais (respeitando MRO).
     * Sobrecargas da subclasse com mesma assinatura substituem as do ancestral.
     */
    mesclarComSuperclasse(metodosAtuais, metodosSuperclasse) {
        const resultado = [...metodosAtuais];
        for (const metodoSuper of metodosSuperclasse) {
            const jaSobrescrito = metodosAtuais.some((m) => assinaturasIguais(m, metodoSuper));
            if (!jaSobrescrito) {
                resultado.push(metodoSuper);
            }
        }
        return resultado;
    }
    obterSobrecargasDaSuperclasse(nome) {
        let sobrecarga = [];
        // Percorre a OReM[1:] na ordem do OReM — o primeiro ancestral vence
        for (const ancestral of this.orem.slice(1)) {
            if (!ancestral.metodos.hasOwnProperty(nome))
                continue;
            const metodo = ancestral.metodos[nome];
            const novos = Array.isArray(metodo) ? metodo : [metodo];
            for (const m of novos) {
                if (!sobrecarga.some((s) => assinaturasIguais(s, m))) {
                    sobrecarga.push(m);
                }
            }
        }
        return sobrecarga;
    }
    encontrarMetodo(nome) {
        let metodosAtuais = [];
        if (this.metodos.hasOwnProperty(nome)) {
            const metodo = this.metodos[nome];
            metodosAtuais = Array.isArray(metodo) ? metodo : [metodo];
        }
        if (!this.mesclarSobrecargasDaHierarquia && metodosAtuais.length > 0) {
            return metodosAtuais.length === 1
                ? metodosAtuais[0]
                : new metodo_polimorfico_1.MetodoPolimorfico(nome, metodosAtuais);
        }
        const metodosSuperclasse = this.obterSobrecargasDaSuperclasse(nome);
        let todasSobrecargas;
        if (metodosAtuais.length > 0 && metodosSuperclasse.length > 0) {
            todasSobrecargas = this.mesclarComSuperclasse(metodosAtuais, metodosSuperclasse);
        }
        else if (metodosAtuais.length > 0) {
            todasSobrecargas = metodosAtuais;
        }
        else if (metodosSuperclasse.length > 0) {
            todasSobrecargas = metodosSuperclasse;
        }
        else {
            return undefined;
        }
        if (todasSobrecargas.length === 1) {
            return todasSobrecargas[0];
        }
        return new metodo_polimorfico_1.MetodoPolimorfico(nome, todasSobrecargas);
    }
    encontrarPropriedade(nome) {
        if (nome in this.propriedades) {
            return this.propriedades[nome];
        }
        for (const ancestral of this.orem.slice(1)) {
            if (nome in ancestral.propriedades) {
                return ancestral.propriedades[nome];
            }
        }
        if (this.dialetoRequerDeclaracaoPropriedades) {
            throw new excecoes_1.ErroEmTempoDeExecucao(this.simboloOriginal, `Propriedade "${nome}" não declarada na classe ${this.simboloOriginal?.lexema}.`);
        }
        return undefined;
    }
    // ─── Representação textual ────────────────────────────────────────────────
    /**
     * Método utilizado por Delégua para representar esta classe quando impressa.
     * @returns {string} A representação da classe como texto.
     */
    paraTexto() {
        const nome = this.simboloOriginal?.lexema ?? 'Objeto';
        const nomesMetodos = Object.keys(this.metodos).join(', ');
        const nomesPropriedades = this.propriedades.map((p) => p.nome.lexema).join(', ');
        return `<[ ${nome} estático métodos=[${nomesMetodos}] propriedades=[${nomesPropriedades}] ]>`;
    }
    /**
     * Método utilizado pelo VSCode para inspecionar esta classe em depuração.
     * @returns {string} A representação da classe como texto.
     */
    toString() {
        return this.paraTexto();
    }
    aridade() {
        const inicializador = this.encontrarMetodo('construtor');
        if (inicializador instanceof metodo_polimorfico_1.MetodoPolimorfico) {
            return inicializador.aridade();
        }
        return inicializador ? inicializador.aridade() : 0;
    }
    async chamar(visitante, argumentos) {
        if (this.classeEstatica) {
            throw new excecoes_1.ErroEmTempoDeExecucao(this.simboloOriginal, `Não é possível instanciar a classe estática '${this.simboloOriginal?.lexema}'.`);
        }
        if (this.abstrata) {
            throw new excecoes_1.ErroEmTempoDeExecucao(this.simboloOriginal, `Não é possível instanciar a classe abstrata '${this.simboloOriginal?.lexema}'.`);
        }
        if (this.estrangeira) {
            throw new excecoes_1.ErroEmTempoDeExecucao(this.simboloOriginal, `Não é possível instanciar a classe estrangeira '${this.simboloOriginal?.lexema}' diretamente.`);
        }
        const instancia = new objeto_delegua_classe_1.ObjetoDeleguaClasse(this);
        const inicializador = this.encontrarMetodo('construtor');
        if (inicializador) {
            if (inicializador instanceof metodo_polimorfico_1.MetodoPolimorfico) {
                const construtorVinculado = inicializador.funcaoPorMetodoDeClasse(instancia);
                await construtorVinculado.chamar(visitante, argumentos);
            }
            else {
                // Para construtor não polimórfico, completar os argumentos
                // não preenchidos com valores indefinidos.
                const aridadeConstrutor = inicializador.aridade();
                if (argumentos.length < aridadeConstrutor) {
                    const diferenca = aridadeConstrutor - argumentos.length;
                    for (let i = 0; i < diferenca; i++) {
                        argumentos.push({ nome: null, valor: null });
                    }
                }
                const metodoConstrutor = inicializador.funcaoPorMetodoDeClasse(instancia);
                await metodoConstrutor.chamar(visitante, argumentos);
            }
        }
        return instancia;
    }
}
exports.DescritorTipoClasse = DescritorTipoClasse;

},{"../../excecoes":76,"./chamavel":84,"./metodo-polimorfico":93,"./objeto-delegua-classe":97}],90:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EXCECAO_BASE = void 0;
const descritor_tipo_classe_1 = require("./descritor-tipo-classe");
const delegua_funcao_nativa_1 = require("./delegua-funcao-nativa");
const objeto_base_1 = require("./objeto-base");
const simboloExcecao = {
    tipo: 'IDENTIFICADOR',
    lexema: 'Excecao',
    literal: null,
    linha: 0,
    hashArquivo: -1,
};
function criarDescritorExcecao() {
    const descritor = new descritor_tipo_classe_1.DescritorTipoClasse(simboloExcecao, objeto_base_1.OBJETO_BASE, {});
    descritor.metodos['construtor'] = new delegua_funcao_nativa_1.DeleguaFuncaoNativa('construtor', 1, (instancia, args) => {
        if (instancia) {
            instancia.propriedades['mensagem'] = args[0] ?? null;
        }
    });
    descritor.metodos['paraTexto'] = new delegua_funcao_nativa_1.DeleguaFuncaoNativa('paraTexto', 0, (instancia) => {
        return String(instancia?.propriedades['mensagem'] ?? '');
    });
    descritor.orem = descritor_tipo_classe_1.DescritorTipoClasse.computarOReM(descritor);
    return descritor;
}
exports.EXCECAO_BASE = criarDescritorExcecao();

},{"./delegua-funcao-nativa":87,"./descritor-tipo-classe":89,"./objeto-base":96}],91:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FuncaoPadrao = void 0;
const chamavel_1 = require("./chamavel");
/**
 * Uma `FuncaoPadrao` normalmente é uma função em JavaScript que representa um
 * método de uma biblioteca global, mas que pode ser usada para outros casos.
 */
class FuncaoPadrao extends chamavel_1.Chamavel {
    constructor(valorAridade, funcao) {
        super();
        this.descartarPrimeiroArgumento = true;
        this.valorAridade = valorAridade;
        this.funcao = funcao;
    }
    async chamar(visitante, argumentos, simbolo) {
        if (simbolo) {
            this.simbolo = simbolo;
        }
        return await this.funcao.apply(this, [visitante, ...argumentos]);
    }
    /**
     * Método utilizado por Delégua para inspecionar esta função em depuração.
     * @returns {string} A representação da função como texto.
     */
    paraTexto() {
        return `<função-padrão nome=${this.nome || this.simbolo?.lexema || '(função anônima)'} />`;
    }
    /**
     * Método utilizado pelo VSCode para representar esta função quando impressa.
     * @returns {string} A representação da classe como texto.
     */
    toString() {
        return this.paraTexto();
    }
}
exports.FuncaoPadrao = FuncaoPadrao;

},{"./chamavel":84}],92:[function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
__exportStar(require("./chamavel"), exports);
__exportStar(require("./classe-de-modulo"), exports);
__exportStar(require("./classe-padrao"), exports);
__exportStar(require("./descritor-tipo-classe"), exports);
__exportStar(require("./funcao-padrao"), exports);
__exportStar(require("./delegua-funcao"), exports);
__exportStar(require("./delegua-funcao-nativa"), exports);
__exportStar(require("./metodo-primitiva"), exports);
__exportStar(require("./metodo-polimorfico"), exports);
__exportStar(require("./modulo"), exports);
__exportStar(require("./excecao-base"), exports);
__exportStar(require("./objeto-base"), exports);
__exportStar(require("./objeto-delegua-classe"), exports);
__exportStar(require("./objeto-padrao"), exports);
__exportStar(require("./referencia-montao"), exports);
__exportStar(require("./super-proxy"), exports);
__exportStar(require("./caractere"), exports);

},{"./caractere":83,"./chamavel":84,"./classe-de-modulo":85,"./classe-padrao":86,"./delegua-funcao":88,"./delegua-funcao-nativa":87,"./descritor-tipo-classe":89,"./excecao-base":90,"./funcao-padrao":91,"./metodo-polimorfico":93,"./metodo-primitiva":94,"./modulo":95,"./objeto-base":96,"./objeto-delegua-classe":97,"./objeto-padrao":98,"./referencia-montao":99,"./super-proxy":100}],93:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetodoPolimorfico = void 0;
const inferenciador_1 = require("../../inferenciador");
const excecoes_1 = require("../../excecoes");
const chamavel_1 = require("./chamavel");
const tiposNumericos = ['inteiro', 'número', 'real', 'longo'];
const mapaDeNormalizacao = {
    numero: 'número',
    logico: 'lógico',
    funcao: 'função',
    dicionario: 'dicionário',
    modulo: 'módulo',
};
function normalizarTipo(tipo) {
    if (!tipo || tipo === 'qualquer')
        return 'qualquer';
    const tipoMinusculo = tipo.toLowerCase();
    return mapaDeNormalizacao[tipoMinusculo] || tipoMinusculo;
}
function tiposCompativeisParaDespacho(tipoParametro, tipoArgumento) {
    const paramNorm = normalizarTipo(tipoParametro);
    const argNorm = normalizarTipo(tipoArgumento);
    if (paramNorm === 'qualquer')
        return 1;
    if (paramNorm === argNorm)
        return 3;
    if (tiposNumericos.includes(paramNorm) && tiposNumericos.includes(argNorm))
        return 2;
    return -1;
}
/**
 * Proxy que encapsula múltiplas sobrecargas de um mesmo método,
 * resolvendo qual sobrecarga chamar em tempo de execução com base
 * nos tipos dos argumentos fornecidos.
 */
class MetodoPolimorfico extends chamavel_1.Chamavel {
    constructor(nome, sobrecargas, instancia) {
        super();
        this.nome = nome;
        this.sobrecargas = sobrecargas;
        this.instancia = instancia;
    }
    aridade() {
        let maxAridade = 0;
        for (const sobrecarga of this.sobrecargas) {
            const a = sobrecarga.aridade();
            if (a > maxAridade)
                maxAridade = a;
        }
        return maxAridade;
    }
    contarParametrosObrigatorios(sobrecarga) {
        const parametros = sobrecarga.declaracao?.parametros || [];
        let obrigatorios = 0;
        for (const p of parametros) {
            if (p.abrangencia === 'multiplo')
                break;
            if (p.valorPadrao === undefined) {
                obrigatorios++;
            }
        }
        return obrigatorios;
    }
    temParametroEspalhado(sobrecarga) {
        const parametros = sobrecarga.declaracao?.parametros || [];
        return parametros.some((p) => p.abrangencia === 'multiplo');
    }
    resolverSobrecarga(argumentos) {
        const numArgs = argumentos.length;
        let melhorPontuacao = -1;
        let melhorSobrecarga = undefined;
        for (const sobrecarga of this.sobrecargas) {
            const parametros = sobrecarga.declaracao?.parametros || [];
            const aridade = sobrecarga.aridade();
            const minParams = this.contarParametrosObrigatorios(sobrecarga);
            const temEspalhado = this.temParametroEspalhado(sobrecarga);
            // Verificar se a quantidade de argumentos é compatível
            if (temEspalhado) {
                if (numArgs < minParams)
                    continue;
            }
            else {
                if (numArgs < minParams || numArgs > aridade)
                    continue;
            }
            let pontuacao = 0;
            let compativel = true;
            for (let i = 0; i < numArgs && i < parametros.length; i++) {
                const parametro = parametros[i];
                if (parametro.abrangencia === 'multiplo') {
                    // Parâmetros espalhados aceitam qualquer coisa
                    pontuacao += 1;
                    break;
                }
                let valorArgumento = argumentos[i] && argumentos[i].hasOwnProperty('valor')
                    ? argumentos[i].valor
                    : argumentos[i];
                // Se o valor é uma VariavelInterface, extrair o valor real
                if (valorArgumento &&
                    typeof valorArgumento === 'object' &&
                    valorArgumento.hasOwnProperty('valor') &&
                    valorArgumento.hasOwnProperty('tipo')) {
                    valorArgumento = valorArgumento.valor;
                }
                const tipoArgumento = (0, inferenciador_1.inferirTipoVariavel)(valorArgumento);
                const resultado = tiposCompativeisParaDespacho(parametro.tipoDado, tipoArgumento);
                if (resultado < 0) {
                    compativel = false;
                    break;
                }
                pontuacao += resultado;
            }
            if (!compativel)
                continue;
            if (pontuacao > melhorPontuacao) {
                melhorPontuacao = pontuacao;
                melhorSobrecarga = sobrecarga;
            }
        }
        if (!melhorSobrecarga) {
            const tiposArgs = argumentos.map((a) => {
                let val = a && a.hasOwnProperty('valor') ? a.valor : a;
                if (val &&
                    typeof val === 'object' &&
                    val.hasOwnProperty('valor') &&
                    val.hasOwnProperty('tipo')) {
                    val = val.valor;
                }
                return normalizarTipo((0, inferenciador_1.inferirTipoVariavel)(val));
            });
            const assinaturas = this.sobrecargas.map((s) => {
                const params = s.declaracao?.parametros || [];
                const tipos = params.map((p) => p.tipoDado || 'qualquer');
                return `${this.nome}(${tipos.join(', ')})`;
            });
            throw new excecoes_1.ErroEmTempoDeExecucao(this.instancia?.classe.simboloOriginal, `Nenhuma sobrecarga do método "${this.nome}" corresponde aos argumentos fornecidos (${tiposArgs.join(', ')}). ` +
                `Sobrecargas disponíveis: ${assinaturas.join('; ')}.`);
        }
        return melhorSobrecarga;
    }
    async chamar(visitante, argumentos) {
        const sobrecarga = this.resolverSobrecarga(argumentos);
        // Completar os argumentos não preenchidos com valores indefinidos
        // para a sobrecarga selecionada.
        const aridadeSobrecarga = sobrecarga.aridade();
        if (argumentos.length < aridadeSobrecarga) {
            const diferenca = aridadeSobrecarga - argumentos.length;
            for (let i = 0; i < diferenca; i++) {
                argumentos.push({ nome: null, valor: null });
            }
        }
        // Vincular a instância se existir
        let funcaoParaChamar = sobrecarga;
        if (this.instancia !== undefined) {
            funcaoParaChamar = sobrecarga.funcaoPorMetodoDeClasse(this.instancia);
        }
        return await funcaoParaChamar.chamar(visitante, argumentos);
    }
    funcaoPorMetodoDeClasse(instancia) {
        const sobrecargasVinculadas = this.sobrecargas.map((s) => s.funcaoPorMetodoDeClasse(instancia));
        return new MetodoPolimorfico(this.nome, sobrecargasVinculadas, instancia);
    }
    paraTexto() {
        const assinaturas = this.sobrecargas.map((s) => {
            const params = s.declaracao?.parametros || [];
            const tipos = params.map((p) => `${p.nome.lexema}: ${p.tipoDado || 'qualquer'}`);
            return `${this.nome}(${tipos.join(', ')})`;
        });
        return `<método-polimórfico nome=${this.nome} sobrecargas=[${assinaturas.join('; ')}] />`;
    }
    toString() {
        return this.paraTexto();
    }
}
exports.MetodoPolimorfico = MetodoPolimorfico;

},{"../../excecoes":76,"../../inferenciador":79,"./chamavel":84}],94:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetodoPrimitiva = void 0;
const chamavel_1 = require("./chamavel");
/**
 * Classe de método de primitiva.
 * Exemplos:
 *
 * - `v.inclui(1)` (`v` é um vetor)
 * - `t.minusculo()` (`t` é um texto)
 *
 * A aridade é sempre a quantidade de argumentos do método menos dois porque os
 * dois primeiros parâmetros são sempre o interpretador e a referência para a primitiva.
 */
class MetodoPrimitiva extends chamavel_1.Chamavel {
    constructor(nome, primitiva, metodo, nomeMetodo, tipo = 'qualquer') {
        super();
        this.tipo = 'qualquer';
        this.nome = nome;
        this.primitiva = primitiva;
        this.metodo = metodo;
        this.nomeMetodo = nomeMetodo;
        this.tipo = tipo;
        this.valorAridade = metodo.length - 2;
    }
    async chamar(interpretador, argumentos = []) {
        return await this.metodo(interpretador, this.primitiva, ...argumentos);
    }
    /**
     * Método utilizado por Delégua para inspecionar este método em depuração.
     * @returns {string} A representação do método como texto.
     */
    paraTexto() {
        return `<método nome=${this.nomeMetodo} primitiva=${this.nome} tipo-da-primitiva=${this.tipo} />`;
    }
    /**
     * Método utilizado pelo VSCode para representar este método quando impressa.
     * @returns {string} A representação do método como texto.
     */
    toString() {
        return this.paraTexto();
    }
}
exports.MetodoPrimitiva = MetodoPrimitiva;

},{"./chamavel":84}],95:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleguaModulo = void 0;
class DeleguaModulo {
    constructor(nome) {
        this.nome = nome || '';
        this.componentes = {};
    }
    /**
     * Método utilizado por Delégua para inspecionar este módulo em depuração.
     * @returns {string} A representação da função como texto.
     */
    paraTexto() {
        return this.nome ? `<módulo nome=${this.nome} />` : '<módulo />';
    }
    /**
     * Método utilizado pelo VSCode para representar este módulo quando impressa.
     * @returns {string} A representação do módulo como texto.
     */
    toString() {
        return this.paraTexto();
    }
}
exports.DeleguaModulo = DeleguaModulo;

},{}],96:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OBJETO_BASE = void 0;
const descritor_tipo_classe_1 = require("./descritor-tipo-classe");
const delegua_funcao_nativa_1 = require("./delegua-funcao-nativa");
const simboloObjeto = {
    tipo: 'IDENTIFICADOR',
    lexema: 'Objeto',
    literal: null,
    linha: 0,
    hashArquivo: -1,
};
function criarDescritorObjeto() {
    const descritor = new descritor_tipo_classe_1.DescritorTipoClasse(simboloObjeto, null, {});
    descritor.metodos['paraTexto'] = new delegua_funcao_nativa_1.DeleguaFuncaoNativa('paraTexto', 0, (instancia) => {
        const nome = instancia?.classe?.simboloOriginal?.lexema ?? 'Objeto';
        const nomesMetodos = Object.keys(instancia?.classe?.metodos ?? {}).join(', ');
        const nomesPropriedades = Object.keys(instancia?.propriedades ?? {}).join(', ');
        return `<[ ${nome} métodos=[${nomesMetodos}] propriedades=[${nomesPropriedades}] ]>`;
    });
    descritor.metodos['tipo'] = new delegua_funcao_nativa_1.DeleguaFuncaoNativa('tipo', 0, (instancia) => {
        return instancia?.classe?.simboloOriginal?.lexema ?? 'Objeto';
    });
    descritor.metodos['igual'] = new delegua_funcao_nativa_1.DeleguaFuncaoNativa('igual', 1, (instancia, args) => {
        return instancia === args[0];
    });
    const implementacaoEInstanciaDe = (instancia, args) => {
        if (!instancia)
            return false;
        const classeAlvo = args[0];
        if (!(classeAlvo instanceof descritor_tipo_classe_1.DescritorTipoClasse))
            return false;
        let cls = instancia.classe;
        while (cls) {
            if (cls === classeAlvo)
                return true;
            cls = cls.superClasse;
        }
        return false;
    };
    descritor.metodos['eInstanciaDe'] = new delegua_funcao_nativa_1.DeleguaFuncaoNativa('eInstanciaDe', 1, implementacaoEInstanciaDe);
    descritor.metodos['éInstânciaDe'] = new delegua_funcao_nativa_1.DeleguaFuncaoNativa('éInstânciaDe', 1, implementacaoEInstanciaDe);
    const implementacaoMetodos = (instancia) => {
        if (!instancia)
            return [];
        const nomes = [];
        let cls = instancia.classe;
        while (cls) {
            for (const nome of Object.keys(cls.metodos)) {
                if (!nomes.includes(nome))
                    nomes.push(nome);
            }
            cls = cls.superClasse;
        }
        return nomes;
    };
    descritor.metodos['metodos'] = new delegua_funcao_nativa_1.DeleguaFuncaoNativa('metodos', 0, implementacaoMetodos);
    descritor.metodos['métodos'] = new delegua_funcao_nativa_1.DeleguaFuncaoNativa('métodos', 0, implementacaoMetodos);
    descritor.metodos['propriedades'] = new delegua_funcao_nativa_1.DeleguaFuncaoNativa('propriedades', 0, (instancia) => {
        if (!instancia)
            return [];
        return Object.keys(instancia.propriedades);
    });
    descritor.metodos['respondeA'] = new delegua_funcao_nativa_1.DeleguaFuncaoNativa('respondeA', 1, (instancia, args) => {
        if (!instancia)
            return false;
        const nome = String(args[0]);
        return instancia.classe.encontrarMetodo(nome) !== undefined;
    });
    return descritor;
}
exports.OBJETO_BASE = criarDescritorObjeto();

},{"./delegua-funcao-nativa":87,"./descritor-tipo-classe":89}],97:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ObjetoDeleguaClasse = void 0;
const excecoes_1 = require("../../excecoes");
const conversao_tipos_1 = require("../conversao-tipos");
/**
 * A instância de uma classe em Delégua.
 * Possui propriedades e métodos. Propriedades são definidas localmente.
 * Métodos são extraídos do descritor da classe, uma `DeleguaClasse`.
 */
class ObjetoDeleguaClasse {
    valorPadraoParaTipo(tipo) {
        return (0, conversao_tipos_1.valorPadraoParaTipo)(tipo);
    }
    constructor(classe) {
        this.classe = classe;
        this.propriedades = {};
        // Inicializar propriedades herdadas do OReM (do mais genérico ao mais específico)
        // para que ancestrais mais próximos sobrescrevam os mais distantes.
        const ancestrais = classe.orem.slice(1).reverse();
        for (const ancestral of ancestrais) {
            for (const propriedade of ancestral.propriedades) {
                if (propriedade.estatico)
                    continue;
                if (propriedade.autoObter || propriedade.autoDefinir) {
                    this.propriedades['_' + propriedade.nome.lexema] = this.valorPadraoParaTipo(propriedade.tipo);
                }
                else {
                    this.propriedades[propriedade.nome.lexema] = this.valorPadraoParaTipo(propriedade.tipo);
                }
            }
        }
        // Propriedades da própria classe (têm prioridade máxima no valor padrão)
        for (const propriedade of classe.propriedades) {
            if (propriedade.estatico)
                continue;
            if (propriedade.autoObter || propriedade.autoDefinir) {
                this.propriedades['_' + propriedade.nome.lexema] = this.valorPadraoParaTipo(propriedade.tipo);
            }
            else {
                this.propriedades[propriedade.nome.lexema] = this.valorPadraoParaTipo(propriedade.tipo);
            }
        }
    }
    verificarAcessoLeitura(nome, simbolo, visitante) {
        // Percorre o OReM para encontrar a classe que declarou o membro com um modificador de acesso.
        let declaradorClasse = undefined;
        let acesso = undefined;
        for (const cls of this.classe.orem) {
            const acessoCls = cls.acessoPropriedades?.[nome] ?? cls.acessoMetodos?.[nome];
            if (acessoCls) {
                acesso = acessoCls;
                declaradorClasse = cls;
                break;
            }
        }
        if (!acesso || acesso === 'publico')
            return;
        const classeAtual = visitante?.classeAtualEmExecucao;
        if (acesso === 'privado') {
            if (classeAtual !== declaradorClasse) {
                throw new excecoes_1.ErroEmTempoDeExecucao(simbolo, `Membro '${nome}' é privado e não pode ser acessado fora da classe '${declaradorClasse.simboloOriginal?.lexema}'.`);
            }
        }
        else if (acesso === 'protegido') {
            const eAcessivel = classeAtual?.orem?.includes(declaradorClasse) ?? false;
            if (!eAcessivel) {
                throw new excecoes_1.ErroEmTempoDeExecucao(simbolo, `Membro '${nome}' é protegido e não pode ser acessado fora da hierarquia da classe '${declaradorClasse.simboloOriginal?.lexema}'.`);
            }
        }
    }
    async obter(simbolo, visitante) {
        const obtenedor = this.classe.encontrarObtenedor(simbolo.lexema);
        if (obtenedor) {
            if (!visitante) {
                throw new excecoes_1.ErroEmTempoDeExecucao(simbolo, `Obtenedor '${simbolo.lexema}' requer contexto de execução.`);
            }
            const metodoObtenedor = obtenedor.funcaoPorMetodoDeClasse(this);
            return await metodoObtenedor.chamar(visitante, []);
        }
        // Auto-property: acessa o campo de armazenamento interno '_nome'
        const propAuto = this.classe.propriedades.find((p) => p.nome.lexema === simbolo.lexema);
        if (propAuto?.autoObter) {
            this.verificarAcessoLeitura(simbolo.lexema, simbolo, visitante);
            return this.propriedades['_' + simbolo.lexema];
        }
        if (propAuto && propAuto.autoDefinir && !propAuto.autoObter) {
            throw new excecoes_1.ErroEmTempoDeExecucao(simbolo, `Propriedade '${simbolo.lexema}' é somente-escrita.`);
        }
        if (this.propriedades.hasOwnProperty(simbolo.lexema)) {
            this.verificarAcessoLeitura(simbolo.lexema, simbolo, visitante);
            return this.propriedades[simbolo.lexema];
        }
        if (Object.prototype.hasOwnProperty.call(this.classe.membrosEstaticos, simbolo.lexema)) {
            return await this.classe.obterEstatico(simbolo.lexema, visitante);
        }
        const metodo = this.classe.encontrarMetodo(simbolo.lexema);
        if (metodo) {
            this.verificarAcessoLeitura(simbolo.lexema, simbolo, visitante);
            return metodo.funcaoPorMetodoDeClasse(this);
        }
        // Métodos estáticos também podem ser chamados pela instância, assim
        // como propriedades estáticas podem ser lidas por ela (issue #1512).
        if (Object.prototype.hasOwnProperty.call(this.classe.metodosEstaticos, simbolo.lexema)) {
            return await this.classe.obterEstatico(simbolo.lexema, visitante);
        }
        throw new excecoes_1.ErroEmTempoDeExecucao(simbolo, `Método ou propriedade "${simbolo.lexema}" não existe neste objeto.`);
    }
    obterMetodo(nomeMetodo) {
        const metodo = this.classe.encontrarMetodo(nomeMetodo);
        if (metodo)
            return metodo.funcaoPorMetodoDeClasse(this);
        throw new excecoes_1.ErroEmTempoDeExecucao(null, `Método "${nomeMetodo}" não existe neste objeto.`);
    }
    obterPropriedade(nomePropriedade) {
        if (this.propriedades.hasOwnProperty(nomePropriedade)) {
            return this.propriedades[nomePropriedade];
        }
        throw new excecoes_1.ErroEmTempoDeExecucao(null, `Propriedade "${nomePropriedade}" não existe neste objeto.`);
    }
    async definir(simbolo, valor, visitante) {
        const definidor = this.classe.encontrarDefinidor(simbolo.lexema);
        if (definidor) {
            if (!visitante) {
                throw new excecoes_1.ErroEmTempoDeExecucao(simbolo, `Definidor '${simbolo.lexema}' requer contexto de execução.`);
            }
            const metodoDefinidor = definidor.funcaoPorMetodoDeClasse(this);
            await metodoDefinidor.chamar(visitante, [{ nome: null, valor }]);
            return;
        }
        // Auto-property: armazena no campo interno '_nome'
        const propAuto = this.classe.propriedades.find((p) => p.nome.lexema === simbolo.lexema);
        if (propAuto?.autoDefinir) {
            this.verificarAcessoLeitura(simbolo.lexema, simbolo, visitante);
            this.propriedades['_' + simbolo.lexema] = valor;
            return;
        }
        if (propAuto && propAuto.autoObter && !propAuto.autoDefinir) {
            throw new excecoes_1.ErroEmTempoDeExecucao(simbolo, `Propriedade '${simbolo.lexema}' é somente-leitura.`);
        }
        if (Object.prototype.hasOwnProperty.call(this.classe.membrosEstaticos, simbolo.lexema)) {
            if (this.classe.sombrearPropriedadesDeClasse) {
                this.verificarAcessoLeitura(simbolo.lexema, simbolo, visitante);
                this.propriedades[simbolo.lexema] = valor;
            }
            else {
                await this.classe.definirEstatico(simbolo.lexema, valor, visitante);
            }
            return;
        }
        // Verificar acesso antes da atribuição.
        this.verificarAcessoLeitura(simbolo.lexema, simbolo, visitante);
        if (this.classe.dialetoRequerDeclaracaoPropriedades &&
            !this.propriedades.hasOwnProperty(simbolo.lexema)) {
            throw new excecoes_1.ErroEmTempoDeExecucao(simbolo, `Propriedade "${simbolo.lexema}" não foi definida na declaração da classe ${this.classe.simboloOriginal.lexema}.`);
        }
        this.propriedades[simbolo.lexema] = valor;
    }
    /**
     * Método utilizado por Delégua para inspecionar este objeto em depuração.
     * @returns {string} A representação do objeto como texto.
     */
    paraTexto() {
        const nome = this.classe.simboloOriginal?.lexema ?? 'Objeto';
        const nomesMetodos = Object.keys(this.classe.metodos).join(', ');
        const nomesPropriedades = Object.keys(this.propriedades).join(', ');
        return `<[ ${nome} métodos=[${nomesMetodos}] propriedades=[${nomesPropriedades}] ]>`;
    }
    /**
     * Método utilizado pelo VSCode para representar este objeto quando impresso.
     * @returns {string} A representação do objeto como texto.
     */
    toString() {
        return this.paraTexto();
    }
}
exports.ObjetoDeleguaClasse = ObjetoDeleguaClasse;

},{"../../excecoes":76,"../conversao-tipos":81}],98:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ObjetoPadrao = void 0;
/**
 * Um objeto padrão é uma instância de uma Classe Padrão (JavaScript).
 * TODO: Marcado para depreciação em futuras versões.
 */
class ObjetoPadrao {
    constructor(classePadrao) {
        this.classePadrao = classePadrao;
    }
    /**
     * Método utilizado por Delégua para inspecionar este objeto em depuração.
     * @returns {string} A representação do objeto como texto.
     */
    paraTexto() {
        let retornoTexto = `<objeto-padrão classe=${this.classePadrao}>\n`;
        for (const [nome, valor] of Object.entries(this)) {
            retornoTexto += `    - ${nome}: ${valor}\n`;
        }
        retornoTexto += `</objeto-padrão>`;
        return retornoTexto;
    }
    /**
     * Método utilizado pelo VSCode para representar este objeto quando impresso.
     * @returns {string} A representação do objeto como texto.
     */
    toString() {
        return this.paraTexto();
    }
}
exports.ObjetoPadrao = ObjetoPadrao;

},{}],99:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReferenciaMontao = void 0;
class ReferenciaMontao {
    constructor(endereco) {
        this.endereco = endereco;
    }
    /**
     * Método utilizado por Delégua para inspecionar este objeto em depuração.
     * @returns {string} A representação da referência como texto.
     */
    paraTexto() {
        return `<referência-montão endereço=${this.endereco} />`;
    }
    /**
     * Método utilizado pelo VSCode para representar este objeto quando impresso.
     * @returns {string} A representação da referência como texto.
     */
    toString() {
        return this.paraTexto();
    }
}
exports.ReferenciaMontao = ReferenciaMontao;

},{}],100:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuperProxy = void 0;
const chamavel_1 = require("./chamavel");
/**
 * Objeto retornado por `super()`. Carrega a instância atual e o ponto de partida
 * no OReM, permitindo herança cooperativa em chamadas do tipo `super().meuMetodo()`.
 *
 * Estende `Chamavel` para que `super()` seja resolvido pelo caminho normal de
 * chamada em `visitarExpressaoDeChamada`, retornando o próprio proxy para encadeamento.
 */
class SuperProxy extends chamavel_1.Chamavel {
    constructor(instancia, proximaClasse) {
        super();
        this.instancia = instancia;
        this.proximaClasse = proximaClasse;
    }
    aridade() {
        const inicializador = this.proximaClasse.encontrarMetodo('construtor');
        if (!inicializador)
            return 0;
        return inicializador.aridade();
    }
    /**
     * `super()` executa o construtor da próxima classe no OReM e retorna
     * o próprio proxy para permitir encadeamento: `super().meuMetodo()`.
     */
    async chamar(visitante, argumentos) {
        const inicializador = this.proximaClasse.encontrarMetodo('construtor');
        if (inicializador) {
            const construtorVinculado = inicializador.funcaoPorMetodoDeClasse(this.instancia);
            await construtorVinculado.chamar(visitante, argumentos);
        }
        return this;
    }
}
exports.SuperProxy = SuperProxy;

},{"./chamavel":84}],101:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ehDicionario = ehDicionario;
exports.paresDoDicionario = paresDoDicionario;
exports.elementosDoPar = elementosDoPar;
const construtos_1 = require("../construtos");
/**
 * Verifica se um valor, já resolvido, é um dicionário de Delégua
 * (internamente, um objeto simples de JavaScript).
 * @param {unknown} valor O valor resolvido.
 * @returns {boolean} Verdadeiro se o valor é um dicionário.
 */
function ehDicionario(valor) {
    return (valor !== null &&
        typeof valor === 'object' &&
        !Array.isArray(valor) &&
        valor.constructor === Object);
}
/**
 * Converte um dicionário em um vetor de pares (chave, valor). Cada par é uma
 * `Dupla`, a tupla de tamanho fixo da sintaxe `[(...)]`, de modo que pode ser
 * indexada (`par[0]`). Textos são escritos entre aspas, como em `("a", 1)`.
 * @param {Record<string, unknown>} dicionario O dicionário.
 * @param {number} hashArquivo O hash do arquivo, para os construtos criados.
 * @param {number} linha A linha, para os construtos criados.
 * @returns {Dupla[]} Os pares do dicionário.
 */
function paresDoDicionario(dicionario, hashArquivo, linha) {
    const tipoElemento = (elemento) => typeof elemento === 'string' ? 'texto' : 'qualquer';
    return Object.entries(dicionario).map(([chave, valor]) => new construtos_1.Dupla(new construtos_1.Literal(hashArquivo, linha, chave, 'texto'), new construtos_1.Literal(hashArquivo, linha, valor, tipoElemento(valor))));
}
/**
 * Obtém os dois primeiros elementos de um par, seja ele uma `Dupla`,
 * uma tupla (`TuplaN`) ou um vetor, para desestruturação em
 * `para cada {chave, valor} em ...`. Elementos envoltos em `Literal`
 * são desembrulhados.
 * @param {unknown} par O par.
 * @returns {[unknown, unknown]} Os dois elementos.
 */
function elementosDoPar(par) {
    const desembrulhar = (elemento) => elemento instanceof construtos_1.Literal ? elemento.valor : elemento;
    if (par instanceof construtos_1.Dupla) {
        return [desembrulhar(par.primeiro), desembrulhar(par.segundo)];
    }
    if (par instanceof construtos_1.TuplaN) {
        return [desembrulhar(par.elementos[0]), desembrulhar(par.elementos[1])];
    }
    if (Array.isArray(par)) {
        return [par[0], par[1]];
    }
    return [undefined, undefined];
}

},{"../construtos":42}],102:[function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
__exportStar(require("./lexador-calango"), exports);
__exportStar(require("./lexador-egua-classico"), exports);
__exportStar(require("./lexador-pitugues"), exports);
__exportStar(require("./lexador-guarani"), exports);
__exportStar(require("./lexador-portugol-ipt"), exports);
__exportStar(require("./lexador-prisma"), exports);
__exportStar(require("./lexador-tenda"), exports);

},{"./lexador-calango":103,"./lexador-egua-classico":104,"./lexador-guarani":105,"./lexador-pitugues":106,"./lexador-portugol-ipt":107,"./lexador-prisma":108,"./lexador-tenda":109}],103:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LexadorCalango = void 0;
const simbolo_1 = require("../simbolo");
const calango_1 = __importDefault(require("./palavras-reservadas/calango"));
const calango_2 = __importDefault(require("../../tipos-de-simbolos/calango"));
class LexadorCalango {
    eDigito(caractere) {
        return caractere >= '0' && caractere <= '9';
    }
    eAlfabeto(caractere) {
        const acentuacoes = [
            'á',
            'Á',
            'ã',
            'Ã',
            'â',
            'Â',
            'à',
            'À',
            'é',
            'É',
            'ê',
            'Ê',
            'í',
            'Í',
            'ó',
            'Ó',
            'õ',
            'Õ',
            'ô',
            'Ô',
            'ú',
            'Ú',
            'ç',
            'Ç',
            '_',
        ];
        return ((caractere >= 'a' && caractere <= 'z') ||
            (caractere >= 'A' && caractere <= 'Z') ||
            acentuacoes.includes(caractere));
    }
    eAlfabetoOuDigito(caractere) {
        return this.eDigito(caractere) || this.eAlfabeto(caractere);
    }
    eFinalDoCodigo() {
        if (this.linha > this.codigo.length - 1)
            return true;
        return (this.linha == this.codigo.length - 1 &&
            this.codigo[this.codigo.length - 1].length <= this.atual);
    }
    eUltimaLinha() {
        return this.linha >= this.codigo.length - 1;
    }
    eFinalDaLinha() {
        return this.atual >= this.codigo[this.linha].length;
    }
    avancar() {
        this.atual += 1;
        if (this.eFinalDaLinha() && !this.eUltimaLinha()) {
            this.linha++;
            this.atual = 0;
            // this.logicaEmLinhaIniciada = false;
        }
    }
    adicionarSimbolo(tipo, literal) {
        const texto = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        const comprimento = Math.max(texto.length, 1);
        const colunaInicio = this.inicioSimbolo + 1;
        const colunaFim = this.inicioSimbolo + comprimento;
        this.simbolos.push(new simbolo_1.Simbolo(tipo, texto, literal, this.linha, -1, colunaInicio, colunaFim));
    }
    simboloAtual() {
        if (this.eFinalDaLinha())
            return '\0';
        if (this.linha > this.codigo.length - 1)
            return '\0';
        return this.codigo[this.linha].charAt(this.atual);
    }
    proximoSimbolo() {
        if (this.atual + 1 >= this.codigo[this.linha].length)
            return '\0';
        return this.codigo[this.linha].charAt(this.atual + 1);
    }
    simboloAnterior() {
        return this.codigo[this.linha].charAt(this.atual - 1);
    }
    analisarTexto(delimitador) {
        const linhaPrimeiroCaracter = this.linha;
        while (this.simboloAtual() !== delimitador && !this.eFinalDoCodigo()) {
            this.avancar();
        }
        if (this.eFinalDoCodigo()) {
            this.erros.push({
                linha: this.linha + 1,
                caractere: this.simboloAnterior(),
                mensagem: 'Texto não finalizado.',
            });
            return;
        }
        const textoCompleto = this.codigo[this.linha].substring(this.inicioSimbolo + 1, this.atual);
        this.simbolos.push(new simbolo_1.Simbolo(calango_2.default.TEXTO, textoCompleto, textoCompleto, linhaPrimeiroCaracter + 1, this.hashArquivo));
    }
    analisarCaracter() {
        const linhaPrimeiroCaracter = this.linha;
        // Restringe leitura à linha atual (como analisarNumero), evitando
        // que avancar() mude this.linha e corrompa o cálculo do substring.
        while (this.simboloAtual() !== "'" &&
            this.linha === linhaPrimeiroCaracter &&
            !this.eFinalDoCodigo()) {
            this.avancar();
        }
        if (this.linha !== linhaPrimeiroCaracter || this.eFinalDoCodigo()) {
            this.erros.push({
                linha: linhaPrimeiroCaracter + 1,
                caractere: this.simboloAnterior(),
                mensagem: 'Caractere não finalizado.',
            });
            return;
        }
        const valorCaracter = this.codigo[linhaPrimeiroCaracter].substring(this.inicioSimbolo + 1, this.atual);
        this.simbolos.push(new simbolo_1.Simbolo(calango_2.default.LITERAL_CARACTER, valorCaracter, valorCaracter, linhaPrimeiroCaracter + 1, this.hashArquivo));
    }
    analisarNumero() {
        const linhaPrimeiroDigito = this.linha;
        while (this.eDigito(this.simboloAtual()) && this.linha === linhaPrimeiroDigito) {
            this.avancar();
        }
        if (this.simboloAtual() == '.' && this.eDigito(this.proximoSimbolo())) {
            this.avancar();
            while (this.eDigito(this.simboloAtual())) {
                this.avancar();
            }
        }
        let numeroCompleto;
        if (linhaPrimeiroDigito < this.linha) {
            const linhaNumero = this.codigo[linhaPrimeiroDigito];
            numeroCompleto = linhaNumero.substring(this.inicioSimbolo, linhaNumero.length);
        }
        else {
            numeroCompleto = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        }
        this.simbolos.push(new simbolo_1.Simbolo(calango_2.default.NUMERO, numeroCompleto, parseFloat(numeroCompleto), linhaPrimeiroDigito + 1, this.hashArquivo));
    }
    identificarPalavraChave() {
        const linhaPrimeiroCaracter = this.linha;
        while (this.eAlfabetoOuDigito(this.simboloAtual()) &&
            this.linha === linhaPrimeiroCaracter) {
            this.avancar();
        }
        let textoPalavraChave;
        if (linhaPrimeiroCaracter < this.linha) {
            const linhaPalavraChave = this.codigo[linhaPrimeiroCaracter];
            textoPalavraChave = linhaPalavraChave.substring(this.inicioSimbolo, linhaPalavraChave.length);
        }
        else {
            textoPalavraChave = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        }
        const tipo = textoPalavraChave in calango_1.default
            ? calango_1.default[textoPalavraChave]
            : calango_2.default.IDENTIFICADOR;
        this.simbolos.push(new simbolo_1.Simbolo(tipo, textoPalavraChave, null, linhaPrimeiroCaracter + 1, this.hashArquivo));
    }
    analisarToken() {
        const caractere = this.simboloAtual();
        switch (caractere) {
            case ' ':
            case '\t':
            case '\0':
                this.avancar();
                break;
            case '\r':
            case '\n':
                this.adicionarSimbolo(calango_2.default.QUEBRA_LINHA); // Quebra de linha adicionada para identificar o início do código
                this.avancar();
                break;
            case ';': // Calango exige o ponto e vírgula para indicar final do código
                this.adicionarSimbolo(calango_2.default.PONTO_E_VIRGULA);
                this.avancar();
                break;
            case '"':
                this.avancar();
                this.analisarTexto('"');
                this.avancar();
                break;
            case "'":
                this.avancar();
                this.analisarCaracter();
                this.avancar();
                break;
            case ':':
                this.adicionarSimbolo(calango_2.default.DOIS_PONTOS);
                this.avancar();
                break;
            case '[':
                this.adicionarSimbolo(calango_2.default.COLCHETE_ESQUERDO);
                this.avancar();
                break;
            case ']':
                this.adicionarSimbolo(calango_2.default.COLCHETE_DIREITO);
                this.avancar();
                break;
            case '(':
                this.adicionarSimbolo(calango_2.default.PARENTESE_ESQUERDO);
                this.avancar();
                break;
            case ')':
                this.adicionarSimbolo(calango_2.default.PARENTESE_DIREITO);
                this.avancar();
                break;
            case ',':
                this.adicionarSimbolo(calango_2.default.VIRGULA);
                this.avancar();
                break;
            case '+':
                this.adicionarSimbolo(calango_2.default.ADICAO);
                this.avancar();
                break;
            case '-':
                this.adicionarSimbolo(calango_2.default.SUBTRACAO);
                this.avancar();
                break;
            case '*':
                this.adicionarSimbolo(calango_2.default.MULTIPLICACAO);
                this.avancar();
                break;
            case '/':
                if (this.proximoSimbolo() === '/') {
                    // Comentário de linha: consumir até ao fim da linha sem emitir símbolo.
                    // Guardamos o número da linha para parar quando avancar() mudar para a próxima.
                    const linhaComentario = this.linha;
                    while (this.linha === linhaComentario && !this.eFinalDoCodigo()) {
                        this.avancar();
                    }
                }
                else {
                    this.adicionarSimbolo(calango_2.default.DIVISAO);
                    this.avancar();
                }
                break;
            case '=':
                this.adicionarSimbolo(calango_2.default.IGUAL_ATRIBUICAO);
                this.avancar();
                break;
            case '>':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(calango_2.default.MAIOR_IGUAL, '>=');
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(calango_2.default.MAIOR);
                }
                break;
            case '<':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(calango_2.default.MENOR_IGUAL, '<=');
                    this.avancar();
                }
                else if (this.simboloAtual() === '>') {
                    this.adicionarSimbolo(calango_2.default.DIFERENTE, '<>');
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(calango_2.default.MENOR);
                }
                break;
            case '%':
                this.adicionarSimbolo(calango_2.default.MODULO);
                this.avancar();
                break;
            case '^':
                this.adicionarSimbolo(calango_2.default.EXPONENCIACAO);
                this.avancar();
                break;
            default:
                if (this.eDigito(caractere))
                    this.analisarNumero();
                else if (this.eAlfabeto(caractere))
                    this.identificarPalavraChave();
                else {
                    this.erros.push({
                        linha: this.linha + 1,
                        caractere: caractere,
                        mensagem: 'Caractere inesperado.',
                    });
                    this.avancar();
                }
        }
    }
    mapear(codigo, hashArquivo) {
        this.simbolos = [];
        this.erros = [];
        this.inicioSimbolo = 0;
        this.atual = 0;
        this.linha = 0;
        this.codigo = codigo || [''];
        this.hashArquivo = hashArquivo;
        while (!this.eFinalDoCodigo()) {
            this.inicioSimbolo = this.atual;
            this.analisarToken();
        }
        return {
            simbolos: this.simbolos,
            erros: this.erros,
        };
    }
}
exports.LexadorCalango = LexadorCalango;

},{"../../tipos-de-simbolos/calango":127,"../simbolo":123,"./palavras-reservadas/calango":110}],104:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LexadorEguaClassico = void 0;
const simbolo_1 = require("../simbolo");
const egua_classico_1 = require("./palavras-reservadas/egua-classico");
const egua_classico_2 = __importDefault(require("../../tipos-de-simbolos/egua-classico"));
/**
 * O Lexador é responsável por transformar o código em uma coleção de tokens de linguagem.
 * Cada token de linguagem é representado por um tipo, um lexema e informações da linha de código em que foi expresso.
 * Também é responsável por mapear as palavras reservadas da linguagem, que não podem ser usadas por outras
 * estruturas, tais como nomes de variáveis, funções, literais, classes e assim por diante.
 *
 * Este Lexador implementa o mesmo mecanismo de lexação da linguagem Égua.
 * https://github.com/eguatech/egua/blob/master/src/lexer.js
 */
class LexadorEguaClassico {
    constructor(codigo) {
        this.codigo = codigo;
        this.simbolos = [];
        this.erros = [];
        this.inicioSimbolo = 0;
        this.atual = 0;
        this.linha = 1;
    }
    eDigito(caractere) {
        return caractere >= '0' && caractere <= '9';
    }
    eAlfabeto(caractere) {
        const acentuacoes = [
            'á',
            'Á',
            'ã',
            'Ã',
            'â',
            'Â',
            'à',
            'À',
            'é',
            'É',
            'ê',
            'Ê',
            'í',
            'Í',
            'ó',
            'Ó',
            'õ',
            'Õ',
            'ô',
            'Ô',
            'ú',
            'Ú',
            'ç',
            'Ç',
            '_',
        ];
        return ((caractere >= 'a' && caractere <= 'z') ||
            (caractere >= 'A' && caractere <= 'Z') ||
            acentuacoes.includes(caractere));
    }
    eAlfabetoOuDigito(caractere) {
        return this.eDigito(caractere) || this.eAlfabeto(caractere);
    }
    eFinalDoCodigo() {
        return this.atual >= this.codigo.length;
    }
    avancar() {
        this.atual += 1;
        return this.codigo[this.atual - 1];
    }
    adicionarSimbolo(tipo, literal = null) {
        const texto = this.codigo.substring(this.inicioSimbolo, this.atual);
        const comprimento = Math.max(texto.length, 1);
        const colunaInicio = this.inicioSimbolo + 1;
        const colunaFim = this.inicioSimbolo + comprimento;
        this.simbolos.push(new simbolo_1.Simbolo(tipo, texto, literal, this.linha, -1, colunaInicio, colunaFim));
    }
    proximoIgualA(esperado) {
        if (this.eFinalDoCodigo()) {
            return false;
        }
        if (this.codigo[this.atual] !== esperado) {
            return false;
        }
        this.atual += 1;
        return true;
    }
    simboloAtual() {
        if (this.eFinalDoCodigo())
            return '\0';
        return this.codigo.charAt(this.atual);
    }
    proximoSimbolo() {
        if (this.atual + 1 >= this.codigo.length)
            return '\0';
        return this.codigo.charAt(this.atual + 1);
    }
    simboloAnterior() {
        return this.codigo.charAt(this.atual - 1);
    }
    analisarTexto(texto = '"') {
        while (this.simboloAtual() !== texto && !this.eFinalDoCodigo()) {
            if (this.simboloAtual() === '\n')
                this.linha = +1;
            this.avancar();
        }
        if (this.eFinalDoCodigo()) {
            this.erros.push({
                linha: this.linha,
                caractere: this.simboloAnterior(),
                mensagem: 'Texto não finalizado.',
            });
            return;
        }
        this.avancar();
        const valor = this.codigo.substring(this.inicioSimbolo + 1, this.atual - 1);
        this.adicionarSimbolo(egua_classico_2.default.TEXTO, valor);
    }
    analisarNumero() {
        while (this.eDigito(this.simboloAtual())) {
            this.avancar();
        }
        if (this.simboloAtual() == '.' && this.eDigito(this.proximoSimbolo())) {
            this.avancar();
            while (this.eDigito(this.simboloAtual())) {
                this.avancar();
            }
        }
        const numeroCompleto = this.codigo.substring(this.inicioSimbolo, this.atual);
        this.adicionarSimbolo(egua_classico_2.default.NUMERO, parseFloat(numeroCompleto));
    }
    identificarPalavraChave() {
        while (this.eAlfabetoOuDigito(this.simboloAtual())) {
            this.avancar();
        }
        const codigo = this.codigo.substring(this.inicioSimbolo, this.atual);
        const tipo = codigo in egua_classico_1.palavrasReservadas
            ? egua_classico_1.palavrasReservadas[codigo]
            : egua_classico_2.default.IDENTIFICADOR;
        this.adicionarSimbolo(tipo);
    }
    analisarToken() {
        const caractere = this.avancar();
        switch (caractere) {
            case '[':
                this.adicionarSimbolo(egua_classico_2.default.COLCHETE_ESQUERDO);
                break;
            case ']':
                this.adicionarSimbolo(egua_classico_2.default.COLCHETE_DIREITO);
                break;
            case '(':
                this.adicionarSimbolo(egua_classico_2.default.PARENTESE_ESQUERDO);
                break;
            case ')':
                this.adicionarSimbolo(egua_classico_2.default.PARENTESE_DIREITO);
                break;
            case '{':
                this.adicionarSimbolo(egua_classico_2.default.CHAVE_ESQUERDA);
                break;
            case '}':
                this.adicionarSimbolo(egua_classico_2.default.CHAVE_DIREITA);
                break;
            case ',':
                this.adicionarSimbolo(egua_classico_2.default.VIRGULA);
                break;
            case '.':
                this.adicionarSimbolo(egua_classico_2.default.PONTO);
                break;
            case '-':
                this.adicionarSimbolo(egua_classico_2.default.SUBTRACAO);
                break;
            case '+':
                this.adicionarSimbolo(egua_classico_2.default.ADICAO);
                break;
            case ':':
                this.adicionarSimbolo(egua_classico_2.default.DOIS_PONTOS);
                break;
            case ';':
                this.adicionarSimbolo(egua_classico_2.default.PONTO_E_VIRGULA);
                break;
            case '%':
                this.adicionarSimbolo(egua_classico_2.default.MODULO);
                break;
            case '*':
                if (this.simboloAtual() === '*') {
                    this.avancar();
                    this.adicionarSimbolo(egua_classico_2.default.EXPONENCIACAO);
                    break;
                }
                this.adicionarSimbolo(egua_classico_2.default.MULTIPLICACAO);
                break;
            case '!':
                this.adicionarSimbolo(this.proximoIgualA('=') ? egua_classico_2.default.DIFERENTE : egua_classico_2.default.NEGACAO);
                break;
            case '=':
                this.adicionarSimbolo(this.proximoIgualA('=') ? egua_classico_2.default.IGUAL_IGUAL : egua_classico_2.default.IGUAL);
                break;
            case '&':
                this.adicionarSimbolo(egua_classico_2.default.BIT_AND);
                break;
            case '~':
                this.adicionarSimbolo(egua_classico_2.default.BIT_NOT);
                break;
            case '|':
                this.adicionarSimbolo(egua_classico_2.default.BIT_OR);
                break;
            case '^':
                this.adicionarSimbolo(egua_classico_2.default.BIT_XOR);
                break;
            case '<':
                if (this.proximoIgualA('=')) {
                    this.adicionarSimbolo(egua_classico_2.default.MENOR_IGUAL);
                }
                else if (this.proximoIgualA('<')) {
                    this.adicionarSimbolo(egua_classico_2.default.MENOR_MENOR);
                }
                else {
                    this.adicionarSimbolo(egua_classico_2.default.MENOR);
                }
                break;
            case '>':
                if (this.proximoIgualA('=')) {
                    this.adicionarSimbolo(egua_classico_2.default.MAIOR_IGUAL);
                }
                else if (this.proximoIgualA('>')) {
                    this.adicionarSimbolo(egua_classico_2.default.MAIOR_MAIOR);
                }
                else {
                    this.adicionarSimbolo(egua_classico_2.default.MAIOR);
                }
                break;
            case '/':
                if (this.proximoIgualA('/')) {
                    while (this.simboloAtual() != '\n' && !this.eFinalDoCodigo())
                        this.avancar();
                }
                else {
                    this.adicionarSimbolo(egua_classico_2.default.DIVISAO);
                }
                break;
            // Esta sessão ignora espaços em branco na tokenização
            case ' ':
            case '\0':
            case '\r':
            case '\t':
                break;
            // tentativa de pulhar linha com \n que ainda não funciona
            case '\n':
                this.linha += 1;
                break;
            case '"':
                this.analisarTexto('"');
                break;
            case "'":
                this.analisarTexto("'");
                break;
            default:
                if (this.eDigito(caractere))
                    this.analisarNumero();
                else if (this.eAlfabeto(caractere))
                    this.identificarPalavraChave();
                else
                    this.erros.push({
                        linha: this.linha,
                        caractere: caractere,
                        mensagem: 'Caractere inesperado.',
                    });
        }
    }
    mapear(codigo) {
        this.erros = [];
        this.simbolos = [];
        this.inicioSimbolo = 0;
        this.atual = 0;
        this.linha = 1;
        // Por enquanto, o Lexador de Égua Clássico vai ter uma linha só.
        this.codigo = codigo.join('\n') || '';
        while (!this.eFinalDoCodigo()) {
            this.inicioSimbolo = this.atual;
            this.analisarToken();
        }
        this.simbolos.push(new simbolo_1.Simbolo(egua_classico_2.default.EOF, '', null, this.linha, -1));
        return {
            simbolos: this.simbolos,
            erros: this.erros,
        };
    }
}
exports.LexadorEguaClassico = LexadorEguaClassico;

},{"../../tipos-de-simbolos/egua-classico":129,"../simbolo":123,"./palavras-reservadas/egua-classico":111}],105:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LexadorGuarani = void 0;
const lexador_base_1 = require("../lexador-base");
const guarani_1 = __importDefault(require("../../tipos-de-simbolos/guarani"));
const guarani_2 = require("./palavras-reservadas/guarani");
class LexadorGuarani extends lexador_base_1.LexadorBase {
    analisarTexto(delimitador) {
        while (this.simboloAtual() !== delimitador && !this.eFinalDoCodigo()) {
            this.avancar();
        }
        if (this.eFinalDoCodigo()) {
            this.erros.push({
                linha: this.linha + 1,
                caractere: this.simboloAnterior(),
                mensagem: "Texto noñemohu'ãiva.",
            });
            return;
        }
        const valor = this.codigo[this.linha].substring(this.inicioSimbolo + 1, this.atual);
        this.adicionarSimbolo(guarani_1.default.TEXTO, valor);
    }
    analisarNumero() {
        while (this.eDigito(this.simboloAtual())) {
            this.avancar();
        }
        if (this.simboloAtual() == '.' && this.eDigito(this.proximoSimbolo())) {
            this.avancar();
            while (this.eDigito(this.simboloAtual())) {
                this.avancar();
            }
        }
        const numeroCompleto = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        this.adicionarSimbolo(guarani_1.default.NUMERO, parseFloat(numeroCompleto));
    }
    identificarPalavraChave() {
        while (this.eAlfabetoOuDigito(this.simboloAtual())) {
            this.avancar();
        }
        const codigo = this.codigo[this.linha]
            .substring(this.inicioSimbolo, this.atual)
            .toLowerCase();
        const tipo = codigo in guarani_2.palavrasReservadas
            ? guarani_2.palavrasReservadas[codigo]
            : guarani_1.default.IDENTIFICADOR;
        this.adicionarSimbolo(tipo);
    }
    analisarToken() {
        const caractere = this.simboloAtual();
        switch (caractere) {
            case '(':
                this.adicionarSimbolo(guarani_1.default.PARENTESE_ESQUERDO);
                this.avancar();
                break;
            case ')':
                this.adicionarSimbolo(guarani_1.default.PARENTESE_DIREITO);
                this.avancar();
                break;
            case '"':
                this.avancar();
                this.analisarTexto('"');
                this.avancar();
                break;
            case "'":
                this.avancar();
                this.analisarTexto("'");
                this.avancar();
                break;
            // Esta sessão ignora espaços em branco na tokenização.
            // Ponto-e-vírgula é opcional em Delégua, então pode apenas ser ignorado.
            case ' ':
            case '\0':
            case '\r':
            case '\t':
            case ';':
                this.avancar();
                break;
            default:
                if (this.eDigito(caractere))
                    this.analisarNumero();
                else if (this.eAlfabeto(caractere))
                    this.identificarPalavraChave();
                else {
                    this.erros.push({
                        linha: this.linha + 1,
                        caractere: caractere,
                        mensagem: 'Caractere inesperado.',
                    });
                    this.avancar();
                }
        }
    }
    mapear(codigo, hashArquivo) {
        this.erros = [];
        this.simbolos = [];
        this.inicioSimbolo = 0;
        this.atual = 0;
        this.linha = 0;
        this.codigo = codigo || [''];
        this.hashArquivo = hashArquivo;
        for (let iterador = 0; iterador < this.codigo.length; iterador++) {
            this.codigo[iterador] += '\0';
        }
        while (!this.eFinalDoCodigo()) {
            this.inicioSimbolo = this.atual;
            this.analisarToken();
        }
        return {
            simbolos: this.simbolos,
            erros: this.erros,
        };
    }
}
exports.LexadorGuarani = LexadorGuarani;

},{"../../tipos-de-simbolos/guarani":130,"../lexador-base":119,"./palavras-reservadas/guarani":112}],106:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LexadorPitugues = void 0;
const browser_process_hrtime_1 = __importDefault(require("browser-process-hrtime"));
const simbolo_1 = require("../simbolo");
const pitugues_1 = require("./palavras-reservadas/pitugues");
const pitugues_2 = __importDefault(require("../../tipos-de-simbolos/pitugues"));
/**
 * O Lexador é responsável por transformar o código em uma coleção de tokens de linguagem.
 * Cada token de linguagem é representado por um tipo, um lexema e informações da linha de código em que foi expresso.
 * Também é responsável por mapear as palavras reservadas da linguagem, que não podem ser usadas por outras
 * estruturas, tais como nomes de variáveis, funções, literais, classes e assim por diante.
 *
 * Este lexador é diferente dos demais, porque também produz uma estrutura de dados de pragmas, que explica,
 * por exemplo quantos espaços há na frente de cada linha. Assim como a linguagem Python, os blocos de
 * escopo são definidos pelo número de espaços à frente do código.
 */
class LexadorPitugues {
    constructor(performance = false) {
        this.performance = performance;
        this.simbolos = [];
        this.erros = [];
        this.localizacoes = {};
        this.inicioSimbolo = 0;
        this.atual = 0;
        this.linha = 0;
    }
    eDigito(caractere) {
        return caractere >= '0' && caractere <= '9';
    }
    eAlfabeto(caractere) {
        const acentuacoes = [
            'á',
            'Á',
            'ã',
            'Ã',
            'â',
            'Â',
            'à',
            'À',
            'é',
            'É',
            'ê',
            'Ê',
            'í',
            'Í',
            'ó',
            'Ó',
            'õ',
            'Õ',
            'ô',
            'Ô',
            'ú',
            'Ú',
            'ç',
            'Ç',
            '_',
        ];
        return ((caractere >= 'a' && caractere <= 'z') ||
            (caractere >= 'A' && caractere <= 'Z') ||
            acentuacoes.includes(caractere));
    }
    eAlfabetoOuDigito(caractere) {
        return this.eDigito(caractere) || this.eAlfabeto(caractere);
    }
    /**
     * Indica se o código está na última linha.
     * @returns Verdadeiro se contador de linhas está na última linha.
     *          Falso caso contrário.
     */
    eUltimaLinha() {
        return this.linha >= this.codigo.length - 1;
    }
    eFinalDaLinha() {
        return this.atual >= this.codigo[this.linha].length;
    }
    eFinalDoCodigo() {
        if (this.linha > this.codigo.length - 1)
            return true;
        return (this.linha == this.codigo.length - 1 &&
            this.codigo[this.codigo.length - 1].length <= this.atual);
    }
    avancar() {
        this.atual += 1;
        if (this.eFinalDaLinha() && !this.eUltimaLinha()) {
            this.linha++;
            this.atual = 0;
            this.analisarIndentacao();
        }
    }
    adicionarSimbolo(tipo, literal = null, linha = null) {
        const texto = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        const comprimento = Math.max(texto.length, 1);
        const colunaInicio = this.inicioSimbolo + 1;
        const colunaFim = this.inicioSimbolo + comprimento;
        this.simbolos.push(new simbolo_1.Simbolo(tipo, texto, literal, linha || this.linha + 1, this.hashArquivo, colunaInicio, colunaFim));
    }
    simboloAtual() {
        if (this.eFinalDaLinha())
            return '\0';
        if (this.linha > this.codigo.length - 1)
            return '\0';
        return this.codigo[this.linha].charAt(this.atual);
    }
    proximoSimbolo() {
        if (this.atual + 1 >= this.codigo[this.linha].length)
            return '\0';
        return this.codigo[this.linha].charAt(this.atual + 1);
    }
    simboloAnterior() {
        return this.codigo[this.linha].charAt(this.atual - 1);
    }
    analisarTextoMultilinha(delimitador) {
        const inicioLinha = this.linha;
        let contagemDelimitadores = 0;
        while (!this.eFinalDoCodigo() && contagemDelimitadores < 3) {
            this.avancar();
            if (this.simboloAtual() === delimitador) {
                contagemDelimitadores++;
            }
            else {
                contagemDelimitadores = 0;
            }
        }
        if (contagemDelimitadores === 3) {
            const linhas = this.codigo.slice(inicioLinha, this.linha + 1);
            let conteudo = linhas.join('\n');
            // Remove delimitadores inicial e final
            const larguraDelimitadoresFim = delimitador.repeat(3);
            conteudo = conteudo.substring(conteudo.indexOf(larguraDelimitadoresFim) + 3);
            conteudo = conteudo.substring(0, conteudo.lastIndexOf(larguraDelimitadoresFim));
            this.simbolos.push(new simbolo_1.Simbolo(pitugues_2.default.TEXTO_MULTILINHAS, conteudo, conteudo, inicioLinha + 1, this.hashArquivo));
            return;
        }
        this.erros.push({
            linha: this.linha + 1,
            caractere: this.simboloAnterior(),
            mensagem: 'Texto multilinha não finalizado.',
        });
    }
    analisarTexto(delimitador = '"', ehFString = false) {
        const linhaPrimeiroCaracter = this.linha;
        let valor = '';
        while (this.simboloAtual() !== delimitador && !this.eFinalDoCodigo()) {
            const caractereAtual = this.simboloAtual();
            if (caractereAtual === '\\') {
                this.avancar();
                const proximoCaractere = this.simboloAtual();
                switch (proximoCaractere) {
                    case 'r':
                        valor += '\r';
                        break;
                    case 'b':
                        valor += '\b';
                        break;
                    case 'n':
                        valor += '\n';
                        break;
                    case 't':
                        valor += '\t';
                        break;
                    case "'":
                        valor += "'";
                        break;
                    case '"':
                        valor += '"';
                        break;
                    case '\\':
                        valor += '\\';
                        break;
                    default:
                        valor += '\\' + proximoCaractere;
                        break;
                }
            }
            else {
                valor += caractereAtual;
            }
            this.avancar();
        }
        if (this.eFinalDoCodigo()) {
            this.erros.push({
                linha: this.linha + 1,
                caractere: this.simboloAnterior(),
                mensagem: 'Texto não finalizado.',
            });
            return;
        }
        const deslocamento = ehFString ? 2 : 1;
        const textoCompleto = this.codigo[this.linha].substring(this.inicioSimbolo + deslocamento, this.atual);
        if (textoCompleto.length === 0 &&
            !this.eFinalDoCodigo() &&
            this.codigo[this.linha].charAt(this.atual + 1) === delimitador) {
            this.avancar(); // Avança para o próximo delimitador
            this.analisarTextoMultilinha(delimitador);
            return;
        }
        const tipoSimbolo = ehFString ? pitugues_2.default.INTERPOLACAO : pitugues_2.default.TEXTO;
        this.simbolos.push(new simbolo_1.Simbolo(tipoSimbolo, textoCompleto, valor, linhaPrimeiroCaracter + 1, this.hashArquivo));
    }
    analisarNumero() {
        const linhaInicial = this.linha;
        while (this.linha === linhaInicial && this.eDigito(this.simboloAtual()))
            this.avancar();
        const temPonto = this.simboloAtual() === '.';
        const proximoEhDigito = this.eDigito(this.proximoSimbolo());
        if (this.linha === linhaInicial && temPonto && proximoEhDigito) {
            this.avancar();
            while (this.linha === linhaInicial && this.eDigito(this.simboloAtual()))
                this.avancar();
        }
        let numeroCompleto;
        if (linhaInicial < this.linha) {
            numeroCompleto = this.codigo[linhaInicial].substring(this.inicioSimbolo, this.codigo[linhaInicial].length);
        }
        else {
            numeroCompleto = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        }
        this.simbolos.push(new simbolo_1.Simbolo(pitugues_2.default.NUMERO, numeroCompleto, parseFloat(numeroCompleto), linhaInicial + 1, this.hashArquivo));
    }
    identificarPalavraChave() {
        const linhaPrimeiroCaracter = this.linha;
        while (this.eAlfabetoOuDigito(this.simboloAtual()) &&
            this.linha === linhaPrimeiroCaracter) {
            this.avancar();
        }
        let textoPalavraChave;
        if (linhaPrimeiroCaracter < this.linha) {
            const linhaPalavraChave = this.codigo[linhaPrimeiroCaracter];
            textoPalavraChave = linhaPalavraChave.substring(this.inicioSimbolo, linhaPalavraChave.length);
        }
        else {
            textoPalavraChave = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        }
        const tipo = textoPalavraChave in pitugues_1.palavrasReservadasPitugues
            ? pitugues_1.palavrasReservadasPitugues[textoPalavraChave]
            : pitugues_2.default.IDENTIFICADOR;
        this.simbolos.push(new simbolo_1.Simbolo(tipo, textoPalavraChave, null, linhaPrimeiroCaracter + 1, this.hashArquivo));
    }
    analisarIndentacao() {
        let espacos = 0;
        while (['\t', ' '].includes(this.simboloAtual()) && !this.eFinalDoCodigo()) {
            espacos++;
            this.avancar();
        }
        this.localizacoes[this.linha + 1] = {
            linha: this.linha + 1,
            espacosIndentacao: espacos,
        };
    }
    comentarioUmaLinha() {
        this.avancar();
        const linhaAtual = this.linha;
        let ultimoAtual = this.atual;
        while (linhaAtual === this.linha && !this.eFinalDoCodigo()) {
            ultimoAtual = this.atual;
            this.avancar();
        }
        const conteudo = this.codigo[linhaAtual].substring(this.inicioSimbolo + 2, ultimoAtual + 1);
        this.adicionarSimbolo(pitugues_2.default.COMENTARIO, conteudo.trim(), linhaAtual + 1);
    }
    avancarParaProximaLinha() {
        this.linha++;
        this.atual = 0;
        this.analisarIndentacao();
    }
    analisarToken() {
        const caractere = this.simboloAtual();
        switch (caractere) {
            case ' ':
            case '\t':
            case '\r':
            case '\n':
            case '\0':
                this.avancar();
                break;
            case ';':
                this.adicionarSimbolo(pitugues_2.default.PONTO_E_VIRGULA);
                this.avancar();
                break;
            case '@':
                this.adicionarSimbolo(pitugues_2.default.ARROBA);
                this.avancar();
                break;
            case '=':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(pitugues_2.default.IGUAL_IGUAL);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(pitugues_2.default.IGUAL);
                }
                break;
            case '#':
                this.comentarioUmaLinha();
                break;
            case '[':
                this.adicionarSimbolo(pitugues_2.default.COLCHETE_ESQUERDO);
                this.avancar();
                break;
            case ']':
                this.adicionarSimbolo(pitugues_2.default.COLCHETE_DIREITO);
                this.avancar();
                break;
            case '(':
                this.adicionarSimbolo(pitugues_2.default.PARENTESE_ESQUERDO);
                this.avancar();
                break;
            case ')':
                this.adicionarSimbolo(pitugues_2.default.PARENTESE_DIREITO);
                this.avancar();
                break;
            case '{':
                this.adicionarSimbolo(pitugues_2.default.CHAVE_ESQUERDA);
                this.avancar();
                break;
            case '}':
                this.adicionarSimbolo(pitugues_2.default.CHAVE_DIREITA);
                this.avancar();
                break;
            case ',':
                this.adicionarSimbolo(pitugues_2.default.VIRGULA);
                this.avancar();
                break;
            case '.':
                if (this.eDigito(this.proximoSimbolo())) {
                    this.analisarNumero();
                }
                else {
                    this.adicionarSimbolo(pitugues_2.default.PONTO);
                    this.avancar();
                }
                break;
            case '-':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(pitugues_2.default.MENOS_IGUAL);
                    this.avancar();
                }
                else if (this.simboloAtual() === '>') {
                    this.adicionarSimbolo(pitugues_2.default.SETA);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(pitugues_2.default.SUBTRACAO);
                }
                break;
            case '+':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(pitugues_2.default.MAIS_IGUAL);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(pitugues_2.default.ADICAO);
                }
                break;
            case '/':
                this.avancar();
                switch (this.simboloAtual()) {
                    case '/':
                        this.adicionarSimbolo(pitugues_2.default.DIVISAO_INTEIRA);
                        this.avancar();
                        break;
                    case '=':
                        this.adicionarSimbolo(pitugues_2.default.DIVISAO_IGUAL);
                        this.avancar();
                        break;
                    default:
                        this.adicionarSimbolo(pitugues_2.default.DIVISAO);
                        break;
                }
                break;
            case ':':
                if (this.proximoSimbolo() === '=') {
                    this.avancar(); // consome ':'
                    this.avancar(); // consome '='
                    this.adicionarSimbolo(pitugues_2.default.MORSA);
                }
                else {
                    this.adicionarSimbolo(pitugues_2.default.DOIS_PONTOS);
                    this.avancar();
                }
                break;
            case '%':
                this.adicionarSimbolo(pitugues_2.default.MODULO);
                this.avancar();
                break;
            case '*':
                this.inicioSimbolo = this.atual;
                const terminaLinha = this.atual + 1 >= this.codigo[this.linha].length;
                if (terminaLinha) {
                    this.atual += 1;
                    this.adicionarSimbolo(pitugues_2.default.MULTIPLICACAO);
                    if (!this.eUltimaLinha()) {
                        this.linha += 1;
                        this.atual = 0;
                        this.analisarIndentacao();
                    }
                    break;
                }
                this.avancar();
                if (this.simboloAtual() === '*') {
                    this.avancar();
                    this.adicionarSimbolo(pitugues_2.default.EXPONENCIACAO);
                }
                else if (this.simboloAtual() === '=') {
                    this.avancar();
                    this.adicionarSimbolo(pitugues_2.default.MULTIPLICACAO_IGUAL);
                }
                else {
                    this.adicionarSimbolo(pitugues_2.default.MULTIPLICACAO);
                }
                break;
            case '?':
                this.adicionarSimbolo(pitugues_2.default.INTERROGACAO);
                this.avancar();
                break;
            case '!':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(pitugues_2.default.DIFERENTE, '!=');
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(pitugues_2.default.NEGACAO);
                }
                break;
            case '&':
                this.adicionarSimbolo(pitugues_2.default.BIT_AND);
                this.avancar();
                break;
            case '~':
                if (this.proximoSimbolo() === '>') {
                    this.avancar();
                    this.avancar();
                    this.adicionarSimbolo(pitugues_2.default.BOTE);
                }
                else {
                    this.adicionarSimbolo(pitugues_2.default.BIT_NOT);
                    this.avancar();
                }
                break;
            case '|':
                this.adicionarSimbolo(pitugues_2.default.BIT_OR);
                this.avancar();
                break;
            case '^':
                this.adicionarSimbolo(pitugues_2.default.BIT_XOR);
                this.avancar();
                break;
            case '<':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(pitugues_2.default.MENOR_IGUAL);
                    this.avancar();
                }
                else if (this.simboloAtual() === '<') {
                    this.adicionarSimbolo(pitugues_2.default.MENOR_MENOR);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(pitugues_2.default.MENOR);
                }
                break;
            case '>':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(pitugues_2.default.MAIOR_IGUAL);
                    this.avancar();
                }
                else if (this.simboloAtual() === '>') {
                    this.adicionarSimbolo(pitugues_2.default.MAIOR_MAIOR);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(pitugues_2.default.MAIOR);
                }
                break;
            case 'f':
            case 'F':
                const proximoChar = this.proximoSimbolo();
                if (proximoChar == '"' || proximoChar == "'") {
                    this.avancar(); // consome o 'f'
                    const delimitador = this.simboloAtual();
                    this.avancar(); // consome a aspa inicial
                    // avisa que é F-STRING
                    this.analisarTexto(delimitador, true);
                    this.avancar(); // Consome a aspa final
                    break;
                }
                // Se não tiver aspa depois, é uma palavra comum (ex: "faca", "f")
                this.identificarPalavraChave();
                break;
            case '"':
                this.avancar();
                this.analisarTexto('"');
                this.avancar();
                break;
            case "'":
                this.avancar();
                this.analisarTexto("'");
                this.avancar();
                break;
            default:
                if (this.eDigito(caractere))
                    this.analisarNumero();
                else if (this.eAlfabeto(caractere))
                    this.identificarPalavraChave();
                else {
                    this.erros.push({
                        linha: this.linha + 1,
                        caractere: caractere,
                        mensagem: 'Caractere inesperado.',
                    });
                    this.avancar();
                }
        }
    }
    mapear(codigo, hashArquivo) {
        const inicioMapeamento = (0, browser_process_hrtime_1.default)();
        this.simbolos = [];
        this.erros = [];
        this.localizacoes = {};
        this.inicioSimbolo = 0;
        this.atual = 0;
        this.linha = 0;
        this.codigo = codigo || [''];
        this.hashArquivo = hashArquivo;
        // Análise de indentação da primeira linha.
        this.analisarIndentacao();
        while (!this.eFinalDoCodigo()) {
            this.inicioSimbolo = this.atual;
            this.analisarToken();
        }
        if (this.performance) {
            const deltaMapeamento = (0, browser_process_hrtime_1.default)(inicioMapeamento);
            console.log(`[Lexador] Tempo para mapeamento: ${deltaMapeamento[0] * 1e9 + deltaMapeamento[1]}ns`);
        }
        return {
            simbolos: this.simbolos,
            erros: this.erros,
            pragmas: this.localizacoes,
        };
    }
}
exports.LexadorPitugues = LexadorPitugues;

},{"../../tipos-de-simbolos/pitugues":132,"../simbolo":123,"./palavras-reservadas/pitugues":113,"browser-process-hrtime":136}],107:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LexadorPortugolIpt = void 0;
const simbolo_1 = require("../simbolo");
const portugol_ipt_1 = require("./palavras-reservadas/portugol-ipt");
const portugol_ipt_2 = __importDefault(require("../../tipos-de-simbolos/portugol-ipt"));
class LexadorPortugolIpt {
    eDigito(caractere) {
        return caractere >= '0' && caractere <= '9';
    }
    eAlfabeto(caractere) {
        const acentuacoes = [
            'á',
            'Á',
            'ã',
            'Ã',
            'â',
            'Â',
            'à',
            'À',
            'é',
            'É',
            'ê',
            'Ê',
            'í',
            'Í',
            'ó',
            'Ó',
            'õ',
            'Õ',
            'ô',
            'Ô',
            'ú',
            'Ú',
            'ç',
            'Ç',
            '_',
        ];
        return ((caractere >= 'a' && caractere <= 'z') ||
            (caractere >= 'A' && caractere <= 'Z') ||
            acentuacoes.includes(caractere));
    }
    eAlfabetoOuDigito(caractere) {
        return this.eDigito(caractere) || this.eAlfabeto(caractere);
    }
    eFinalDoCodigo() {
        if (this.linha > this.codigo.length - 1)
            return true;
        return (this.linha == this.codigo.length - 1 &&
            this.codigo[this.codigo.length - 1].length <= this.atual);
    }
    /**
     * Indica se o código está na última linha.
     * @returns Verdadeiro se contador de linhas está na última linha.
     *          Falso caso contrário.
     */
    eUltimaLinha() {
        return this.linha >= this.codigo.length - 1;
    }
    avancar() {
        this.atual += 1;
        if (this.eFinalDaLinha() && !this.eUltimaLinha()) {
            this.linha++;
            this.atual = 0;
        }
    }
    adicionarSimbolo(tipo, literal) {
        const texto = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        // `lexema` deve sempre ser texto. Ver comentário equivalente em `LexadorBase.adicionarSimbolo`.
        const lexema = (typeof literal === 'string' && literal.length > 0) ? literal : texto;
        const comprimentoLexema = lexema.length;
        const comprimento = Math.max(comprimentoLexema, texto.length) || 1;
        const colunaInicio = this.inicioSimbolo + 1;
        const colunaFim = this.inicioSimbolo + comprimento;
        this.simbolos.push(new simbolo_1.Simbolo(tipo, lexema, literal, this.linha + 1, this.hashArquivo, colunaInicio, colunaFim));
    }
    eFinalDaLinha() {
        return this.atual >= this.codigo[this.linha].length;
    }
    simboloAtual() {
        if (this.eFinalDaLinha())
            return '\0';
        if (this.linha > this.codigo.length - 1)
            return '\0';
        return this.codigo[this.linha].charAt(this.atual);
    }
    proximoSimbolo() {
        if (this.atual + 1 >= this.codigo[this.linha].length)
            return '\0';
        return this.codigo[this.linha].charAt(this.atual + 1);
    }
    simboloAnterior() {
        return this.codigo[this.linha].charAt(this.atual - 1);
    }
    analisarTexto(delimitador) {
        const linhaPrimeiroCaracter = this.linha;
        while (this.simboloAtual() !== delimitador && !this.eFinalDoCodigo()) {
            this.avancar();
        }
        if (this.eFinalDoCodigo()) {
            this.erros.push({
                linha: this.linha + 1,
                caractere: this.simboloAnterior(),
                mensagem: 'Texto não finalizado.',
            });
            return;
        }
        const textoCompleto = this.codigo[this.linha].substring(this.inicioSimbolo + 1, this.atual);
        this.simbolos.push(new simbolo_1.Simbolo(portugol_ipt_2.default.TEXTO, textoCompleto, textoCompleto, linhaPrimeiroCaracter + 1, this.hashArquivo));
    }
    analisarNumero() {
        const linhaPrimeiroDigito = this.linha;
        while (this.eDigito(this.simboloAtual()) && this.linha === linhaPrimeiroDigito) {
            this.avancar();
        }
        if (this.simboloAtual() == '.' && this.eDigito(this.proximoSimbolo())) {
            this.avancar();
            while (this.eDigito(this.simboloAtual())) {
                this.avancar();
            }
        }
        let numeroCompleto;
        if (linhaPrimeiroDigito < this.linha) {
            const linhaNumero = this.codigo[linhaPrimeiroDigito];
            numeroCompleto = linhaNumero.substring(this.inicioSimbolo, linhaNumero.length);
        }
        else {
            numeroCompleto = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        }
        this.simbolos.push(new simbolo_1.Simbolo(portugol_ipt_2.default.INTEIRO, numeroCompleto, parseFloat(numeroCompleto), linhaPrimeiroDigito + 1, this.hashArquivo));
    }
    identificarPalavraChave() {
        const linhaPrimeiroCaracter = this.linha;
        while (this.eAlfabetoOuDigito(this.simboloAtual()) &&
            this.linha === linhaPrimeiroCaracter) {
            this.avancar();
        }
        let textoPalavraChave;
        if (linhaPrimeiroCaracter < this.linha) {
            const linhaPalavraChave = this.codigo[linhaPrimeiroCaracter];
            textoPalavraChave = linhaPalavraChave.substring(this.inicioSimbolo, linhaPalavraChave.length);
        }
        else {
            textoPalavraChave = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        }
        const palavrasReservadasNormalizadas = portugol_ipt_1.palavrasReservadas;
        const palavraNormalizada = textoPalavraChave.toLowerCase();
        let tipo = palavraNormalizada in palavrasReservadasNormalizadas
            ? palavrasReservadasNormalizadas[palavraNormalizada]
            : portugol_ipt_2.default.IDENTIFICADOR;
        // 'enquanto' sem 'faz' no final da linha é o fechamento de um faz...enquanto.
        if (tipo === portugol_ipt_2.default.ENQUANTO) {
            const linhaAtual = this.codigo[linhaPrimeiroCaracter].trim().toUpperCase();
            if (!linhaAtual.startsWith('FIM ') && !linhaAtual.endsWith('FAZ')) {
                tipo = portugol_ipt_2.default.FAZENQUANTO;
            }
        }
        this.simbolos.push(new simbolo_1.Simbolo(tipo, textoPalavraChave, null, linhaPrimeiroCaracter + 1, this.hashArquivo));
    }
    analisarToken() {
        const caractere = this.simboloAtual();
        switch (caractere) {
            case ';':
                // Ponto-e-vírgula não é exatamente tolerado em Portugol IPT,
                // mas toleramos para evitar erros desnecessários.
                this.avancar();
                break;
            case ' ':
            case '\t':
            case '\0':
                this.avancar();
                break;
            case '\r':
            case '\n':
                this.adicionarSimbolo(portugol_ipt_2.default.QUEBRA_LINHA);
                this.avancar();
                break;
            case '"':
                this.avancar();
                this.analisarTexto('"');
                this.avancar();
                break;
            case '+':
                this.adicionarSimbolo(portugol_ipt_2.default.ADICAO);
                this.avancar();
                break;
            case '-':
                this.adicionarSimbolo(portugol_ipt_2.default.SUBTRACAO);
                this.avancar();
                break;
            case '*':
                this.adicionarSimbolo(portugol_ipt_2.default.MULTIPLICACAO);
                this.avancar();
                break;
            case '/':
                this.adicionarSimbolo(portugol_ipt_2.default.DIVISAO);
                this.avancar();
                break;
            case '%':
                this.adicionarSimbolo(portugol_ipt_2.default.MODULO);
                this.avancar();
                break;
            case '^':
                this.adicionarSimbolo(portugol_ipt_2.default.EXPONENCIACAO);
                this.avancar();
                break;
            case '=':
                this.avancar();
                // Operador de diferença: =/=
                if (this.simboloAtual() === '/' && this.proximoSimbolo() === '=') {
                    this.avancar(); // consome '/'
                    this.avancar(); // consome '='
                    this.adicionarSimbolo(portugol_ipt_2.default.DIFERENTE);
                }
                else {
                    this.adicionarSimbolo(portugol_ipt_2.default.IGUAL);
                }
                break;
            case '<':
                this.avancar();
                switch (this.simboloAtual()) {
                    case '-':
                        this.adicionarSimbolo(portugol_ipt_2.default.SETA_ATRIBUICAO);
                        this.avancar();
                        break;
                    case '=':
                        this.adicionarSimbolo(portugol_ipt_2.default.MENOR_IGUAL);
                        this.avancar();
                        break;
                    default:
                        this.adicionarSimbolo(portugol_ipt_2.default.MENOR);
                        break;
                }
                break;
            case '>':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(portugol_ipt_2.default.MAIOR_IGUAL);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(portugol_ipt_2.default.MAIOR);
                }
                break;
            case '(':
                this.adicionarSimbolo(portugol_ipt_2.default.PARENTESE_ESQUERDO);
                this.avancar();
                break;
            case ')':
                this.adicionarSimbolo(portugol_ipt_2.default.PARENTESE_DIREITO);
                this.avancar();
                break;
            case '[':
                this.adicionarSimbolo(portugol_ipt_2.default.COLCHETE_ESQUERDO);
                this.avancar();
                break;
            case ']':
                this.adicionarSimbolo(portugol_ipt_2.default.COLCHETE_DIREITO);
                this.avancar();
                break;
            case ',':
                this.adicionarSimbolo(portugol_ipt_2.default.VIRGULA);
                this.avancar();
                break;
            case ':':
                this.adicionarSimbolo(portugol_ipt_2.default.DOIS_PONTOS);
                this.avancar();
                break;
            default:
                if (this.eDigito(caractere))
                    this.analisarNumero();
                else if (this.eAlfabeto(caractere))
                    this.identificarPalavraChave();
                else {
                    this.erros.push({
                        linha: this.linha + 1,
                        caractere: caractere,
                        mensagem: 'Caractere inesperado.',
                    });
                    this.avancar();
                }
        }
    }
    mapear(codigo, hashArquivo) {
        this.simbolos = [];
        this.erros = [];
        this.inicioSimbolo = 0;
        this.atual = 0;
        this.linha = 0;
        this.codigo = codigo || [''];
        this.hashArquivo = hashArquivo;
        for (let iterador = 0; iterador < this.codigo.length; iterador++) {
            this.codigo[iterador] += '\n';
        }
        while (!this.eFinalDoCodigo()) {
            this.inicioSimbolo = this.atual;
            this.analisarToken();
        }
        return {
            simbolos: this.simbolos,
            erros: this.erros,
        };
    }
}
exports.LexadorPortugolIpt = LexadorPortugolIpt;

},{"../../tipos-de-simbolos/portugol-ipt":133,"../simbolo":123,"./palavras-reservadas/portugol-ipt":114}],108:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LexadorPrisma = void 0;
const browser_process_hrtime_1 = __importDefault(require("browser-process-hrtime"));
const simbolo_1 = require("../simbolo");
const prisma_1 = require("./palavras-reservadas/prisma");
const prisma_2 = __importDefault(require("../../tipos-de-simbolos/prisma"));
/**
 * O Lexador é responsável por transformar o código em uma coleção de tokens de linguagem.
 * Cada token de linguagem é representado por um tipo, um lexema e informações da linha de código em que foi expresso.
 * Também é responsável por mapear as palavras reservadas da linguagem, que não podem ser usadas por outras
 * estruturas, tais como nomes de variáveis, funções, literais, classes e assim por diante.
 *
 * Este lexador é específico para o dialeto Prisma da linguagem Delégua.
 */
class LexadorPrisma {
    constructor(performance = false) {
        this.performance = performance;
        this.simbolos = [];
        this.erros = [];
        this.inicioSimbolo = 0;
        this.atual = 0;
        this.linha = 0;
    }
    eDigito(caractere) {
        return caractere >= '0' && caractere <= '9';
    }
    eAlfabeto(caractere) {
        const acentuacoes = [
            'á',
            'Á',
            'ã',
            'Ã',
            'â',
            'Â',
            'à',
            'À',
            'é',
            'É',
            'ê',
            'Ê',
            'í',
            'Í',
            'ó',
            'Ó',
            'õ',
            'Õ',
            'ô',
            'Ô',
            'ú',
            'Ú',
            'ç',
            'Ç',
            '_',
        ];
        return ((caractere >= 'a' && caractere <= 'z') ||
            (caractere >= 'A' && caractere <= 'Z') ||
            acentuacoes.includes(caractere));
    }
    eAlfabetoOuDigito(caractere) {
        return this.eDigito(caractere) || this.eAlfabeto(caractere);
    }
    /**
     * Indica se o código está na última linha.
     * @returns Verdadeiro se contador de linhas está na última linha.
     *          Falso caso contrário.
     */
    eUltimaLinha() {
        return this.linha >= this.codigo.length - 1;
    }
    eFinalDaLinha() {
        return this.atual >= this.codigo[this.linha].length;
    }
    eFinalDoCodigo() {
        return this.eUltimaLinha() && this.eFinalDaLinha();
    }
    simboloAtual() {
        if (this.eFinalDaLinha()) {
            if (this.eUltimaLinha()) {
                return '\0';
            }
            return '\n';
        }
        return this.codigo[this.linha].charAt(this.atual);
    }
    proximoSimbolo() {
        if (this.atual + 1 >= this.codigo[this.linha].length)
            return '\n';
        return this.codigo[this.linha].charAt(this.atual + 1);
    }
    simboloAnterior() {
        if (this.atual === 0)
            return '\0';
        return this.codigo[this.linha].charAt(this.atual - 1);
    }
    avancar() {
        if (this.eFinalDaLinha() && !this.eUltimaLinha()) {
            this.linha++;
            this.atual = 0;
        }
        else {
            this.atual++;
        }
    }
    adicionarSimbolo(tipo, literal = null) {
        const texto = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        const comprimento = Math.max(texto.length, 1);
        const colunaInicio = this.inicioSimbolo + 1;
        const colunaFim = this.inicioSimbolo + comprimento;
        this.simbolos.push(new simbolo_1.Simbolo(tipo, texto, literal, this.linha + 1, this.hashArquivo, colunaInicio, colunaFim));
    }
    analisarTexto(delimitador = '"') {
        const inicioTexto = this.linha;
        while (this.simboloAtual() !== delimitador && !this.eFinalDoCodigo()) {
            this.avancar();
        }
        if (this.eFinalDoCodigo()) {
            this.erros.push({
                linha: inicioTexto + 1,
                caractere: delimitador,
                mensagem: 'Texto não finalizado.',
            });
            return;
        }
        const valor = this.codigo[this.linha].substring(this.inicioSimbolo + 1, this.atual);
        this.adicionarSimbolo(prisma_2.default.TEXTO, valor);
        this.avancar();
    }
    lerTexto() {
        this.analisarTexto('"');
    }
    analisarNumero() {
        while (this.eDigito(this.simboloAtual())) {
            this.avancar();
        }
        if (this.simboloAtual() === '.' && this.eDigito(this.proximoSimbolo())) {
            this.avancar();
            while (this.eDigito(this.simboloAtual())) {
                this.avancar();
            }
        }
        const numero = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        this.adicionarSimbolo(prisma_2.default.NUMERO, Number(numero));
    }
    lerNumero() {
        this.analisarNumero();
    }
    identificarPalavraChave() {
        while (this.eAlfabetoOuDigito(this.simboloAtual())) {
            this.avancar();
        }
        const textoPalavraChave = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        const tipo = textoPalavraChave in prisma_1.palavrasReservadas
            ? prisma_1.palavrasReservadas[textoPalavraChave]
            : prisma_2.default.IDENTIFICADOR;
        this.simbolos.push(new simbolo_1.Simbolo(tipo, textoPalavraChave, null, this.linha + 1, this.hashArquivo));
    }
    analisarToken() {
        const caractere = this.simboloAtual();
        switch (caractere) {
            case ' ':
            case '\t':
            case '\r':
            case '\n':
                this.avancar();
                break;
            case '(':
                this.adicionarSimbolo(prisma_2.default.PARENTESE_ESQUERDO);
                this.avancar();
                break;
            case ')':
                this.adicionarSimbolo(prisma_2.default.PARENTESE_DIREITO);
                this.avancar();
                break;
            case '{':
                this.adicionarSimbolo(prisma_2.default.CHAVE_ESQUERDA);
                this.avancar();
                break;
            case '}':
                this.adicionarSimbolo(prisma_2.default.CHAVE_DIREITA);
                this.avancar();
                break;
            case '[':
                this.adicionarSimbolo(prisma_2.default.COLCHETE_ESQUERDO);
                this.avancar();
                break;
            case ']':
                this.adicionarSimbolo(prisma_2.default.COLCHETE_DIREITO);
                this.avancar();
                break;
            case ',':
                this.adicionarSimbolo(prisma_2.default.VIRGULA);
                this.avancar();
                break;
            case '.':
                this.avancar();
                if (this.simboloAtual() === '.') {
                    this.avancar();
                    this.adicionarSimbolo(prisma_2.default.CONCATENACAO);
                }
                else {
                    this.adicionarSimbolo(prisma_2.default.PONTO);
                }
                break;
            case '#':
                this.adicionarSimbolo(prisma_2.default.COMPRIMENTO);
                this.avancar();
                break;
            case ';':
                this.adicionarSimbolo(prisma_2.default.PONTO_E_VIRGULA);
                this.avancar();
                break;
            case ':':
                this.adicionarSimbolo(prisma_2.default.DOIS_PONTOS);
                this.avancar();
                break;
            case '?':
                this.adicionarSimbolo(prisma_2.default.INTERROGACAO);
                this.avancar();
                break;
            case '=':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(prisma_2.default.IGUAL_IGUAL);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(prisma_2.default.IGUAL);
                }
                break;
            case '!':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(prisma_2.default.DIFERENTE);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(prisma_2.default.NEGACAO);
                }
                break;
            case '<':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(prisma_2.default.MENOR_IGUAL);
                    this.avancar();
                }
                else if (this.simboloAtual() === '<') {
                    this.adicionarSimbolo(prisma_2.default.MENOR_MENOR);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(prisma_2.default.MENOR);
                }
                break;
            case '>':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(prisma_2.default.MAIOR_IGUAL);
                    this.avancar();
                }
                else if (this.simboloAtual() === '>') {
                    this.adicionarSimbolo(prisma_2.default.MAIOR_MAIOR);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(prisma_2.default.MAIOR);
                }
                break;
            case '+':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(prisma_2.default.MAIS_IGUAL);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(prisma_2.default.ADICAO);
                }
                break;
            case '-':
                this.avancar();
                if (this.simboloAtual() === '>') {
                    this.adicionarSimbolo(prisma_2.default.SETA);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(prisma_2.default.SUBTRACAO);
                }
                break;
            case '*':
                this.avancar();
                if (this.simboloAtual() === '*') {
                    this.adicionarSimbolo(prisma_2.default.EXPONENCIACAO);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(prisma_2.default.MULTIPLICACAO);
                }
                break;
            case '/':
                this.avancar();
                if (this.simboloAtual() === '/') {
                    // Comentário de linha — ignorar até o final da linha
                    this.atual = this.codigo[this.linha].length;
                }
                else if (this.simboloAtual() === '*') {
                    // Comentário de bloco
                    this.avancar();
                    while (!this.eFinalDoCodigo()) {
                        if (this.simboloAtual() === '*' && this.proximoSimbolo() === '/') {
                            this.avancar();
                            this.avancar();
                            break;
                        }
                        this.avancar();
                    }
                }
                else if (this.simboloAtual() === '.') {
                    // Divisão inteira: `5 /. 2` resulta em 2.
                    this.avancar();
                    this.adicionarSimbolo(prisma_2.default.DIVISAO_INTEIRA);
                }
                else {
                    this.adicionarSimbolo(prisma_2.default.DIVISAO);
                }
                break;
            case '%':
                this.adicionarSimbolo(prisma_2.default.MODULO);
                this.avancar();
                break;
            case '&':
                this.adicionarSimbolo(prisma_2.default.BIT_AND);
                this.avancar();
                break;
            case '|':
                this.adicionarSimbolo(prisma_2.default.BIT_OR);
                this.avancar();
                break;
            case '^':
                this.adicionarSimbolo(prisma_2.default.BIT_XOR);
                this.avancar();
                break;
            case '~':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(prisma_2.default.DIFERENTE);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(prisma_2.default.BIT_XOR);
                }
                break;
            case '"':
                this.avancar();
                this.analisarTexto('"');
                break;
            case "'":
                this.avancar();
                this.analisarTexto("'");
                break;
            default:
                if (this.eDigito(caractere)) {
                    this.analisarNumero();
                }
                else if (this.eAlfabeto(caractere)) {
                    this.identificarPalavraChave();
                }
                else {
                    this.erros.push({
                        linha: this.linha + 1,
                        caractere: caractere,
                        mensagem: 'Caractere inesperado.',
                    });
                    this.avancar();
                }
                break;
        }
    }
    mapear(codigo, hashArquivo) {
        const inicioMapeamento = (0, browser_process_hrtime_1.default)();
        this.erros = [];
        this.simbolos = [];
        this.inicioSimbolo = 0;
        this.atual = 0;
        this.linha = 0;
        this.codigo = codigo || [''];
        this.hashArquivo = hashArquivo;
        while (!this.eFinalDoCodigo()) {
            this.inicioSimbolo = this.atual;
            this.analisarToken();
        }
        if (this.performance) {
            const deltaMapeamento = (0, browser_process_hrtime_1.default)(inicioMapeamento);
            console.log(`[Lexador] Tempo para mapeamento: ${deltaMapeamento[0] * 1e9 + deltaMapeamento[1]}ns`);
        }
        return {
            simbolos: this.simbolos,
            erros: this.erros,
        };
    }
}
exports.LexadorPrisma = LexadorPrisma;

},{"../../tipos-de-simbolos/prisma":134,"../simbolo":123,"./palavras-reservadas/prisma":115,"browser-process-hrtime":136}],109:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LexadorTenda = void 0;
const browser_process_hrtime_1 = __importDefault(require("browser-process-hrtime"));
const simbolo_1 = require("../simbolo");
const tenda_1 = require("./palavras-reservadas/tenda");
const tenda_2 = __importDefault(require("../../tipos-de-simbolos/tenda"));
/**
 * O Lexador é responsável por transformar o código em uma coleção de tokens de linguagem.
 * Cada token de linguagem é representado por um tipo, um lexema e informações da linha de código em que foi expresso.
 * Também é responsável por mapear as palavras reservadas da linguagem, que não podem ser usadas por outras
 * estruturas, tais como nomes de variáveis, funções, literais, classes e assim por diante.
 *
 * Este lexador é diferente dos demais, porque também produz uma estrutura de dados de pragmas, que explica,
 * por exemplo quantos espaços há na frente de cada linha. Assim como a linguagem Python, os blocos de
 * escopo são definidos pelo número de espaços à frente do código.
 */
class LexadorTenda {
    constructor(performance = false) {
        this.performance = performance;
        this.simbolos = [];
        this.erros = [];
        this.pragmas = {};
        this.inicioSimbolo = 0;
        this.atual = 0;
        this.linha = 0;
    }
    eDigito(caractere) {
        return caractere >= '0' && caractere <= '9';
    }
    eAlfabeto(caractere) {
        const acentuacoes = [
            'á',
            'Á',
            'ã',
            'Ã',
            'â',
            'Â',
            'à',
            'À',
            'é',
            'É',
            'ê',
            'Ê',
            'í',
            'Í',
            'ó',
            'Ó',
            'õ',
            'Õ',
            'ô',
            'Ô',
            'ú',
            'Ú',
            'ç',
            'Ç',
            '_',
        ];
        return ((caractere >= 'a' && caractere <= 'z') ||
            (caractere >= 'A' && caractere <= 'Z') ||
            acentuacoes.includes(caractere));
    }
    eAlfabetoOuDigito(caractere) {
        return this.eDigito(caractere) || this.eAlfabeto(caractere);
    }
    /**
     * Indica se o código está na última linha.
     * @returns Verdadeiro se contador de linhas está na última linha.
     *          Falso caso contrário.
     */
    eUltimaLinha() {
        return this.linha >= this.codigo.length - 1;
    }
    eFinalDaLinha() {
        return this.atual >= this.codigo[this.linha].length;
    }
    eFinalDoCodigo() {
        if (this.linha > this.codigo.length - 1)
            return true;
        return (this.linha == this.codigo.length - 1 &&
            this.codigo[this.codigo.length - 1].length <= this.atual);
    }
    avancar() {
        this.atual += 1;
        if (this.eFinalDaLinha() && !this.eUltimaLinha()) {
            this.linha++;
            this.atual = 0;
            // this.logicaEmLinhaIniciada = false;
            this.analisarIndentacao();
        }
    }
    adicionarSimbolo(tipo, literal = null) {
        const texto = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        const comprimento = Math.max(texto.length, 1);
        const colunaInicio = this.inicioSimbolo + 1;
        const colunaFim = this.inicioSimbolo + comprimento;
        this.simbolos.push(new simbolo_1.Simbolo(tipo, texto, literal, this.linha + 1, this.hashArquivo, colunaInicio, colunaFim));
    }
    simboloAtual() {
        if (this.eFinalDaLinha())
            return '\0';
        if (this.linha > this.codigo.length - 1)
            return '\0';
        return this.codigo[this.linha].charAt(this.atual);
    }
    proximoSimbolo() {
        if (this.atual + 1 >= this.codigo[this.linha].length)
            return '\0';
        return this.codigo[this.linha].charAt(this.atual + 1);
    }
    simboloAnterior() {
        return this.codigo[this.linha].charAt(this.atual - 1);
    }
    analisarTexto(delimitador = '"') {
        const linhaPrimeiroCaracter = this.linha;
        while (this.simboloAtual() !== delimitador && !this.eFinalDoCodigo()) {
            this.avancar();
        }
        if (this.eFinalDoCodigo()) {
            this.erros.push({
                linha: this.linha + 1,
                caractere: this.simboloAnterior(),
                mensagem: 'Texto não finalizado.',
            });
            return;
        }
        const textoCompleto = this.codigo[this.linha].substring(this.inicioSimbolo + 1, this.atual);
        this.simbolos.push(new simbolo_1.Simbolo(tenda_2.default.TEXTO, textoCompleto, textoCompleto, linhaPrimeiroCaracter + 1, this.hashArquivo));
    }
    analisarNumero() {
        const linhaPrimeiroDigito = this.linha;
        while (this.eDigito(this.simboloAtual()) && this.linha === linhaPrimeiroDigito) {
            this.avancar();
        }
        if (this.simboloAtual() == '.' && this.eDigito(this.proximoSimbolo())) {
            this.avancar();
            while (this.eDigito(this.simboloAtual())) {
                this.avancar();
            }
        }
        let numeroCompleto;
        if (linhaPrimeiroDigito < this.linha) {
            const linhaNumero = this.codigo[linhaPrimeiroDigito];
            numeroCompleto = linhaNumero.substring(this.inicioSimbolo, linhaNumero.length);
        }
        else {
            numeroCompleto = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        }
        this.simbolos.push(new simbolo_1.Simbolo(tenda_2.default.NUMERO, numeroCompleto, parseFloat(numeroCompleto), linhaPrimeiroDigito + 1, this.hashArquivo));
    }
    identificarPalavraChave() {
        const linhaPrimeiroCaracter = this.linha;
        while (this.eAlfabetoOuDigito(this.simboloAtual()) &&
            this.linha === linhaPrimeiroCaracter) {
            this.avancar();
        }
        let textoPalavraChave;
        if (linhaPrimeiroCaracter < this.linha) {
            const linhaPalavraChave = this.codigo[linhaPrimeiroCaracter];
            textoPalavraChave = linhaPalavraChave.substring(this.inicioSimbolo, linhaPalavraChave.length);
        }
        else {
            textoPalavraChave = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        }
        const tipo = textoPalavraChave in tenda_1.palavrasReservadas
            ? tenda_1.palavrasReservadas[textoPalavraChave]
            : tenda_2.default.IDENTIFICADOR;
        this.simbolos.push(new simbolo_1.Simbolo(tipo, textoPalavraChave, null, linhaPrimeiroCaracter + 1, this.hashArquivo));
    }
    analisarIndentacao() {
        let espacos = 0;
        while (['\t', ' '].includes(this.simboloAtual()) && !this.eFinalDoCodigo()) {
            espacos++;
            this.avancar();
        }
        this.pragmas[this.linha + 1] = {
            linha: this.linha + 1,
            espacosIndentacao: espacos,
        };
    }
    avancarParaProximaLinha() {
        this.linha++;
        this.atual = 0;
        this.analisarIndentacao();
    }
    analisarToken() {
        const caractere = this.simboloAtual();
        switch (caractere) {
            case ' ':
            case '\t':
                this.avancar();
                break;
            case '\r':
            case '\n':
            case '\0':
            case ';':
                this.avancar();
                break;
            case '=':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(tenda_2.default.IGUAL_IGUAL);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(tenda_2.default.IGUAL);
                }
                break;
            case '#':
                this.avancarParaProximaLinha();
                break;
            case '[':
                this.adicionarSimbolo(tenda_2.default.COLCHETE_ESQUERDO);
                this.avancar();
                break;
            case ']':
                this.adicionarSimbolo(tenda_2.default.COLCHETE_DIREITO);
                this.avancar();
                break;
            case '(':
                this.adicionarSimbolo(tenda_2.default.PARENTESE_ESQUERDO);
                this.avancar();
                break;
            case ')':
                this.adicionarSimbolo(tenda_2.default.PARENTESE_DIREITO);
                this.avancar();
                break;
            case '{':
                this.adicionarSimbolo(tenda_2.default.CHAVE_ESQUERDA);
                this.avancar();
                break;
            case '}':
                this.adicionarSimbolo(tenda_2.default.CHAVE_DIREITA);
                this.avancar();
                break;
            case ',':
                this.adicionarSimbolo(tenda_2.default.VIRGULA);
                this.avancar();
                break;
            case '.':
                this.adicionarSimbolo(tenda_2.default.PONTO);
                this.avancar();
                break;
            case '-':
                this.avancar();
                this.adicionarSimbolo(tenda_2.default.SUBTRACAO);
                break;
            case '+':
                this.avancar();
                this.adicionarSimbolo(tenda_2.default.ADICAO);
                break;
            case '/':
                this.avancar();
                switch (this.simboloAtual()) {
                    case '/':
                        this.adicionarSimbolo(tenda_2.default.DIVISAO_INTEIRA);
                        this.avancar();
                        break;
                    default:
                        this.adicionarSimbolo(tenda_2.default.DIVISAO);
                        break;
                }
                break;
            case ':':
                this.adicionarSimbolo(tenda_2.default.DOIS_PONTOS);
                this.avancar();
                break;
            case '%':
                this.adicionarSimbolo(tenda_2.default.MODULO);
                this.avancar();
                break;
            case '*':
                this.inicioSimbolo = this.atual;
                this.avancar();
                if (this.simboloAtual() === '*') {
                    this.avancar();
                    this.adicionarSimbolo(tenda_2.default.EXPONENCIACAO);
                }
                else {
                    this.adicionarSimbolo(tenda_2.default.MULTIPLICACAO);
                }
                break;
            case '!':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(tenda_2.default.DIFERENTE);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(tenda_2.default.NEGACAO);
                }
            case '&':
                this.adicionarSimbolo(tenda_2.default.BIT_AND);
                this.avancar();
                break;
            case '~':
                this.adicionarSimbolo(tenda_2.default.BIT_NOT);
                this.avancar();
                break;
            case '|':
                this.adicionarSimbolo(tenda_2.default.BIT_OR);
                this.avancar();
                break;
            case '^':
                this.adicionarSimbolo(tenda_2.default.BIT_XOR);
                this.avancar();
                break;
            case '<':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(tenda_2.default.MENOR_IGUAL);
                    this.avancar();
                }
                else if (this.simboloAtual() === '<') {
                    this.adicionarSimbolo(tenda_2.default.MENOR_MENOR);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(tenda_2.default.MENOR);
                }
                break;
            case '>':
                this.avancar();
                if (this.simboloAtual() === '=') {
                    this.adicionarSimbolo(tenda_2.default.MAIOR_IGUAL);
                    this.avancar();
                }
                else if (this.simboloAtual() === '>') {
                    this.adicionarSimbolo(tenda_2.default.MAIOR_MAIOR);
                    this.avancar();
                }
                else {
                    this.adicionarSimbolo(tenda_2.default.MAIOR);
                }
                break;
            case '"':
                this.avancar();
                this.analisarTexto('"');
                this.avancar();
                break;
            case "'":
                this.avancar();
                this.analisarTexto("'");
                this.avancar();
                break;
            default:
                if (this.eDigito(caractere))
                    this.analisarNumero();
                else if (this.eAlfabeto(caractere))
                    this.identificarPalavraChave();
                else {
                    this.erros.push({
                        linha: this.linha + 1,
                        caractere: caractere,
                        mensagem: 'Caractere inesperado.',
                    });
                    this.avancar();
                }
        }
    }
    mapear(codigo, hashArquivo) {
        const inicioMapeamento = (0, browser_process_hrtime_1.default)();
        this.simbolos = [];
        this.erros = [];
        this.pragmas = {};
        this.inicioSimbolo = 0;
        this.atual = 0;
        this.linha = 0;
        this.codigo = codigo || [''];
        this.hashArquivo = hashArquivo;
        // Análise de indentação da primeira linha.
        this.analisarIndentacao();
        while (!this.eFinalDoCodigo()) {
            this.inicioSimbolo = this.atual;
            this.analisarToken();
        }
        if (this.performance) {
            const deltaMapeamento = (0, browser_process_hrtime_1.default)(inicioMapeamento);
            console.log(`[Lexador] Tempo para mapeamento: ${deltaMapeamento[0] * 1e9 + deltaMapeamento[1]}ns`);
        }
        return {
            simbolos: this.simbolos,
            erros: this.erros,
            pragmas: this.pragmas,
        };
    }
}
exports.LexadorTenda = LexadorTenda;

},{"../../tipos-de-simbolos/tenda":135,"../simbolo":123,"./palavras-reservadas/tenda":116,"browser-process-hrtime":136}],110:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const calango_1 = __importDefault(require("../../../tipos-de-simbolos/calango"));
exports.default = {
    algoritmo: calango_1.default.ALGORITMO,
    ate: calango_1.default.ATE,
    caracter: calango_1.default.CARACTER,
    caso: calango_1.default.CASO,
    de: calango_1.default.DE,
    div: calango_1.default.DIVISAO_INTEIRA,
    escolha: calango_1.default.ESCOLHA,
    enquanto: calango_1.default.ENQUANTO,
    entao: calango_1.default.ENTAO,
    escreva: calango_1.default.ESCREVA,
    escreval: calango_1.default.ESCREVAL,
    faca: calango_1.default.FACA,
    falso: calango_1.default.FALSO,
    fimEnquanto: calango_1.default.FIM_ENQUANTO,
    fimEscolha: calango_1.default.FIM_ESCOLHA,
    fimFuncao: calango_1.default.FIM_FUNCAO,
    fimPara: calango_1.default.FIM_PARA,
    fimProcedimento: calango_1.default.FIM_PROCEDIMENTO,
    fimPrincipal: calango_1.default.FIM_PRINCIPAL,
    fimSe: calango_1.default.FIM_SE,
    outroCaso: calango_1.default.OUTRO_CASO,
    procedimento: calango_1.default.PROCEDIMENTO,
    inteiro: calango_1.default.INTEIRO,
    funcao: calango_1.default.FUNCAO,
    interrompa: calango_1.default.INTERROMPA,
    leia: calango_1.default.LEIA,
    logico: calango_1.default.LOGICO,
    mod: calango_1.default.MODULO,
    nao: calango_1.default.NEGACAO,
    para: calango_1.default.PARA,
    passo: calango_1.default.PASSO,
    principal: calango_1.default.PRINCIPAL,
    real: calango_1.default.REAL,
    retorna: calango_1.default.RETORNA,
    se: calango_1.default.SE,
    senao: calango_1.default.SENAO,
    texto: calango_1.default.TIPO_TEXTO,
    verdadeiro: calango_1.default.VERDADEIRO,
};

},{"../../../tipos-de-simbolos/calango":127}],111:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.palavrasReservadas = void 0;
const egua_classico_1 = __importDefault(require("../../../tipos-de-simbolos/egua-classico"));
exports.palavrasReservadas = {
    e: egua_classico_1.default.E,
    em: egua_classico_1.default.EM,
    caso: egua_classico_1.default.CASO,
    classe: egua_classico_1.default.CLASSE,
    continua: egua_classico_1.default.CONTINUA,
    enquanto: egua_classico_1.default.ENQUANTO,
    escolha: egua_classico_1.default.ESCOLHA,
    escreva: egua_classico_1.default.ESCREVA,
    falso: egua_classico_1.default.FALSO,
    fazer: egua_classico_1.default.FAZER,
    finalmente: egua_classico_1.default.FINALMENTE,
    função: egua_classico_1.default.FUNCAO,
    herda: egua_classico_1.default.HERDA,
    importar: egua_classico_1.default.IMPORTAR,
    isto: egua_classico_1.default.ISTO,
    leia: egua_classico_1.default.LEIA,
    nulo: egua_classico_1.default.NULO,
    ou: egua_classico_1.default.OU,
    para: egua_classico_1.default.PARA,
    padrão: egua_classico_1.default.PADRAO,
    pausa: egua_classico_1.default.PAUSA,
    pegue: egua_classico_1.default.PEGUE,
    retorna: egua_classico_1.default.RETORNA,
    se: egua_classico_1.default.SE,
    senãose: egua_classico_1.default.SENÃOSE,
    senão: egua_classico_1.default.SENÃO,
    super: egua_classico_1.default.SUPER,
    tente: egua_classico_1.default.TENTE,
    var: egua_classico_1.default.VARIAVEL,
    verdadeiro: egua_classico_1.default.VERDADEIRO,
};

},{"../../../tipos-de-simbolos/egua-classico":129}],112:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.palavrasReservadas = void 0;
const guarani_1 = __importDefault(require("../../../tipos-de-simbolos/guarani"));
exports.palavrasReservadas = {
    hai: guarani_1.default.HAI,
};

},{"../../../tipos-de-simbolos/guarani":130}],113:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.palavrasReservadasMicroGramatica = exports.palavrasReservadasPitugues = void 0;
const pitugues_1 = __importDefault(require("../../../tipos-de-simbolos/pitugues"));
exports.palavrasReservadasPitugues = {
    cada: pitugues_1.default.CADA,
    caso: pitugues_1.default.CASO,
    classe: pitugues_1.default.CLASSE,
    como: pitugues_1.default.COMO,
    construtor: pitugues_1.default.CONSTRUTOR,
    continua: pitugues_1.default.CONTINUA,
    de: pitugues_1.default.DE,
    e: pitugues_1.default.E,
    em: pitugues_1.default.EM,
    enquanto: pitugues_1.default.ENQUANTO,
    escolha: pitugues_1.default.ESCOLHA,
    escreva: pitugues_1.default.ESCREVA,
    falhar: pitugues_1.default.FALHAR,
    falso: pitugues_1.default.FALSO,
    fazer: pitugues_1.default.FAZER,
    finalmente: pitugues_1.default.FINALMENTE,
    funcao: pitugues_1.default.FUNCAO,
    função: pitugues_1.default.FUNÇÃO,
    importar: pitugues_1.default.IMPORTAR,
    imprima: pitugues_1.default.IMPRIMA,
    isto: pitugues_1.default.ISTO,
    entrada: pitugues_1.default.LEIA,
    leia: pitugues_1.default.LEIA,
    nada: pitugues_1.default.NADA,
    nao: pitugues_1.default.NAO,
    não: pitugues_1.default.NAO,
    nulo: pitugues_1.default.NULO,
    ou: pitugues_1.default.OU,
    padrao: pitugues_1.default.PADRAO,
    padrão: pitugues_1.default.PADRAO,
    para: pitugues_1.default.PARA,
    pegue: pitugues_1.default.PEGUE,
    quebrar: pitugues_1.default.QUEBRAR,
    retorna: pitugues_1.default.RETORNA,
    se: pitugues_1.default.SE,
    senao: pitugues_1.default.SENAO,
    senão: pitugues_1.default.SENAO,
    super: pitugues_1.default.SUPER,
    sustar: pitugues_1.default.SUSTAR,
    tendo: pitugues_1.default.TENDO,
    tente: pitugues_1.default.TENTE,
    tipo: pitugues_1.default.TIPO,
    verdadeiro: pitugues_1.default.VERDADEIRO,
};
exports.palavrasReservadasMicroGramatica = {
    e: pitugues_1.default.E,
    em: pitugues_1.default.EM,
    falso: pitugues_1.default.FALSO,
    nulo: pitugues_1.default.NULO,
    ou: pitugues_1.default.OU,
    verdadeiro: pitugues_1.default.VERDADEIRO,
};

},{"../../../tipos-de-simbolos/pitugues":132}],114:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.palavrasReservadas = void 0;
const portugol_ipt_1 = __importDefault(require("../../../tipos-de-simbolos/portugol-ipt"));
exports.palavrasReservadas = {
    // Estrutura do programa
    inicio: portugol_ipt_1.default.INICIO,
    fim: portugol_ipt_1.default.FIM,
    // Entrada / saída
    ler: portugol_ipt_1.default.LER,
    escrever: portugol_ipt_1.default.ESCREVER,
    // Condicional
    se: portugol_ipt_1.default.SE,
    entao: portugol_ipt_1.default.ENTAO,
    então: portugol_ipt_1.default.ENTAO,
    senao: portugol_ipt_1.default.SENAO,
    senão: portugol_ipt_1.default.SENAO,
    fimse: portugol_ipt_1.default.FIMSE,
    // Laço enquanto
    enquanto: portugol_ipt_1.default.ENQUANTO,
    faz: portugol_ipt_1.default.FAZ,
    fimenquanto: portugol_ipt_1.default.FIMENQUANTO,
    // Laço para
    para: portugol_ipt_1.default.PARA,
    de: portugol_ipt_1.default.DE,
    ate: portugol_ipt_1.default.ATE,
    até: portugol_ipt_1.default.ATE,
    passo: portugol_ipt_1.default.PASSO,
    proximo: portugol_ipt_1.default.PROXIMO,
    próximo: portugol_ipt_1.default.PROXIMO,
    // Laço repete
    repete: portugol_ipt_1.default.REPETE,
    // Escolha
    escolhe: portugol_ipt_1.default.ESCOLHE,
    caso: portugol_ipt_1.default.CASO,
    defeito: portugol_ipt_1.default.DEFEITO,
    fimescolhe: portugol_ipt_1.default.FIMESCOLHE,
    // Tipos de variáveis
    inteiro: portugol_ipt_1.default.INTEIRO,
    texto: portugol_ipt_1.default.TEXTO,
    real: portugol_ipt_1.default.REAL,
    logico: portugol_ipt_1.default.LOGICO,
    lógico: portugol_ipt_1.default.LOGICO,
    caracter: portugol_ipt_1.default.CARACTER,
    // Modificadores de declaração
    constante: portugol_ipt_1.default.CONSTANTE,
    variavel: portugol_ipt_1.default.VARIAVEL,
    variável: portugol_ipt_1.default.VARIAVEL,
    // Operadores lógicos como palavras
    e: portugol_ipt_1.default.E,
    ou: portugol_ipt_1.default.OU,
    xou: portugol_ipt_1.default.XOU,
    nao: portugol_ipt_1.default.NAO,
    não: portugol_ipt_1.default.NAO,
};

},{"../../../tipos-de-simbolos/portugol-ipt":133}],115:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.palavrasReservadas = void 0;
const prisma_1 = __importDefault(require("../../../tipos-de-simbolos/prisma"));
exports.palavrasReservadas = {
    caso: prisma_1.default.CASO,
    classe: prisma_1.default.CLASSE,
    construtor: prisma_1.default.CONSTRUTOR,
    continua: prisma_1.default.CONTINUA,
    e: prisma_1.default.E,
    em: prisma_1.default.EM,
    entao: prisma_1.default.ENTAO,
    então: prisma_1.default.ENTAO,
    enquanto: prisma_1.default.ENQUANTO,
    escolha: prisma_1.default.ESCOLHA,
    imprima: prisma_1.default.IMPRIMA,
    falso: prisma_1.default.FALSO,
    fazer: prisma_1.default.FAZER,
    fim: prisma_1.default.FIM,
    finalmente: prisma_1.default.FINALMENTE,
    funcao: prisma_1.default.FUNCAO,
    função: prisma_1.default.FUNÇÃO,
    importar: prisma_1.default.IMPORTAR,
    inicio: prisma_1.default.INICIO,
    isto: prisma_1.default.ISTO,
    leia: prisma_1.default.LEIA,
    local: prisma_1.default.LOCAL,
    nulo: prisma_1.default.NULO,
    nao: prisma_1.default.NAO,
    não: prisma_1.default.NAO,
    ou: prisma_1.default.OU,
    padrao: prisma_1.default.PADRAO,
    padrão: prisma_1.default.PADRAO,
    para: prisma_1.default.PARA,
    cada: prisma_1.default.CADA,
    pegue: prisma_1.default.PEGUE,
    retorne: prisma_1.default.RETORNE,
    se: prisma_1.default.SE,
    senao: prisma_1.default.SENAO,
    senão: prisma_1.default.SENÃO,
    super: prisma_1.default.SUPER,
    quebra: prisma_1.default.QUEBRE,
    quebre: prisma_1.default.QUEBRE,
    tente: prisma_1.default.TENTE,
    verdadeiro: prisma_1.default.VERDADEIRO,
};

},{"../../../tipos-de-simbolos/prisma":134}],116:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.palavrasReservadas = void 0;
const tenda_1 = __importDefault(require("../../../tipos-de-simbolos/tenda"));
exports.palavrasReservadas = {
    até: tenda_1.default.ATÉ,
    cada: tenda_1.default.CADA,
    caso: tenda_1.default.CASO,
    como: tenda_1.default.COMO,
    construtor: tenda_1.default.CONSTRUTOR,
    continua: tenda_1.default.CONTINUA,
    e: tenda_1.default.E,
    é: tenda_1.default.É,
    em: tenda_1.default.EM,
    então: tenda_1.default.ENTÃO,
    entrada: tenda_1.default.ENTRADA,
    enquanto: tenda_1.default.ENQUANTO,
    escolha: tenda_1.default.ESCOLHA,
    exiba: tenda_1.default.EXIBA,
    falso: tenda_1.default.FALSO,
    faça: tenda_1.default.FAÇA,
    fim: tenda_1.default.FIM,
    finalmente: tenda_1.default.FINALMENTE,
    função: tenda_1.default.FUNÇÃO,
    importar: tenda_1.default.IMPORTAR,
    infinito: tenda_1.default.INFINITO,
    isto: tenda_1.default.ISTO,
    leia: tenda_1.default.LEIA,
    não: tenda_1.default.NÃO,
    nulo: tenda_1.default.NADA,
    ou: tenda_1.default.OU,
    padrao: tenda_1.default.PADRAO,
    para: tenda_1.default.PARA,
    pegue: tenda_1.default.PEGUE,
    retorna: tenda_1.default.RETORNA,
    se: tenda_1.default.SE,
    seja: tenda_1.default.SEJA,
    senão: tenda_1.default.SENÃO,
    super: tenda_1.default.SUPER,
    sustar: tenda_1.default.SUSTAR,
    tem: tenda_1.default.TEM,
    tendo: tenda_1.default.TENDO,
    tente: tenda_1.default.TENTE,
    tipo: tenda_1.default.TIPO,
    verdadeiro: tenda_1.default.VERDADEIRO,
    // Bibliotecas (precisa ser em maiúsculo)
    Data: tenda_1.default.BIBLIOTECA_GLOBAL,
    Lista: tenda_1.default.BIBLIOTECA_GLOBAL,
    Matemática: tenda_1.default.BIBLIOTECA_GLOBAL,
    NaN: tenda_1.default.NAN,
    Saída: tenda_1.default.BIBLIOTECA_GLOBAL,
    Texto: tenda_1.default.BIBLIOTECA_GLOBAL,
};

},{"../../../tipos-de-simbolos/tenda":135}],117:[function(require,module,exports){
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
__exportStar(require("./dialetos"), exports);
__exportStar(require("./lexador"), exports);
__exportStar(require("./lexador-base-linha-unica"), exports);
__exportStar(require("./micro-lexador"), exports);
__exportStar(require("./simbolo"), exports);

},{"./dialetos":102,"./lexador":120,"./lexador-base-linha-unica":118,"./micro-lexador":121,"./simbolo":123}],118:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LexadorBaseLinhaUnica = void 0;
const simbolo_1 = require("./simbolo");
class LexadorBaseLinhaUnica {
    constructor() {
        this.simbolos = [];
        this.erros = [];
        this.inicioSimbolo = 0;
        this.atual = 0;
        this.linha = 0;
    }
    eDigito(caractere) {
        return caractere >= '0' && caractere <= '9';
    }
    eAlfabeto(caractere) {
        const acentuacoes = [
            'á',
            'Á',
            'ã',
            'Ã',
            'â',
            'Â',
            'à',
            'À',
            'é',
            'É',
            'ê',
            'Ê',
            'í',
            'Í',
            'ó',
            'Ó',
            'õ',
            'Õ',
            'ô',
            'Ô',
            'ú',
            'Ú',
            'ç',
            'Ç',
            '_',
        ];
        return ((caractere >= 'a' && caractere <= 'z') ||
            (caractere >= 'A' && caractere <= 'Z') ||
            acentuacoes.includes(caractere));
    }
    eAlfabetoOuDigito(caractere) {
        return this.eDigito(caractere) || this.eAlfabeto(caractere);
    }
    eFinalDoCodigo() {
        return this.atual >= this.codigo.length;
    }
    eFinalDaLinha() {
        if (this.codigo.length === this.linha) {
            return true;
        }
        return this.atual >= this.codigo[this.linha].length;
    }
    avancar() {
        this.atual += 1;
        return this.codigo[this.atual - 1];
    }
    adicionarSimbolo(tipo, literal) {
        const texto = this.codigo.substring(this.inicioSimbolo, this.atual);
        // `lexema` deve sempre ser texto. Ver comentário equivalente em `LexadorBase.adicionarSimbolo`.
        const lexema = (typeof literal === 'string' && literal.length > 0) ? literal : texto;
        const comprimentoLexema = lexema.length;
        const comprimento = Math.max(comprimentoLexema, texto.length) || 1;
        const colunaInicio = this.inicioSimbolo + 1;
        const colunaFim = this.inicioSimbolo + comprimento;
        this.simbolos.push(new simbolo_1.Simbolo(tipo, lexema, literal, this.linha + 1, this.hashArquivo, colunaInicio, colunaFim));
    }
    simboloAtual() {
        if (this.eFinalDoCodigo())
            return '\0';
        return this.codigo.charAt(this.atual);
    }
    proximoSimbolo() {
        if (this.atual + 1 >= this.codigo.length)
            return '\0';
        return this.codigo.charAt(this.atual + 1);
    }
    simboloAnterior() {
        return this.codigo.charAt(this.atual - 1);
    }
}
exports.LexadorBaseLinhaUnica = LexadorBaseLinhaUnica;

},{"./simbolo":123}],119:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LexadorBase = void 0;
const simbolo_1 = require("./simbolo");
/**
 * Essa versão do Lexador Base é por padrão com comentários multilinha.
 * Em outras palavras, se o dialeto da linguagem terá comentários multilinha,
 * este Lexador Base deverá ser usado.
 */
class LexadorBase {
    constructor() {
        this.simbolos = [];
        this.erros = [];
        this.inicioSimbolo = 0;
        this.atual = 0;
        this.linha = 0;
    }
    avancarParaProximaLinha() {
        this.linha++;
        this.atual = 0;
    }
    eDigito(caractere) {
        return caractere >= '0' && caractere <= '9';
    }
    eAlfabeto(caractere) {
        const acentuacoes = [
            'á',
            'Á',
            'ã',
            'Ã',
            'â',
            'Â',
            'à',
            'À',
            'é',
            'É',
            'ê',
            'Ê',
            'í',
            'Í',
            'ó',
            'Ó',
            'õ',
            'Õ',
            'ô',
            'Ô',
            'ú',
            'Ú',
            'ç',
            'Ç',
            '_',
        ];
        return ((caractere >= 'a' && caractere <= 'z') ||
            (caractere >= 'A' && caractere <= 'Z') ||
            acentuacoes.includes(caractere));
    }
    eAlfabetoOuDigito(caractere) {
        return this.eDigito(caractere) || this.eAlfabeto(caractere);
    }
    /**
     * Verifica se o caractere é um dígito hexadecimal (0-9, a-f, A-F).
     */
    eHexDigito(caractere) {
        return ((caractere >= '0' && caractere <= '9') ||
            (caractere >= 'a' && caractere <= 'f') ||
            (caractere >= 'A' && caractere <= 'F'));
    }
    /**
     * Verifica se o caractere é um dígito binário (0 ou 1).
     */
    eBinarioDigito(caractere) {
        return caractere === '0' || caractere === '1';
    }
    /**
     * Verifica se o caractere é um dígito octal (0-7).
     */
    eOctalDigito(caractere) {
        return caractere >= '0' && caractere <= '7';
    }
    /**
     * Indica se o código está na última linha.
     * @returns Verdadeiro se contador de linhas está na última linha.
     *          Falso caso contrário.
     */
    eUltimaLinha() {
        return this.linha >= this.codigo.length - 1;
    }
    eFinalDoCodigo() {
        return this.eUltimaLinha() && this.codigo[this.codigo.length - 1].length <= this.atual;
    }
    eFinalDaLinha() {
        if (this.codigo.length === this.linha) {
            return true;
        }
        return this.atual >= this.codigo[this.linha].length;
    }
    encontrarFimComentarioAsterisco() {
        while (!this.eFinalDoCodigo()) {
            this.avancar();
            if (this.simboloAtual() === '*' && this.proximoSimbolo() === '/') {
                this.avancar();
                this.avancar();
                break;
            }
        }
    }
    avancar() {
        this.atual += 1;
        if (this.eFinalDaLinha() && !this.eUltimaLinha()) {
            this.linha++;
            this.atual = 0;
        }
    }
    adicionarSimbolo(tipo, literal, ehNumeroReal) {
        const texto = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        // `lexema` deve sempre ser texto (o token como aparece no código-fonte).
        // Para símbolos de um só avanço (operadores compostos, por exemplo), `literal`
        // é passado como string e usado como `lexema` porque `texto` ainda está vazio
        // nesse ponto. Mas `literal` também pode ser um valor já convertido (número,
        // BigInt) para tokens como NUMERO — nesse caso `texto` é que deve virar o lexema,
        // nunca o valor bruto (ver `verificarDefinicaoTipoAtual`, que chama `.toLowerCase()`
        // em `lexema` esperando sempre uma string).
        const lexema = (typeof literal === 'string' && literal.length > 0) ? literal : texto;
        const comprimentoLexema = lexema.length;
        const comprimento = Math.max(comprimentoLexema, texto.length) || 1;
        const colunaInicio = this.inicioSimbolo + 1;
        const colunaFim = this.inicioSimbolo + comprimento;
        this.simbolos.push(new simbolo_1.Simbolo(tipo, lexema, literal, this.linha + 1, this.hashArquivo, colunaInicio, colunaFim, undefined, ehNumeroReal));
    }
    simboloAtual() {
        if (this.eFinalDoCodigo())
            return '\0';
        return this.codigo[this.linha].charAt(this.atual);
    }
    proximoSimbolo() {
        if (this.atual + 1 >= this.codigo[this.linha].length)
            return '\0';
        return this.codigo[this.linha].charAt(this.atual + 1);
    }
    simboloAnterior() {
        return this.codigo[this.linha].charAt(this.atual - 1);
    }
}
exports.LexadorBase = LexadorBase;

},{"./simbolo":123}],120:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Lexador = void 0;
const browser_process_hrtime_1 = __importDefault(require("browser-process-hrtime"));
const simbolo_1 = require("./simbolo");
const lexador_base_1 = require("./lexador-base");
const palavras_reservadas_1 = require("./palavras-reservadas");
const delegua_1 = __importDefault(require("../tipos-de-simbolos/delegua"));
const tokensSimples = {
    '@': delegua_1.default.ARROBA,
    '[': delegua_1.default.COLCHETE_ESQUERDO,
    ']': delegua_1.default.COLCHETE_DIREITO,
    '(': delegua_1.default.PARENTESE_ESQUERDO,
    ')': delegua_1.default.PARENTESE_DIREITO,
    '{': delegua_1.default.CHAVE_ESQUERDA,
    '}': delegua_1.default.CHAVE_DIREITA,
    ',': delegua_1.default.VIRGULA,
    ':': delegua_1.default.DOIS_PONTOS,
    // Ponto-e-vírgula é opcional em Delégua, mas em alguns casos pode ser
    // necessário. Por exemplo, declaração de `para` sem inicializador.
    ';': delegua_1.default.PONTO_E_VIRGULA,
    '^': delegua_1.default.CIRCUMFLEXO,
    '~': delegua_1.default.BIT_NOT,
    '&': delegua_1.default.BIT_AND
};
/*
 * O Lexador é responsável por transformar o código em uma coleção de tokens de linguagem.
 * Cada token de linguagem é representado por um tipo, um lexema e informações da linha de código em que foi expresso.
 * Também é responsável por mapear as palavras reservadas da linguagem, que não podem ser usadas por outras
 * estruturas, tais como nomes de variáveis, funções, literais, classes e assim por diante.
 */
class Lexador extends lexador_base_1.LexadorBase {
    constructor(performance = false) {
        super();
        this.regexAlfabeto = /[a-zA-Z_áàâãéèêíïóôõöúçñÁÀÂÃÉÈÊÍÏÓÔÕÖÚÇÑ]/;
        this.regexEmoji = /\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*/u;
        this.performance = performance;
    }
    eAlfabeto(c) {
        return this.regexAlfabeto.test(c);
    }
    eEmoji(c) {
        return this.regexEmoji.test(c);
    }
    avancar() {
        const codePoint = this.codigo[this.linha].codePointAt(this.atual);
        this.atual += codePoint && codePoint > 0xffff ? 2 : 1;
        if (this.eFinalDaLinha() && !this.eUltimaLinha()) {
            this.linha++;
            this.atual = 0;
        }
    }
    simboloAtual() {
        if (this.eFinalDaLinha())
            return '\0';
        const codePoint = this.codigo[this.linha].codePointAt(this.atual);
        return codePoint === undefined ? '\0' : String.fromCodePoint(codePoint);
    }
    proximoSimbolo() {
        const atualStr = this.simboloAtual();
        const codePoint = this.codigo[this.linha].codePointAt(this.atual + atualStr.length);
        return codePoint === undefined ? '\0' : String.fromCodePoint(codePoint);
    }
    simboloAnterior() {
        const linha = this.codigo[this.linha];
        const indiceAnterior = this.atual - (linha.codePointAt(this.atual - 2) > 0xffff ? 2 : 1);
        const codePoint = linha.codePointAt(indiceAnterior);
        return codePoint === undefined ? '\0' : String.fromCodePoint(codePoint);
    }
    adicionarSimbolo(tipo, literal = null, ehNumeroReal) {
        const texto = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        // `lexema` deve sempre ser texto. Ver comentário equivalente em `LexadorBase.adicionarSimbolo`.
        const lexema = (typeof literal === 'string' && literal.length > 0) ? literal : texto;
        const comprimento = Math.max(lexema.length, texto.length) || 1;
        this.simbolos.push(new simbolo_1.Simbolo(tipo, lexema, literal, this.linha + 1, this.hashArquivo, this.inicioSimbolo + 1, this.inicioSimbolo + comprimento, undefined, ehNumeroReal));
    }
    verificarEAvancar(esperado) {
        if (this.eFinalDaLinha() || this.simboloAtual() !== esperado)
            return false;
        this.avancar();
        return true;
    }
    analisarBaseNumerica(validadorDigito, tipoErro) {
        this.avancar(); // Pula '0'
        this.avancar(); // Pula 'x', 'b' ou 'o'
        while (validadorDigito.call(this, this.simboloAtual())) {
            this.avancar();
        }
        const texto = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        try {
            this.adicionarSimbolo(delegua_1.default.NUMERO, BigInt(texto));
        }
        catch (e) {
            this.erros.push({
                linha: this.linha + 1,
                caractere: this.simboloAnterior(),
                mensagem: `Literal ${tipoErro} inválido: ${texto}`
            });
        }
    }
    analisarNumero() {
        if (this.simboloAtual() === '0') {
            const prox = this.proximoSimbolo().toLowerCase();
            if (prox === 'x') {
                return this.analisarBaseNumerica(this.eHexDigito, 'hexadecimal');
            }
            if (prox === 'b') {
                return this.analisarBaseNumerica(this.eBinarioDigito, 'binário');
            }
            if (prox === 'o') {
                return this.analisarBaseNumerica(this.eOctalDigito, 'octal');
            }
        }
        while (this.eDigito(this.simboloAtual())) {
            this.avancar();
        }
        if (this.simboloAtual() === '.' && this.eDigito(this.proximoSimbolo())) {
            this.avancar();
            while (this.eDigito(this.simboloAtual())) {
                this.avancar();
            }
        }
        if (this.simboloAtual() === 'e' || this.simboloAtual() === 'E') {
            this.avancar();
            if (this.simboloAtual() === '+' || this.simboloAtual() === '-') {
                this.avancar();
            }
            if (!this.eDigito(this.simboloAtual())) {
                const numeroInvalido = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
                this.erros.push({
                    linha: this.linha + 1,
                    caractere: this.simboloAnterior(),
                    mensagem: `Literal numérico inválido: ${numeroInvalido}`
                });
                return;
            }
            while (this.eDigito(this.simboloAtual())) {
                this.avancar();
            }
        }
        const numeroCompleto = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        const valorNumerico = parseFloat(numeroCompleto);
        this.adicionarSimbolo(delegua_1.default.NUMERO, valorNumerico, numeroCompleto.includes('.') || !Number.isInteger(valorNumerico));
    }
    analisarTexto(delimitador = '"') {
        let valor = '';
        this.avancar();
        while (!this.eFinalDoCodigo()) {
            const c = this.simboloAtual();
            if (c === delimitador) {
                this.avancar();
                this.adicionarSimbolo(delegua_1.default.TEXTO, valor);
                this.simbolos[this.simbolos.length - 1].delimitadorTexto = delimitador;
                return;
            }
            if (c === '\0' && this.eUltimaLinha())
                break;
            if (c === '\0') {
                valor += '\n';
                this.avancar();
                continue;
            }
            if (c === '\\') {
                this.avancar();
                const prox = this.simboloAtual();
                const escapes = {
                    'n': '\n',
                    't': '\t',
                    'r': '\r',
                    'b': '\b',
                    "'": "'",
                    '"': '"',
                    '\\': '\\',
                    'e': '\x1B'
                };
                if (escapes[prox]) {
                    valor += escapes[prox];
                }
                else if (prox === 'x') {
                    let hex = '';
                    for (let i = 0; i < 2; i++) {
                        const h = this.proximoSimbolo();
                        if (/[0-9a-fA-F]/.test(h)) {
                            this.avancar();
                            hex += h;
                        }
                        else
                            break;
                    }
                    valor += hex.length === 2
                        ? String.fromCharCode(parseInt(hex, 16))
                        : '\\x' + hex;
                }
                else if (prox !== '\0') {
                    valor += '\\' + prox;
                }
            }
            else {
                valor += c;
            }
            this.avancar();
        }
        this.erros.push({
            linha: this.linha + 1,
            caractere: this.simboloAnterior(),
            mensagem: 'Texto não finalizado.'
        });
    }
    identificarPalavraChave() {
        while (this.eAlfabetoOuDigito(this.simboloAtual())) {
            this.avancar();
        }
        const codigo = this.codigo[this.linha].substring(this.inicioSimbolo, this.atual);
        this.adicionarSimbolo(codigo in palavras_reservadas_1.palavrasReservadasDelegua
            ? palavras_reservadas_1.palavrasReservadasDelegua[codigo]
            : delegua_1.default.IDENTIFICADOR);
    }
    analisarEmoji() {
        this.erros.push({
            linha: this.linha + 1,
            caractere: this.simboloAtual(),
            mensagem: 'Emojis devem estar envoltos por aspas.'
        });
        this.avancar();
    }
    comentarioUmaLinha() {
        const linhaAtual = this.linha;
        let ultimoAtual = this.atual;
        while (linhaAtual === this.linha && !this.eFinalDoCodigo()) {
            ultimoAtual = this.atual;
            this.avancar();
        }
        const conteudo = this.codigo[linhaAtual].substring(this.inicioSimbolo + 2, ultimoAtual);
        this.adicionarSimbolo(delegua_1.default.COMENTARIO, conteudo.trim());
    }
    comentarioMultilinha() {
        let conteudo = '';
        while (!this.eFinalDoCodigo()) {
            if (this.simboloAtual() === '*' && this.proximoSimbolo() === '/') {
                this.avancar(); // pula o '*'
                this.avancar(); // pula o '/'
                conteudo
                    .split('\0')
                    .forEach(l => this.adicionarSimbolo(delegua_1.default.LINHA_COMENTARIO, l.trim()));
                break;
            }
            conteudo += this.simboloAtual();
            this.avancar();
        }
    }
    /**
     * Lê um comentário documentário (iniciado com `/**`), agregando o conteúdo
     * em um único token DOCUMENTARIO. Linhas com `*` inicial (convenção JSDoc)
     * têm o asterisco removido.
     */
    comentarioDocumentario() {
        let conteudo = '';
        while (!this.eFinalDoCodigo()) {
            if (this.simboloAtual() === '*' && this.proximoSimbolo() === '/') {
                this.avancar(); // pula '*'
                this.avancar(); // pula '/'
                break;
            }
            conteudo += this.simboloAtual();
            this.avancar();
        }
        const conteudoLimpo = conteudo
            .split('\0')
            .map(l => l.trim().startsWith('*')
            ? l.trim().substring(1).trim()
            : l.trim())
            .filter(l => l.length > 0)
            .join('\n');
        this.adicionarSimbolo(delegua_1.default.DOCUMENTARIO, conteudoLimpo || '');
    }
    analisarToken() {
        const c = this.simboloAtual();
        if (tokensSimples[c]) {
            this.adicionarSimbolo(tokensSimples[c], c);
            this.avancar();
            return;
        }
        if (c === ' ' || c === '\0' || c === '\r' || c === '\t') {
            this.avancar();
            return;
        }
        this.inicioSimbolo = this.atual;
        if (c === '"' || c === "'") {
            this.analisarTexto(c);
            return;
        }
        switch (c) {
            case '.':
                this.avancar();
                if (this.verificarEAvancar('.')) {
                    if (this.verificarEAvancar('.')) {
                        this.adicionarSimbolo(delegua_1.default.RETICENCIAS, '...');
                    }
                    else {
                        this.erros.push({
                            linha: this.linha + 1,
                            caractere: this.simboloAtual(),
                            mensagem: 'Esperado ou apenas um ponto, ou três pontos em sequência.'
                        });
                        this.adicionarSimbolo(delegua_1.default.PONTO, '.');
                    }
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.PONTO, '.');
                }
                break;
            case '-':
                this.avancar();
                if (this.verificarEAvancar('=')) {
                    this.adicionarSimbolo(delegua_1.default.MENOS_IGUAL, '-=');
                }
                else if (this.verificarEAvancar('-')) {
                    this.adicionarSimbolo(delegua_1.default.DECREMENTAR, '--');
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.SUBTRACAO);
                }
                break;
            case '+':
                this.avancar();
                if (this.verificarEAvancar('=')) {
                    this.adicionarSimbolo(delegua_1.default.MAIS_IGUAL, '+=');
                }
                else if (this.verificarEAvancar('+')) {
                    this.adicionarSimbolo(delegua_1.default.INCREMENTAR, '++');
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.ADICAO);
                }
                break;
            case '%':
                this.avancar();
                if (this.verificarEAvancar('=')) {
                    this.adicionarSimbolo(delegua_1.default.MODULO_IGUAL, '%=');
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.MODULO);
                }
                break;
            case '*':
                this.avancar();
                if (this.verificarEAvancar('*')) {
                    if (this.verificarEAvancar('=')) {
                        this.adicionarSimbolo(delegua_1.default.EXPONENCIACAO_IGUAL, '**=');
                    }
                    else {
                        this.adicionarSimbolo(delegua_1.default.EXPONENCIACAO, '**');
                    }
                }
                else if (this.verificarEAvancar('=')) {
                    this.adicionarSimbolo(delegua_1.default.MULTIPLICACAO_IGUAL, '*=');
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.MULTIPLICACAO);
                }
                break;
            case '!':
                this.avancar();
                if (this.verificarEAvancar('=')) {
                    this.adicionarSimbolo(delegua_1.default.DIFERENTE, '!=');
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.NEGACAO);
                }
                break;
            case '=':
                this.avancar();
                if (this.verificarEAvancar('=')) {
                    this.adicionarSimbolo(delegua_1.default.IGUAL_IGUAL, '==');
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.IGUAL);
                }
                break;
            case '|':
                this.avancar();
                if (this.verificarEAvancar('|')) {
                    this.adicionarSimbolo(delegua_1.default.EXPRESSAO_REGULAR, '||');
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.BIT_OR);
                }
                break;
            case '<':
                this.avancar();
                if (this.verificarEAvancar('=')) {
                    this.adicionarSimbolo(delegua_1.default.MENOR_IGUAL, '<=');
                }
                else if (this.verificarEAvancar('<')) {
                    this.adicionarSimbolo(delegua_1.default.MENOR_MENOR, '<<');
                }
                else if (this.verificarEAvancar('-')) {
                    this.adicionarSimbolo(delegua_1.default.SETA_ESQUERDA, '<-');
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.MENOR);
                }
                break;
            case '>':
                this.avancar();
                if (this.verificarEAvancar('=')) {
                    this.adicionarSimbolo(delegua_1.default.MAIOR_IGUAL, '>=');
                }
                else if (this.verificarEAvancar('>')) {
                    this.adicionarSimbolo(delegua_1.default.MAIOR_MAIOR, '>>');
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.MAIOR);
                }
                break;
            case '/':
                this.avancar();
                if (this.verificarEAvancar('/')) {
                    this.comentarioUmaLinha();
                }
                else if (this.verificarEAvancar('*')) {
                    if (this.verificarEAvancar('*')) {
                        this.comentarioDocumentario();
                    }
                    else {
                        this.comentarioMultilinha();
                    }
                }
                else if (this.verificarEAvancar('=')) {
                    this.adicionarSimbolo(delegua_1.default.DIVISAO_IGUAL, '/=');
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.DIVISAO);
                }
                break;
            case '\\':
                this.avancar();
                if (this.verificarEAvancar('=')) {
                    this.adicionarSimbolo(delegua_1.default.DIVISAO_INTEIRA_IGUAL, '\\=');
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.DIVISAO_INTEIRA);
                }
                break;
            case '?':
                this.avancar();
                if (this.verificarEAvancar(':')) {
                    this.adicionarSimbolo(delegua_1.default.ELVIS, '?:');
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.INTERROGACAO);
                }
                break;
            default:
                if (this.eDigito(c)) {
                    this.analisarNumero();
                }
                else if (this.eEmoji(c)) {
                    this.analisarEmoji();
                }
                else if (this.eAlfabeto(c)) {
                    this.identificarPalavraChave();
                }
                else {
                    this.erros.push({
                        linha: this.linha + 1,
                        caractere: c,
                        mensagem: 'Caractere inesperado.'
                    });
                    this.avancar();
                }
        }
    }
    mapear(codigo, hashArquivo) {
        const inicioMapeamento = (0, browser_process_hrtime_1.default)();
        this.erros = [];
        this.simbolos = [];
        this.inicioSimbolo = 0;
        this.atual = 0;
        this.linha = 0;
        this.codigo = codigo && codigo.length > 0 ? codigo : [''];
        this.hashArquivo = hashArquivo;
        for (let iterador = 0; iterador < this.codigo.length; iterador++) {
            this.codigo[iterador] += '\0';
        }
        while (!this.eFinalDoCodigo()) {
            this.analisarToken();
        }
        if (this.performance) {
            const deltaMapeamento = (0, browser_process_hrtime_1.default)(inicioMapeamento);
            console.log(`[Lexador] Tempo para mapeamento: ${deltaMapeamento[0] * 1e9 + deltaMapeamento[1]}ns`);
        }
        return {
            simbolos: this.simbolos,
            erros: this.erros
        };
    }
}
exports.Lexador = Lexador;

},{"../tipos-de-simbolos/delegua":128,"./lexador-base":119,"./palavras-reservadas":122,"./simbolo":123,"browser-process-hrtime":136}],121:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MicroLexador = void 0;
const palavras_reservadas_1 = require("./palavras-reservadas");
const simbolo_1 = require("./simbolo");
const delegua_1 = __importDefault(require("../tipos-de-simbolos/microgramaticas/delegua"));
/**
 * O MicroLexador funciona apenas dentro de interpolações de texto.
 * Portanto, seus tipos de símbolos e palavras reservadas são
 * bastante reduzidos em relação ao lexador normal.
 */
class MicroLexador {
    eDigito(caractere) {
        return caractere >= '0' && caractere <= '9';
    }
    eAlfabeto(caractere) {
        const acentuacoes = [
            'á',
            'Á',
            'ã',
            'Ã',
            'â',
            'Â',
            'à',
            'À',
            'é',
            'É',
            'ê',
            'Ê',
            'í',
            'Í',
            'ó',
            'Ó',
            'õ',
            'Õ',
            'ô',
            'Ô',
            'ú',
            'Ú',
            'ç',
            'Ç',
            '_',
        ];
        return ((caractere >= 'a' && caractere <= 'z') ||
            (caractere >= 'A' && caractere <= 'Z') ||
            acentuacoes.includes(caractere));
    }
    eAlfabetoOuDigito(caractere) {
        return this.eDigito(caractere) || this.eAlfabeto(caractere);
    }
    eFinalDoCodigo() {
        return this.codigo.length <= this.atual;
    }
    adicionarSimbolo(tipo, literal = null) {
        const texto = this.codigo.substring(this.inicioSimbolo, this.atual);
        // `lexema` deve sempre ser texto. Ver comentário equivalente em `LexadorBase.adicionarSimbolo`.
        const lexema = (typeof literal === 'string' && literal.length > 0) ? literal : texto;
        const comprimentoLexema = lexema.length;
        const comprimento = Math.max(comprimentoLexema, texto.length) || 1;
        const colunaInicio = this.inicioSimbolo + 1;
        const colunaFim = this.inicioSimbolo + comprimento;
        this.simbolos.push(new simbolo_1.Simbolo(tipo, lexema, literal, 1, -1, colunaInicio, colunaFim));
    }
    analisarTexto(delimitador = '"') {
        while (this.codigo[this.atual] !== delimitador && !this.eFinalDoCodigo()) {
            this.atual++;
        }
        if (this.eFinalDoCodigo()) {
            this.erros.push({
                linha: 1,
                caractere: this.codigo[this.atual - 1],
                mensagem: 'Texto não finalizado.',
            });
            return;
        }
        const valor = this.codigo.substring(this.inicioSimbolo + 1, this.atual);
        this.adicionarSimbolo(delegua_1.default.TEXTO, valor);
    }
    analisarNumero() {
        while (this.eDigito(this.codigo[this.atual])) {
            this.atual++;
        }
        if (this.codigo[this.atual] == '.' && this.eDigito(this.codigo[this.atual + 1])) {
            this.atual++;
            while (this.eDigito(this.codigo[this.atual])) {
                this.atual++;
            }
        }
        if (this.codigo[this.atual] === 'e' || this.codigo[this.atual] === 'E') {
            this.atual++;
            if (this.codigo[this.atual] === '+' || this.codigo[this.atual] === '-') {
                this.atual++;
            }
            if (!this.eDigito(this.codigo[this.atual])) {
                const numeroInvalido = this.codigo.substring(this.inicioSimbolo, this.atual);
                this.erros.push({
                    linha: 1,
                    caractere: this.codigo[this.atual - 1],
                    mensagem: `Literal numérico inválido: ${numeroInvalido}`,
                });
                return;
            }
            while (this.eDigito(this.codigo[this.atual])) {
                this.atual++;
            }
        }
        const numeroCompleto = this.codigo.substring(this.inicioSimbolo, this.atual);
        this.adicionarSimbolo(delegua_1.default.NUMERO, parseFloat(numeroCompleto));
    }
    identificarPalavraChave() {
        while (this.eAlfabetoOuDigito(this.codigo[this.atual])) {
            this.atual++;
        }
        const codigo = this.codigo.substring(this.inicioSimbolo, this.atual);
        const tipo = codigo in palavras_reservadas_1.palavrasReservadasMicroGramatica
            ? palavras_reservadas_1.palavrasReservadasMicroGramatica[codigo]
            : delegua_1.default.IDENTIFICADOR;
        this.adicionarSimbolo(tipo);
    }
    analisarToken() {
        const caractere = this.codigo[this.atual];
        switch (caractere) {
            case '(':
                this.adicionarSimbolo(delegua_1.default.PARENTESE_ESQUERDO);
                this.atual++;
                break;
            case ')':
                this.adicionarSimbolo(delegua_1.default.PARENTESE_DIREITO);
                this.atual++;
                break;
            case '[':
                this.adicionarSimbolo(delegua_1.default.COLCHETE_ESQUERDO);
                this.atual++;
                break;
            case ']':
                this.adicionarSimbolo(delegua_1.default.COLCHETE_DIREITO);
                this.atual++;
                break;
            case ',':
                this.adicionarSimbolo(delegua_1.default.VIRGULA);
                this.atual++;
                break;
            case '+':
                this.atual++;
                if (this.codigo[this.atual] === '+') {
                    this.adicionarSimbolo(delegua_1.default.INCREMENTAR);
                    this.atual++;
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.ADICAO);
                }
                break;
            case '-':
                this.atual++;
                if (this.codigo[this.atual] === '-') {
                    this.adicionarSimbolo(delegua_1.default.DECREMENTAR);
                    this.atual++;
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.SUBTRACAO);
                }
                break;
            case '*':
                this.atual++;
                switch (this.codigo[this.atual]) {
                    case '*':
                        this.atual++;
                        this.adicionarSimbolo(delegua_1.default.EXPONENCIACAO);
                        break;
                    default:
                        this.adicionarSimbolo(delegua_1.default.MULTIPLICACAO);
                        break;
                }
                break;
            case '/':
                this.atual++;
                this.adicionarSimbolo(delegua_1.default.DIVISAO);
                break;
            case '%':
                this.atual++;
                this.adicionarSimbolo(delegua_1.default.MODULO);
                break;
            case '\\':
                this.atual++;
                this.adicionarSimbolo(delegua_1.default.DIVISAO_INTEIRA);
                break;
            case '?':
                this.atual++;
                if (this.codigo[this.atual] === ':') {
                    this.adicionarSimbolo(delegua_1.default.ELVIS, '?:');
                    this.atual++;
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.INTERROGACAO);
                }
                break;
            case '{':
                this.adicionarSimbolo(delegua_1.default.CHAVE_ESQUERDA);
                this.atual++;
                break;
            case '}':
                this.adicionarSimbolo(delegua_1.default.CHAVE_DIREITA);
                this.atual++;
                break;
            case ':':
                this.adicionarSimbolo(delegua_1.default.DOIS_PONTOS);
                this.atual++;
                break;
            case '&':
                this.adicionarSimbolo(delegua_1.default.BIT_AND);
                this.atual++;
                break;
            case '|':
                this.adicionarSimbolo(delegua_1.default.BIT_OR);
                this.atual++;
                break;
            case '^':
                this.adicionarSimbolo(delegua_1.default.BIT_XOR);
                this.atual++;
                break;
            case '~':
                this.adicionarSimbolo(delegua_1.default.BIT_NOT);
                this.atual++;
                break;
            case '=':
                this.atual++;
                if (this.codigo[this.atual] === '=') {
                    this.atual++;
                    this.adicionarSimbolo(delegua_1.default.IGUAL_IGUAL);
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.IGUAL);
                }
                break;
            case '!':
                this.atual++;
                if (this.codigo[this.atual] === '=') {
                    this.atual++;
                    this.adicionarSimbolo(delegua_1.default.DIFERENTE);
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.NEGACAO);
                }
                break;
            case '<':
                this.atual++;
                if (this.codigo[this.atual] === '=') {
                    this.atual++;
                    this.adicionarSimbolo(delegua_1.default.MENOR_IGUAL);
                }
                else if (this.codigo[this.atual] === '<') {
                    this.atual++;
                    this.adicionarSimbolo(delegua_1.default.MENOR_MENOR);
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.MENOR);
                }
                break;
            case '>':
                this.atual++;
                if (this.codigo[this.atual] === '=') {
                    this.atual++;
                    this.adicionarSimbolo(delegua_1.default.MAIOR_IGUAL);
                }
                else if (this.codigo[this.atual] === '>') {
                    this.atual++;
                    this.adicionarSimbolo(delegua_1.default.MAIOR_MAIOR);
                }
                else {
                    this.adicionarSimbolo(delegua_1.default.MAIOR);
                }
                break;
            case ' ':
            case '\0':
            case '\r':
            case '\t':
                this.atual++;
                break;
            case '"':
                this.atual++;
                this.analisarTexto('"');
                this.atual++;
                break;
            case "'":
                this.atual++;
                this.analisarTexto("'");
                this.atual++;
                break;
            case '.':
                this.atual++;
                this.adicionarSimbolo(delegua_1.default.PONTO);
                break;
            default:
                if (this.eDigito(caractere))
                    this.analisarNumero();
                else if (this.eAlfabeto(caractere))
                    this.identificarPalavraChave();
                else {
                    this.erros.push({
                        linha: 1,
                        caractere: caractere,
                        mensagem: 'Caractere inesperado.',
                    });
                    this.atual++;
                }
        }
    }
    /**
     * Lê apenas uma linha de código e a transforma em símbolos.
     * @param codigo O código
     */
    mapear(codigo) {
        this.codigo = codigo;
        this.erros = [];
        this.simbolos = [];
        this.atual = 0;
        this.inicioSimbolo = 0;
        while (!this.eFinalDoCodigo()) {
            this.inicioSimbolo = this.atual;
            this.analisarToken();
        }
        return {
            simbolos: this.simbolos,
            erros: this.erros,
        };
    }
}
exports.MicroLexador = MicroLexador;

},{"../tipos-de-simbolos/microgramaticas/delegua":131,"./palavras-reservadas":122,"./simbolo":123}],122:[function(require,module,exports){
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.palavrasReservadasMicroGramatica = exports.palavrasReservadasDelegua = void 0;
const delegua_1 = __importDefault(require("../tipos-de-simbolos/delegua"));
exports.palavrasReservadasDelegua = {
    abstrata: delegua_1.default.ABSTRATO,
    abstrato: delegua_1.default.ABSTRATO,
    assercao: delegua_1.default.ASSERCAO,
    asserção: delegua_1.default.ASSERCAO,
    ajuda: delegua_1.default.AJUDA,
    cada: delegua_1.default.CADA,
    caso: delegua_1.default.CASO,
    classe: delegua_1.default.CLASSE,
    como: delegua_1.default.COMO,
    construtor: delegua_1.default.CONSTRUTOR,
    constante: delegua_1.default.CONSTANTE,
    const: delegua_1.default.CONSTANTE,
    contem: delegua_1.default.CONTEM,
    contém: delegua_1.default.CONTEM,
    continua: delegua_1.default.CONTINUA,
    continuar: delegua_1.default.CONTINUA,
    de: delegua_1.default.DE,
    e: delegua_1.default.E,
    em: delegua_1.default.EM,
    enquanto: delegua_1.default.ENQUANTO,
    extensao: delegua_1.default.EXTENSAO,
    extensão: delegua_1.default.EXTENSAO,
    estrangeira: delegua_1.default.ESTRANGEIRA,
    estatica: delegua_1.default.ESTATICO,
    estática: delegua_1.default.ESTATICO,
    estatico: delegua_1.default.ESTATICO,
    estático: delegua_1.default.ESTATICO,
    escolha: delegua_1.default.ESCOLHA,
    escolher: delegua_1.default.ESCOLHA,
    escreva: delegua_1.default.ESCREVA,
    escrever: delegua_1.default.ESCREVA,
    falhar: delegua_1.default.FALHAR,
    falso: delegua_1.default.FALSO,
    faca: delegua_1.default.FAZER,
    fazer: delegua_1.default.FAZER,
    faça: delegua_1.default.FAZER,
    finalmente: delegua_1.default.FINALMENTE,
    fixo: delegua_1.default.CONSTANTE,
    funcao: delegua_1.default.FUNCAO,
    função: delegua_1.default.FUNÇÃO,
    herda: delegua_1.default.HERDA,
    implementa: delegua_1.default.IMPLEMENTA,
    mescla: delegua_1.default.MESCLA,
    importar: delegua_1.default.IMPORTAR,
    importe: delegua_1.default.IMPORTAR,
    interface: delegua_1.default.INTERFACE,
    isto: delegua_1.default.ISTO,
    leia: delegua_1.default.LEIA,
    ler: delegua_1.default.LEIA,
    nao: delegua_1.default.NAO,
    operador: delegua_1.default.OPERADOR,
    não: delegua_1.default.NAO,
    nulo: delegua_1.default.NULO,
    ou: delegua_1.default.OU,
    padrao: delegua_1.default.PADRAO,
    padrão: delegua_1.default.PADRAO,
    para: delegua_1.default.PARA,
    pegar: delegua_1.default.PEGUE,
    pegue: delegua_1.default.PEGUE,
    privado: delegua_1.default.PRIVADO,
    protegido: delegua_1.default.PROTEGIDO,
    publico: delegua_1.default.PUBLICO,
    público: delegua_1.default.PUBLICO,
    quebrar: delegua_1.default.QUEBRAR,
    quebre: delegua_1.default.QUEBRAR,
    retorna: delegua_1.default.RETORNA,
    retorne: delegua_1.default.RETORNA,
    retornar: delegua_1.default.RETORNA,
    se: delegua_1.default.SE,
    senao: delegua_1.default.SENAO,
    senão: delegua_1.default.SENÃO,
    super: delegua_1.default.SUPER,
    sustar: delegua_1.default.SUSTAR,
    tendo: delegua_1.default.TENDO,
    tentar: delegua_1.default.TENTE,
    tente: delegua_1.default.TENTE,
    tipo: delegua_1.default.TIPO,
    tudo: delegua_1.default.TUDO,
    var: delegua_1.default.VARIAVEL,
    variavel: delegua_1.default.VARIAVEL,
    variável: delegua_1.default.VARIAVEL,
    verdadeiro: delegua_1.default.VERDADEIRO,
};
exports.palavrasReservadasMicroGramatica = {
    e: delegua_1.default.E,
    em: delegua_1.default.EM,
    falso: delegua_1.default.FALSO,
    nulo: delegua_1.default.NULO,
    ou: delegua_1.default.OU,
    verdadeiro: delegua_1.default.VERDADEIRO,
};

},{"../tipos-de-simbolos/delegua":128}],123:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Simbolo = void 0;
class Simbolo {
    constructor(tipo, lexema, literal, linha, hashArquivo, colunaInicio = 0, colunaFim = 0, delimitadorTexto, ehNumeroReal) {
        this.tipo = tipo;
        this.lexema = lexema;
        this.literal = literal;
        this.linha = linha;
        this.hashArquivo = hashArquivo;
        this.colunaInicio = colunaInicio;
        this.colunaFim = colunaFim;
        this.delimitadorTexto = delimitadorTexto;
        this.ehNumeroReal = ehNumeroReal;
    }
    paraTexto() {
        return this.tipo + ' ' + this.lexema + ' ' + this.literal;
    }
}
exports.Simbolo = Simbolo;

},{}],124:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContinuarQuebra = exports.SustarQuebra = exports.RetornoQuebra = exports.Quebra = void 0;
exports.obterQuebra = obterQuebra;
class Quebra {
    constructor() {
        this.preservarEscopo = false;
    }
}
exports.Quebra = Quebra;
class RetornoQuebra extends Quebra {
    constructor(valor, tipo = 'qualquer') {
        super();
        this.valor = valor;
        this.tipo = tipo;
    }
}
exports.RetornoQuebra = RetornoQuebra;
class SustarQuebra extends Quebra {
}
exports.SustarQuebra = SustarQuebra;
class ContinuarQuebra extends Quebra {
}
exports.ContinuarQuebra = ContinuarQuebra;
/**
 * Obtém a quebra (`retorna`, `sustar` ou `continua`) do resultado da execução de um bloco, se houver.
 * @param resultado O resultado, que pode ser a própria quebra ou um resultado parcial que a contém.
 * @returns A quebra, ou indefinido.
 */
function obterQuebra(resultado) {
    if (resultado instanceof Quebra)
        return resultado;
    if (resultado?.valorRetornado instanceof Quebra)
        return resultado.valorRetornado;
    return undefined;
}

},{}],125:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    CARACTERE: 'caractere',
    DICIONARIO: 'dicionario',
    DICIONÁRIO: 'dicionário',
    FUNCAO: 'funcao',
    FUNÇÃO: 'função',
    INTEIRO: 'inteiro',
    LOGICO: 'logico',
    LÓGICO: 'lógico',
    LONGO: 'longo',
    MODULO: 'modulo',
    MÓDULO: 'módulo',
    NUMERO: 'numero',
    NÚMERO: 'número',
    NULO: 'nulo',
    OBJETO: 'objeto',
    QUALQUER: 'qualquer',
    REAL: 'real',
    TEXTO: 'texto',
    TUPLA: 'tupla',
    VAZIO: 'vazio',
    VETOR: 'vetor',
    VETOR_CARACTERE: 'caractere[]',
    VETOR_INTEIRO: 'inteiro[]',
    VETOR_LOGICO: 'logico[]',
    VETOR_LÓGICO: 'lógico[]',
    VETOR_LONGO: 'longo[]',
    VETOR_NUMERO: 'numero[]',
    VETOR_NÚMERO: 'número[]',
    VETOR_QUALQUER: 'qualquer[]',
    VETOR_TEXTO: 'texto[]',
};

},{}],126:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    BOOLEANO: 'boolean',
    DATA: 'Date',
    FUNCAO: 'function',
    INDEFINIDO: undefined,
    MAPA: 'Map',
    NULO: null,
    NUMERO: 'number',
    OBJETO: 'object',
    PROMESSA: 'Promise',
    QUALQUER: 'any',
    REGEX: 'RegExp',
    SIMBOLO: 'symbol',
    TEXTO: 'string',
};

},{}],127:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    ADICAO: 'ADICAO',
    ALGORITMO: 'ALGORITMO',
    CARACTER: 'CARACTER',
    DIFERENTE: 'DIFERENTE',
    DIVISAO: 'DIVISAO',
    DIVISAO_INTEIRA: 'DIVISAO_INTEIRA',
    E: 'E',
    ENQUANTO: 'ENQUANTO',
    ENTAO: 'ENTAO',
    ESCREVA: 'ESCREVA',
    ESCREVAL: 'ESCREVAL',
    EXPONENCIACAO: 'EXPONENCIACAO',
    FACA: 'FACA',
    FALSO: 'FALSO',
    ATE: 'ATE',
    CASO: 'CASO',
    COLCHETE_DIREITO: 'COLCHETE_DIREITO',
    COLCHETE_ESQUERDO: 'COLCHETE_ESQUERDO',
    DE: 'DE',
    DOIS_PONTOS: 'DOIS_PONTOS',
    ESCOLHA: 'ESCOLHA',
    FIM_ESCOLHA: 'FIM_ESCOLHA',
    FIM_FUNCAO: 'FIM_FUNCAO',
    FIM_PROCEDIMENTO: 'FIM_PROCEDIMENTO',
    FUNCAO: 'FUNCAO',
    FIM_ENQUANTO: 'FIM_ENQUANTO',
    FIM_PARA: 'FIM_PARA',
    FIM_PRINCIPAL: 'FIM_PRINCIPAL',
    FIM_SE: 'FIM_SE',
    IDENTIFICADOR: 'IDENTIFICADOR',
    IGUAL: 'IGUAL',
    IGUAL_ATRIBUICAO: 'IGUAL_ATRIBUICAO',
    IGUAL_IGUAL: 'IGUAL_IGUAL',
    INTEIRO: 'INTEIRO',
    INTERROMPA: 'INTERROMPA',
    LEIA: 'LEIA',
    LITERAL_CARACTER: 'LITERAL_CARACTER',
    LOGICO: 'LOGICO',
    MAIOR: 'MAIOR',
    MAIOR_IGUAL: 'MAIOR_IGUAL',
    MENOR: 'MENOR',
    MENOR_IGUAL: 'MENOR_IGUAL',
    MODULO: 'MODULO',
    MULTIPLICACAO: 'MULTIPLICACAO',
    NEGACAO: 'NEGACAO',
    NUMERO: 'NUMERO',
    OU: 'OU',
    PARENTESE_DIREITO: 'PARENTESE_DIREITO',
    PARENTESE_ESQUERDO: 'PARENTESE_ESQUERDO',
    PRINCIPAL: 'PRINCIPAL',
    OUTRO_CASO: 'OUTRO_CASO',
    PARA: 'PARA',
    PROCEDIMENTO: 'PROCEDIMENTO',
    PASSO: 'PASSO',
    PONTO: 'PONTO',
    PONTO_E_VIRGULA: 'PONTO_E_VIRGULA',
    QUEBRA_LINHA: 'QUEBRA_LINHA',
    REAL: 'REAL',
    RETORNA: 'RETORNA',
    SE: 'SE',
    SENAO: 'SENAO',
    SUBTRACAO: 'SUBTRACAO',
    TEXTO: 'TEXTO',
    TIPO_TEXTO: 'TIPO_TEXTO',
    VERDADEIRO: 'VERDADEIRO',
    VIRGULA: 'VIRGULA',
};

},{}],128:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    ADICAO: 'ADICAO',
    ASSERCAO: 'ASSERCAO',
    ABSTRATO: 'ABSTRATO',
    AJUDA: 'AJUDA',
    ARROBA: 'ARROBA',
    BIT_AND: 'BIT_AND',
    BIT_OR: 'BIT_OR',
    CIRCUMFLEXO: 'BIT_XOR',
    BIT_NOT: 'BIT_NOT',
    CADA: 'CADA',
    CASO: 'CASO',
    CHAVE_DIREITA: 'CHAVE_DIREITA',
    CHAVE_ESQUERDA: 'CHAVE_ESQUERDA',
    CLASSE: 'CLASSE',
    COLCHETE_DIREITO: 'COLCHETE_DIREITO',
    COLCHETE_ESQUERDO: 'COLCHETE_ESQUERDO',
    COMENTARIO: 'COMENTARIO',
    DOCUMENTARIO: 'DOCUMENTARIO',
    COMO: 'COMO',
    CONSTANTE: 'CONSTANTE',
    CONSTRUTOR: 'CONSTRUTOR',
    CONTEM: 'CONTEM',
    CONTINUA: 'CONTINUA',
    DE: 'DE',
    DECREMENTAR: 'DECREMENTAR',
    DIFERENTE: 'DIFERENTE',
    DIVISAO: 'DIVISAO',
    DIVISAO_IGUAL: 'DIVISAO_IGUAL',
    DIVISAO_INTEIRA: 'DIVISAO_INTEIRA',
    DIVISAO_INTEIRA_IGUAL: 'DIVISAO_INTEIRA_IGUAL',
    DOIS_PONTOS: 'DOIS_PONTOS',
    E: 'E',
    ELVIS: 'ELVIS',
    ESTRANGEIRA: 'ESTRANGEIRA',
    EXTENSAO: 'EXTENSAO',
    EM: 'EM',
    ENQUANTO: 'ENQUANTO',
    EOF: 'EOF',
    ESCOLHA: 'ESCOLHA',
    ESCREVA: 'ESCREVA',
    EXPONENCIACAO: 'EXPONENCIACAO',
    EXPONENCIACAO_IGUAL: 'EXPONENCIACAO_IGUAL',
    EXPRESSAO_REGULAR: 'EXPRESSAO_REGULAR',
    FALHAR: 'FALHAR',
    FALSO: 'FALSO',
    FAZER: 'FAZER',
    FINALMENTE: 'FINALMENTE',
    FUNCAO: 'FUNCAO',
    FUNÇÃO: 'FUNÇÃO',
    HERDA: 'HERDA',
    IDENTIFICADOR: 'IDENTIFICADOR',
    IMPLEMENTA: 'IMPLEMENTA',
    MESCLA: 'MESCLA',
    INTERFACE: 'INTERFACE',
    IGUAL: 'IGUAL',
    IGUAL_IGUAL: 'IGUAL_IGUAL',
    IMPORTAR: 'IMPORTAR',
    INCREMENTAR: 'INCREMENTAR',
    INTERROGACAO: 'INTERROGACAO',
    ISTO: 'ISTO',
    LEIA: 'LEIA',
    LINHA_COMENTARIO: 'LINHA_COMENTARIO',
    MAIOR: 'MAIOR',
    MAIOR_IGUAL: 'MAIOR_IGUAL',
    MAIOR_MAIOR: 'MAIOR_MAIOR',
    MAIS_IGUAL: 'MAIS_IGUAL',
    MENOR: 'MENOR',
    MENOR_IGUAL: 'MENOR_IGUAL',
    MENOR_MENOR: 'MENOR_MENOR',
    MENOS_IGUAL: 'MENOS_IGUAL',
    MODULO: 'MODULO',
    MODULO_IGUAL: 'MODULO_IGUAL',
    MULTIPLICACAO: 'MULTIPLICACAO',
    MULTIPLICACAO_IGUAL: 'MULTIPLICACAO_IGUAL',
    NAO: 'NAO',
    OPERADOR: 'OPERADOR',
    NEGACAO: 'NEGACAO',
    NULO: 'NULO',
    NUMERO: 'NUMERO',
    NÚMERO: 'NÚMERO',
    OU: 'OU',
    PADRAO: 'PADRAO',
    PADRÃO: 'PADRÃO',
    PARA: 'PARA',
    PARENTESE_DIREITO: 'PARENTESE_DIREITO',
    PARENTESE_ESQUERDO: 'PARENTESE_ESQUERDO',
    PEGUE: 'PEGUE',
    PRIVADO: 'PRIVADO',
    PROTEGIDO: 'PROTEGIDO',
    PUBLICO: 'PUBLICO',
    PONTO: 'PONTO',
    PONTO_E_VIRGULA: 'PONTO_E_VIRGULA',
    QUEBRAR: 'QUEBRAR',
    RETORNA: 'RETORNA',
    RETICENCIAS: 'RETICENCIAS',
    SUBTRACAO: 'SUBTRACAO',
    SE: 'SE',
    SENAO: 'SENAO',
    SENÃO: 'SENÃO',
    SETA_ESQUERDA: 'SETA_ESQUERDA',
    SUPER: 'SUPER',
    ESTATICO: 'ESTATICO',
    SUSTAR: 'SUSTAR',
    TENDO: 'TENDO',
    TENTE: 'TENTE',
    TEXTO: 'TEXTO',
    TIPO: 'TIPO',
    TUDO: 'TUDO',
    VARIAVEL: 'VARIAVEL',
    VERDADEIRO: 'VERDADEIRO',
    VIRGULA: 'VIRGULA',
};

},{}],129:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    ADICAO: 'ADICAO',
    BIT_AND: 'BIT_AND',
    BIT_OR: 'BIT_OR',
    BIT_XOR: 'BIT_XOR',
    BIT_NOT: 'BIT_NOT',
    CASO: 'CASO',
    CHAVE_DIREITA: 'CHAVE_DIREITA',
    CHAVE_ESQUERDA: 'CHAVE_ESQUERDA',
    CLASSE: 'CLASSE',
    COLCHETE_DIREITO: 'COLCHETE_DIREITO',
    COLCHETE_ESQUERDO: 'COLCHETE_ESQUERDO',
    CONTINUA: 'CONTINUA',
    DIFERENTE: 'DIFERENTE',
    DIVISAO: 'DIVISAO',
    DIVISAO_IGUAL: 'DIVISAO_IGUAL',
    DOIS_PONTOS: 'DOIS_PONTOS',
    E: 'E',
    EM: 'EM',
    ENQUANTO: 'ENQUANTO',
    EOF: 'EOF',
    ESCOLHA: 'ESCOLHA',
    ESCREVA: 'ESCREVA',
    EXPONENCIACAO: 'EXPONENCIACAO',
    IGUAL: 'IGUAL',
    IGUAL_IGUAL: 'IGUAL_IGUAL',
    FALSO: 'FALSO',
    FAZER: 'FAZER',
    FINALMENTE: 'FINALMENTE',
    FUNCAO: 'FUNCAO',
    HERDA: 'HERDA',
    IDENTIFICADOR: 'IDENTIFICADOR',
    IMPORTAR: 'IMPORTAR',
    ISTO: 'ISTO',
    LEIA: 'LEIA',
    MAIOR: 'MAIOR',
    MAIOR_IGUAL: 'MAIOR_IGUAL',
    MAIOR_MAIOR: 'MAIOR_MAIOR',
    MAIS_IGUAL: 'MAIS_IGUAL',
    MENOR: 'MENOR',
    MENOS_IGUAL: 'MENOS_IGUAL',
    MENOR_IGUAL: 'MENOR_IGUAL',
    MENOR_MENOR: 'MENOR_MENOR',
    MODULO: 'MODULO',
    MODULO_IGUAL: 'MODULO_IGUAL',
    MULTIPLICACAO: 'MULTIPLICACAO',
    MULTIPLICACAO_IGUAL: 'MULTIPLICACAO_IGUAL',
    NEGACAO: 'NEGACAO',
    NULO: 'NULO',
    NUMERO: 'NUMERO',
    OU: 'OU',
    PADRAO: 'PADRAO',
    PARA: 'PARA',
    PARENTESE_DIREITO: 'PARENTESE_DIREITO',
    PARENTESE_ESQUERDO: 'PARENTESE_ESQUERDO',
    PAUSA: 'PAUSA',
    PEGUE: 'PEGUE',
    PONTO: 'PONTO',
    PONTO_E_VIRGULA: 'PONTO_E_VIRGULA',
    RETORNA: 'RETORNA',
    SUBTRACAO: 'SUBTRACAO',
    SE: 'SE',
    SENAO: 'SENAO',
    SENÃO: 'SENÃO',
    SENAOSE: 'SENAOSE',
    SENÃOSE: 'SENÃOSE',
    SUPER: 'SUPER',
    SUSTAR: 'SUSTAR',
    TENTE: 'TENTE',
    TEXTO: 'TEXTO',
    VARIAVEL: 'VARIAVEL',
    VERDADEIRO: 'VERDADEIRO',
    VIRGULA: 'VIRGULA',
};

},{}],130:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    OI: 'OI', // E,
    PE: 'PE', // Em
    HAI: 'HAI', // Escreva
    CHAVE_ESQUERDA: 'CHAVE_ESQUERDA',
    CHAVE_DIREITA: 'CHAVE_DIREITA',
    IDENTIFICADOR: 'IDENTIFICADOR',
    NUMERO: 'NUMERO',
    PARENTESE_DIREITO: 'PARENTESE_DIREITO',
    PARENTESE_ESQUERDO: 'PARENTESE_ESQUERDO',
    TEXTO: 'TEXTO',
    VIRGULA: 'VIRGULA',
};

},{}],131:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    ADICAO: 'ADICAO',
    BIT_AND: 'BIT_AND',
    BIT_OR: 'BIT_OR',
    BIT_XOR: 'BIT_XOR',
    BIT_NOT: 'BIT_NOT',
    CHAVE_DIREITA: 'CHAVE_DIREITA',
    CHAVE_ESQUERDA: 'CHAVE_ESQUERDA',
    COLCHETE_DIREITO: 'COLCHETE_DIREITO',
    COLCHETE_ESQUERDO: 'COLCHETE_ESQUERDO',
    CONTEM: 'CONTEM',
    DECREMENTAR: 'DECREMENTAR',
    DIFERENTE: 'DIFERENTE',
    DIVISAO: 'DIVISAO',
    DIVISAO_INTEIRA: 'DIVISAO_INTEIRA',
    DOIS_PONTOS: 'DOIS_PONTOS',
    E: 'E',
    ELVIS: 'ELVIS',
    EM: 'EM',
    EOF: 'EOF',
    EXPONENCIACAO: 'EXPONENCIACAO',
    FALSO: 'FALSO',
    IDENTIFICADOR: 'IDENTIFICADOR',
    IGUAL: 'IGUAL',
    IGUAL_IGUAL: 'IGUAL_IGUAL',
    INCREMENTAR: 'INCREMENTAR',
    INTERROGACAO: 'INTERROGACAO',
    MAIOR: 'MAIOR',
    MAIOR_IGUAL: 'MAIOR_IGUAL',
    MAIOR_MAIOR: 'MAIOR_MAIOR',
    MENOR: 'MENOR',
    MENOR_IGUAL: 'MENOR_IGUAL',
    MENOR_MENOR: 'MENOR_MENOR',
    MODULO: 'MODULO',
    MULTIPLICACAO: 'MULTIPLICACAO',
    NAO: 'NAO',
    NEGACAO: 'NEGACAO',
    NULO: 'NULO',
    NUMERO: 'NUMERO',
    OU: 'OU',
    PARENTESE_DIREITO: 'PARENTESE_DIREITO',
    PARENTESE_ESQUERDO: 'PARENTESE_ESQUERDO',
    PONTO: 'PONTO',
    SUBTRACAO: 'SUBTRACAO',
    TEXTO: 'TEXTO',
    VARIAVEL: 'VARIAVEL',
    VERDADEIRO: 'VERDADEIRO',
    VIRGULA: 'VIRGULA',
};

},{}],132:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    ADICAO: 'ADICAO',
    ARROBA: 'ARROBA',
    BIT_AND: 'BIT_AND',
    BIT_OR: 'BIT_OR',
    BIT_XOR: 'BIT_XOR',
    BIT_NOT: 'BIT_NOT',
    BOTE: 'BOTE',
    CADA: 'CADA',
    CASO: 'CASO',
    CHAVE_DIREITA: 'CHAVE_DIREITA',
    CHAVE_ESQUERDA: 'CHAVE_ESQUERDA',
    CLASSE: 'CLASSE',
    COLCHETE_DIREITO: 'COLCHETE_DIREITO',
    COLCHETE_ESQUERDO: 'COLCHETE_ESQUERDO',
    COMENTARIO: 'COMENTARIO',
    COMO: 'COMO',
    CONSTRUTOR: 'CONSTRUTOR',
    CONTEM: 'CONTEM',
    CONTINUA: 'CONTINUA',
    DE: 'DE',
    DIFERENTE: 'DIFERENTE',
    DIVISAO: 'DIVISAO',
    DIVISAO_IGUAL: 'DIVISAO_IGUAL',
    DIVISAO_INTEIRA: 'DIVISAO_INTEIRA',
    DOIS_PONTOS: 'DOIS_PONTOS',
    E: 'E',
    EM: 'EM',
    ENQUANTO: 'ENQUANTO',
    EOF: 'EOF',
    ESCOLHA: 'ESCOLHA',
    ESCREVA: 'ESCREVA',
    EXPONENCIACAO: 'EXPONENCIACAO',
    FALHAR: 'FALHAR',
    IGUAL: 'IGUAL',
    IGUAL_IGUAL: 'IGUAL_IGUAL',
    IMPRIMA: 'IMPRIMA',
    INTERROGACAO: 'INTERROGACAO',
    FALSO: 'FALSO',
    FAZER: 'FAZER',
    FINALMENTE: 'FINALMENTE',
    FUNCAO: 'FUNCAO',
    FUNÇÃO: 'FUNÇÃO',
    IDENTIFICADOR: 'IDENTIFICADOR',
    IMPORTAR: 'IMPORTAR',
    INTERPOLACAO: 'INTERPOLACAO',
    ISTO: 'ISTO',
    LEIA: 'LEIA',
    MAIOR: 'MAIOR',
    MAIOR_IGUAL: 'MAIOR_IGUAL',
    MAIOR_MAIOR: 'MAIOR_MAIOR',
    MAIS_IGUAL: 'MAIS_IGUAL',
    MORSA: 'MORSA',
    MENOR: 'MENOR',
    MENOS_IGUAL: 'MENOS_IGUAL',
    MENOR_IGUAL: 'MENOR_IGUAL',
    MENOR_MENOR: 'MENOR_MENOR',
    MODULO: 'MODULO',
    MULTIPLICACAO: 'MULTIPLICACAO',
    MULTIPLICACAO_IGUAL: 'MULTIPLICACAO_IGUAL',
    NADA: 'NADA',
    NAO: 'NAO',
    NEGACAO: 'NEGACAO',
    NULO: 'NULO',
    NUMERO: 'NUMERO',
    OU: 'OU',
    PADRAO: 'PADRAO',
    PARA: 'PARA',
    PARENTESE_DIREITO: 'PARENTESE_DIREITO',
    PARENTESE_ESQUERDO: 'PARENTESE_ESQUERDO',
    PEGUE: 'PEGUE',
    PONTO: 'PONTO',
    PONTO_E_VIRGULA: 'PONTO_E_VIRGULA',
    QUEBRAR: 'QUEBRAR',
    RETORNA: 'RETORNA',
    SUBTRACAO: 'SUBTRACAO',
    SE: 'SE',
    SENAO: 'SENAO',
    SENÃO: 'SENÃO',
    SETA: 'SETA',
    SUPER: 'SUPER',
    SUSTAR: 'SUSTAR',
    TENDO: 'TENDO',
    TENTE: 'TENTE',
    TEXTO: 'TEXTO',
    TEXTO_MULTILINHAS: 'TEXTO_MULTILINHAS',
    TIPO: 'TIPO',
    VARIAVEL: 'VARIAVEL',
    VERDADEIRO: 'VERDADEIRO',
    VIRGULA: 'VIRGULA',
};

},{}],133:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    // Operadores aritméticos
    ADICAO: 'ADICAO',
    SUBTRACAO: 'SUBTRACAO',
    MULTIPLICACAO: 'MULTIPLICACAO',
    DIVISAO: 'DIVISAO',
    DIVISAO_INTEIRA: 'DIVISAO_INTEIRA',
    MODULO: 'MODULO',
    EXPONENCIACAO: 'EXPONENCIACAO',
    // Operadores relacionais
    IGUAL: 'IGUAL',
    DIFERENTE: 'DIFERENTE',
    MAIOR: 'MAIOR',
    MAIOR_IGUAL: 'MAIOR_IGUAL',
    MENOR: 'MENOR',
    MENOR_IGUAL: 'MENOR_IGUAL',
    // Operadores lógicos
    E: 'E',
    OU: 'OU',
    XOU: 'XOU',
    NAO: 'NAO',
    NEGACAO: 'NEGACAO',
    // Atribuição
    SETA_ATRIBUICAO: 'SETA_ATRIBUICAO',
    // Pontuação
    PARENTESE_ESQUERDO: 'PARENTESE_ESQUERDO',
    PARENTESE_DIREITO: 'PARENTESE_DIREITO',
    COLCHETE_ESQUERDO: 'COLCHETE_ESQUERDO',
    COLCHETE_DIREITO: 'COLCHETE_DIREITO',
    VIRGULA: 'VIRGULA',
    DOIS_PONTOS: 'DOIS_PONTOS',
    QUEBRA_LINHA: 'QUEBRA_LINHA',
    // Literais
    NUMERO: 'NUMERO',
    TEXTO: 'TEXTO',
    IDENTIFICADOR: 'IDENTIFICADOR',
    // Estrutura do programa
    INICIO: 'INICIO',
    FIM: 'FIM',
    // Entrada / saída
    LER: 'LER',
    ESCREVER: 'ESCREVER',
    // Condicional
    SE: 'SE',
    ENTAO: 'ENTAO',
    SENAO: 'SENAO',
    FIMSE: 'FIMSE',
    // Laço enquanto
    ENQUANTO: 'ENQUANTO',
    FAZ: 'FAZ',
    FIMENQUANTO: 'FIMENQUANTO',
    // Token especial: 'enquanto' sem 'faz' no final da linha = fechamento do faz...enquanto
    FAZENQUANTO: 'FAZENQUANTO',
    // Laço para
    PARA: 'PARA',
    DE: 'DE',
    ATE: 'ATE',
    PASSO: 'PASSO',
    PROXIMO: 'PROXIMO',
    // Laço repete
    REPETE: 'REPETE',
    // Escolha
    ESCOLHE: 'ESCOLHE',
    CASO: 'CASO',
    DEFEITO: 'DEFEITO',
    FIMESCOLHE: 'FIMESCOLHE',
    // Tipos de variáveis
    INTEIRO: 'INTEIRO',
    REAL: 'REAL',
    LOGICO: 'LOGICO',
    CARACTER: 'CARACTER',
    // Modificadores de declaração
    CONSTANTE: 'CONSTANTE',
    VARIAVEL: 'VARIAVEL',
};

},{}],134:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    ADICAO: 'ADICAO',
    ATRIBUICAO: 'ATRIBUICAO',
    BIT_AND: 'BIT_AND',
    BIT_OR: 'BIT_OR',
    BIT_XOR: 'BIT_XOR',
    BIT_NOT: 'BIT_NOT',
    CADA: 'CADA',
    CASO: 'CASO',
    CHAVE_DIREITA: 'CHAVE_DIREITA',
    CHAVE_ESQUERDA: 'CHAVE_ESQUERDA',
    CLASSE: 'CLASSE',
    COLCHETE_DIREITO: 'COLCHETE_DIREITO',
    COLCHETE_ESQUERDO: 'COLCHETE_ESQUERDO',
    CONTINUA: 'CONTINUA',
    CONSTRUTOR: 'CONSTRUTOR',
    DOIS_PONTOS: 'DOIS_PONTOS',
    DIFERENTE: 'DIFERENTE',
    DIVISAO: 'DIVISAO',
    DIVISAO_INTEIRA: 'DIVISAO_INTEIRA',
    E: 'E',
    EM: 'EM',
    ENQUANTO: 'ENQUANTO',
    ENTAO: 'ENTAO',
    EOF: 'EOF',
    ESCOLHA: 'ESCOLHA',
    FIM: 'FIM',
    IMPRIMA: 'IMPRIMA',
    EXPONENCIACAO: 'EXPONENCIACAO',
    FALSO: 'FALSO',
    FAZER: 'FAZER',
    FINALMENTE: 'FINALMENTE',
    FUNCAO: 'FUNCAO',
    FUNÇÃO: 'FUNÇÃO',
    IDENTIFICADOR: 'IDENTIFICADOR',
    IGUAL: 'IGUAL',
    IGUAL_IGUAL: 'IGUAL_IGUAL',
    IMPORTAR: 'IMPORTAR',
    INICIO: 'INICIO',
    INTERROGACAO: 'INTERROGACAO',
    ISTO: 'ISTO',
    LEIA: 'LEIA',
    LOCAL: 'LOCAL',
    MAIOR: 'MAIOR',
    MAIOR_IGUAL: 'MAIOR_IGUAL',
    MAIOR_MAIOR: 'MAIOR_MAIOR',
    MAIS_IGUAL: 'MAIS_IGUAL',
    MENOR: 'MENOR',
    MENOR_IGUAL: 'MENOR_IGUAL',
    MENOR_MENOR: 'MENOR_MENOR',
    MODULO: 'MODULO',
    MULTIPLICACAO: 'MULTIPLICACAO',
    NAO: 'NAO',
    NEGACAO: 'NEGACAO',
    NULO: 'NULO',
    NUMERO: 'NUMERO',
    OU: 'OU',
    PADRAO: 'PADRAO',
    PARA: 'PARA',
    PARENTESE_DIREITO: 'PARENTESE_DIREITO',
    PARENTESE_ESQUERDO: 'PARENTESE_ESQUERDO',
    PEGUE: 'PEGUE',
    PONTO: 'PONTO',
    PONTO_E_VIRGULA: 'PONTO_E_VIRGULA',
    COMPRIMENTO: 'COMPRIMENTO',
    CONCATENACAO: 'CONCATENACAO',
    QUEBRA_LINHA: 'QUEBRA_LINHA',
    RETORNE: 'RETORNE',
    SE: 'SE',
    SENAO: 'SENAO',
    SENÃO: 'SENÃO',
    SETA: 'SETA',
    SUBTRACAO: 'SUBTRACAO',
    SUPER: 'SUPER',
    QUEBRE: 'QUEBRE',
    TENTE: 'TENTE',
    TEXTO: 'TEXTO',
    VERDADEIRO: 'VERDADEIRO',
    VIRGULA: 'VIRGULA',
};

},{}],135:[function(require,module,exports){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Em Tenda, isto é implementado em https://github.com/gabrielbrunop/tenda/blob/main/crates/scanner/src/token.rs#L42.
exports.default = {
    ADICAO: 'ADICAO',
    ATÉ: 'ATÉ',
    BIBLIOTECA_GLOBAL: 'BIBLIOTECA_GLOBAL',
    BIT_AND: 'BIT_AND',
    BIT_OR: 'BIT_OR',
    BIT_XOR: 'BIT_XOR',
    BIT_NOT: 'BIT_NOT',
    CADA: 'CADA',
    CASO: 'CASO',
    CHAVE_DIREITA: 'CHAVE_DIREITA',
    CHAVE_ESQUERDA: 'CHAVE_ESQUERDA',
    COLCHETE_DIREITO: 'COLCHETE_DIREITO',
    COLCHETE_ESQUERDO: 'COLCHETE_ESQUERDO',
    COMENTARIO: 'COMENTARIO',
    COMO: 'COMO',
    CONSTRUTOR: 'CONSTRUTOR',
    CONTINUA: 'CONTINUA',
    DECREMENTAR: 'DECREMENTAR',
    DIFERENTE: 'DIFERENTE',
    DIVISAO: 'DIVISAO',
    DIVISAO_INTEIRA: 'DIVISAO_INTEIRA',
    DOIS_PONTOS: 'DOIS_PONTOS',
    E: 'E',
    É: 'É',
    EM: 'EM',
    ENQUANTO: 'ENQUANTO',
    ENTÃO: 'ENTÃO',
    ENTRADA: 'ENTRADA',
    EOF: 'EOF',
    ESCOLHA: 'ESCOLHA',
    EXIBA: 'EXIBA',
    EXPONENCIACAO: 'EXPONENCIACAO',
    EXPRESSAO_REGULAR: 'EXPRESSAO_REGULAR',
    FALSO: 'FALSO',
    FAÇA: 'FAÇA',
    FIM: 'FIM',
    FINALMENTE: 'FINALMENTE',
    FUNÇÃO: 'FUNÇÃO',
    IDENTIFICADOR: 'IDENTIFICADOR',
    IGUAL: 'IGUAL',
    IGUAL_IGUAL: 'IGUAL_IGUAL',
    IMPORTAR: 'IMPORTAR',
    INCREMENTAR: 'INCREMENTAR',
    INFINITO: 'INFINITO',
    ISTO: 'ISTO',
    LEIA: 'LEIA',
    LISTA: 'LISTA',
    MAIOR: 'MAIOR',
    MAIOR_IGUAL: 'MAIOR_IGUAL',
    MAIOR_MAIOR: 'MAIOR_MAIOR',
    MATEMÁTICA: 'MATEMÁTICA',
    MENOR: 'MENOR',
    MENOR_IGUAL: 'MENOR_IGUAL',
    MENOR_MENOR: 'MENOR_MENOR',
    MODULO: 'MODULO',
    MULTIPLICACAO: 'MULTIPLICACAO',
    NADA: 'NADA',
    NAN: 'NAN',
    NÃO: 'NÃO',
    NEGACAO: 'NEGACAO',
    NUMERO: 'NUMERO',
    NÚMERO: 'NÚMERO',
    OU: 'OU',
    PADRAO: 'PADRAO',
    PADRÃO: 'PADRÃO',
    PARA: 'PARA',
    PARENTESE_DIREITO: 'PARENTESE_DIREITO',
    PARENTESE_ESQUERDO: 'PARENTESE_ESQUERDO',
    PAUSA: 'PAUSA',
    PEGUE: 'PEGUE',
    PONTO: 'PONTO',
    PONTO_E_VIRGULA: 'PONTO_E_VIRGULA',
    RETORNA: 'RETORNA',
    SUBTRACAO: 'SUBTRACAO',
    SE: 'SE',
    SEJA: 'SEJA',
    SENAO: 'SENAO',
    SENÃO: 'SENÃO',
    SUPER: 'SUPER',
    SUSTAR: 'SUSTAR',
    TEM: 'TEM',
    TENDO: 'TENDO',
    TENTE: 'TENTE',
    TEXTO: 'TEXTO',
    TIPO: 'TIPO',
    VARIAVEL: 'VARIAVEL',
    VERDADEIRO: 'VERDADEIRO',
    VIRGULA: 'VIRGULA',
};

},{}],136:[function(require,module,exports){
(function (process,global){(function (){
module.exports = process.hrtime || hrtime

// polyfil for window.performance.now
var performance = global.performance || {}
var performanceNow =
  performance.now        ||
  performance.mozNow     ||
  performance.msNow      ||
  performance.oNow       ||
  performance.webkitNow  ||
  function(){ return (new Date()).getTime() }

// generate timestamp or delta
// see http://nodejs.org/api/process.html#process_process_hrtime
function hrtime(previousTimestamp){
  var clocktime = performanceNow.call(performance)*1e-3
  var seconds = Math.floor(clocktime)
  var nanoseconds = Math.floor((clocktime%1)*1e9)
  if (previousTimestamp) {
    seconds = seconds - previousTimestamp[0]
    nanoseconds = nanoseconds - previousTimestamp[1]
    if (nanoseconds<0) {
      seconds--
      nanoseconds += 1e9
    }
  }
  return [seconds,nanoseconds]
}
}).call(this)}).call(this,require('_process'),typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {})
},{"_process":137}],137:[function(require,module,exports){
// shim for using process in browser
var process = module.exports = {};

// cached from whatever global is present so that test runners that stub it
// don't break things.  But we need to wrap it in a try catch in case it is
// wrapped in strict mode code which doesn't define any globals.  It's inside a
// function because try/catches deoptimize in certain engines.

var cachedSetTimeout;
var cachedClearTimeout;

function defaultSetTimout() {
    throw new Error('setTimeout has not been defined');
}
function defaultClearTimeout () {
    throw new Error('clearTimeout has not been defined');
}
(function () {
    try {
        if (typeof setTimeout === 'function') {
            cachedSetTimeout = setTimeout;
        } else {
            cachedSetTimeout = defaultSetTimout;
        }
    } catch (e) {
        cachedSetTimeout = defaultSetTimout;
    }
    try {
        if (typeof clearTimeout === 'function') {
            cachedClearTimeout = clearTimeout;
        } else {
            cachedClearTimeout = defaultClearTimeout;
        }
    } catch (e) {
        cachedClearTimeout = defaultClearTimeout;
    }
} ())
function runTimeout(fun) {
    if (cachedSetTimeout === setTimeout) {
        //normal enviroments in sane situations
        return setTimeout(fun, 0);
    }
    // if setTimeout wasn't available but was latter defined
    if ((cachedSetTimeout === defaultSetTimout || !cachedSetTimeout) && setTimeout) {
        cachedSetTimeout = setTimeout;
        return setTimeout(fun, 0);
    }
    try {
        // when when somebody has screwed with setTimeout but no I.E. maddness
        return cachedSetTimeout(fun, 0);
    } catch(e){
        try {
            // When we are in I.E. but the script has been evaled so I.E. doesn't trust the global object when called normally
            return cachedSetTimeout.call(null, fun, 0);
        } catch(e){
            // same as above but when it's a version of I.E. that must have the global object for 'this', hopfully our context correct otherwise it will throw a global error
            return cachedSetTimeout.call(this, fun, 0);
        }
    }


}
function runClearTimeout(marker) {
    if (cachedClearTimeout === clearTimeout) {
        //normal enviroments in sane situations
        return clearTimeout(marker);
    }
    // if clearTimeout wasn't available but was latter defined
    if ((cachedClearTimeout === defaultClearTimeout || !cachedClearTimeout) && clearTimeout) {
        cachedClearTimeout = clearTimeout;
        return clearTimeout(marker);
    }
    try {
        // when when somebody has screwed with setTimeout but no I.E. maddness
        return cachedClearTimeout(marker);
    } catch (e){
        try {
            // When we are in I.E. but the script has been evaled so I.E. doesn't  trust the global object when called normally
            return cachedClearTimeout.call(null, marker);
        } catch (e){
            // same as above but when it's a version of I.E. that must have the global object for 'this', hopfully our context correct otherwise it will throw a global error.
            // Some versions of I.E. have different rules for clearTimeout vs setTimeout
            return cachedClearTimeout.call(this, marker);
        }
    }



}
var queue = [];
var draining = false;
var currentQueue;
var queueIndex = -1;

function cleanUpNextTick() {
    if (!draining || !currentQueue) {
        return;
    }
    draining = false;
    if (currentQueue.length) {
        queue = currentQueue.concat(queue);
    } else {
        queueIndex = -1;
    }
    if (queue.length) {
        drainQueue();
    }
}

function drainQueue() {
    if (draining) {
        return;
    }
    var timeout = runTimeout(cleanUpNextTick);
    draining = true;

    var len = queue.length;
    while(len) {
        currentQueue = queue;
        queue = [];
        while (++queueIndex < len) {
            if (currentQueue) {
                currentQueue[queueIndex].run();
            }
        }
        queueIndex = -1;
        len = queue.length;
    }
    currentQueue = null;
    draining = false;
    runClearTimeout(timeout);
}

process.nextTick = function (fun) {
    var args = new Array(arguments.length - 1);
    if (arguments.length > 1) {
        for (var i = 1; i < arguments.length; i++) {
            args[i - 1] = arguments[i];
        }
    }
    queue.push(new Item(fun, args));
    if (queue.length === 1 && !draining) {
        runTimeout(drainQueue);
    }
};

// v8 likes predictible objects
function Item(fun, array) {
    this.fun = fun;
    this.array = array;
}
Item.prototype.run = function () {
    this.fun.apply(null, this.array);
};
process.title = 'browser';
process.browser = true;
process.env = {};
process.argv = [];
process.version = ''; // empty string to avoid regexp issues
process.versions = {};

function noop() {}

process.on = noop;
process.addListener = noop;
process.once = noop;
process.off = noop;
process.removeListener = noop;
process.removeAllListeners = noop;
process.emit = noop;
process.prependListener = noop;
process.prependOnceListener = noop;

process.listeners = function (name) { return [] }

process.binding = function (name) {
    throw new Error('process.binding is not supported');
};

process.cwd = function () { return '/' };
process.chdir = function (dir) {
    throw new Error('process.chdir is not supported');
};
process.umask = function() { return 0; };

},{}]},{},[1])(1)
});
