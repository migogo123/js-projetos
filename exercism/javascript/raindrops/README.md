# Gotas de chuva

Bem-vindo ao Gotas de chuva no percurso JavaScript do Exercism.
Se precisares de ajuda para correr os testes ou para submeter o teu código, consulta o `HELP.md`.

## Introduction

Gotas de chuva é uma versão um pouco mais complexa do desafio FizzBuzz, uma pergunta clássica de entrevista.

## Instructions

A tua tarefa é converter um número nos sons de gotas de chuva correspondentes.

Se um número:

- for divisível por 3, adiciona "Pling" ao resultado.
- for divisível por 5, adiciona "Plang" ao resultado.
- for divisível por 7, adiciona "Plong" ao resultado.
- **não for** divisível por 3, 5 ou 7, o resultado deve ser o número como uma string.

## Exemplos

- 28 é divisível por 7, mas não por 3 nem por 5, por isso o resultado seria `"Plong"`.
- 30 é divisível por 3 e por 5, mas não por 7, por isso o resultado seria `"PlingPlang"`.
- 34 não é divisível por 3, 5 nem 7, por isso o resultado seria `"34"`.

~~~~exercism/note
Uma forma comum de testar se um número é divisível por outro é comparar o [resto][remainder] ou o [módulo][modulo] com zero.
A maioria das linguagens fornece operadores ou funções para um (ou ambos) destes.

[remainder]: https://exercism.org/docs/programming/operators/remainder
[modulo]: https://en.wikipedia.org/wiki/Modulo_operation
~~~~

## Source

### Created by

- @matthewmorgan

### Contributed to by

- @ankorGH
- @cmccandless
- @JesseSingleton
- @ovidiu141
- @rchavarria
- @ryanplusplus
- @SleeplessByte

### Based on

A variation on FizzBuzz, a famous technical interview question that is intended to weed out potential candidates. That question is itself derived from Fizz Buzz, a popular children's game for teaching division. - https://en.wikipedia.org/wiki/Fizz_buzz