# Fila

Bem-vindo ao Fila no percurso JavaScript do Exercism.
Se precisares de ajuda para correr os testes ou para submeter o teu código, consulta o `HELP.md`.

## Introduction

O teu amigo Yaʻqūb trabalha ao balcão de uma charcutaria na cidade, a cortar, a pesar e a embrulhar encomendas para uma fila de clientes com fome que cresce a cada dia.

Os clientes à espera estão a começar a perder a noção de quem é o próximo, por isso ele quer senhas numeradas que possam usar para acompanhar a ordem em que chegam.

Para que os clientes se sintam especiais, ele não quer que a senha tenha apenas um número. Devem receber uma frase em inglês como deve ser, com o seu nome e o seu número.

## Instructions

Dado um nome e um número, a tua tarefa é produzir uma frase que use esse nome e esse número como [numeral ordinal][ordinal-numeral].
O Yaʻqūb espera usar números de 1 a 999.

Regras:

- Números terminados em 1 (exceto os terminados em 11) → `"st"`
- Números terminados em 2 (exceto os terminados em 12) → `"nd"`
- Números terminados em 3 (exceto os terminados em 13) → `"rd"`
- Todos os outros números → `"th"`

Exemplos:

- `"Mary", 1` → `"Mary, you are the 1st customer we serve today. Thank you!"`
- `"John", 12` → `"John, you are the 12th customer we serve today. Thank you!"`
- `"Dahir", 162` → `"Dahir, you are the 162nd customer we serve today. Thank you!"`

[ordinal-numeral]: https://en.wikipedia.org/wiki/Ordinal_numeral

## Source

### Created by

- @BNAndras

### Based on

mk-mxp, based on previous work from Exercism contributors codedge and neenjaw - https://forum.exercism.org/t/new-exercise-ordinal-numbers/19147