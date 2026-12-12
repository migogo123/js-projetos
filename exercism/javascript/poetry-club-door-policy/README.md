# Política de portas do clube de poesia

Bem-vindo ao Política de portas do clube de poesia no percurso JavaScript do Exercism.
Se precisares de ajuda para correr os testes ou para submeter o teu código, consulta o `HELP.md`.
Se ficares preso no exercício, consulta o `HINTS.md`, mas tenta resolvê-lo sem usares essas dicas primeiro :)

## Introduction

Uma _string_ é o tipo de dados de JavaScript para armazenar dados de texto.

## Criar uma string

Crias uma string ao envolver o texto em aspas simples ou aspas duplas.
No Exercism, usamos aspas simples.

<!-- prettier-ignore-start -->
```javascript
'Hello, World!'
"Hello, World!"
```
<!-- prettier-ignore-end -->

## Strings como listas de carateres

Podemos tratar uma string como uma lista de carateres em que o primeiro caráter tem o índice `0`.
Podes aceder a um caráter individual da string com parênteses retos (`[]`) e o índice da letra que queres obter.

```javascript
'cat'[1];
// => 'a'
```

Podes determinar o número de carateres de uma string acedendo à propriedade `length`.

```javascript
'cat'.length;
// => 3
```

## Concatenação e métodos

A forma mais simples de concatenar strings é usar o operador de adição `+`.

```javascript
'I like' + ' ' + 'cats.';
// => "I like cats."
```

As strings disponibilizam muitos métodos auxiliares; consulta a [documentação da MDN sobre métodos de string][mdn-string-methods] para veres a lista completa.
A lista seguinte mostra alguns auxiliares usados com frequência.

- [`toUpperCase`][mdn-to-upper-case] e [`toLowerCase`][mdn-to-lower-case] - alteram as maiúsculas e minúsculas de todos os carateres
- [`trim`][mdn-trim] - remove os espaços em branco no início e no fim
- [`includes`][mdn-includes], [`startsWith`][mdn-starts-with] e [`endsWith`][mdn-ends-with] - determinam se outra string faz parte da string dada
- [`slice`][mdn-slice] - extrai uma secção da string

Em JavaScript, as strings são imutáveis. Por isso, uma "modificação", por exemplo através de alguns dos métodos acima, cria sempre uma nova string.

[mdn-string-methods]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String#Instance_methods
[mdn-to-upper-case]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toUpperCase
[mdn-to-lower-case]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase
[mdn-trim]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/Trim
[mdn-slice]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice
[mdn-includes]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes
[mdn-starts-with]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/startsWith
[mdn-ends-with]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/endsWith

## Instructions

Abriu um novo clube de poesia na cidade e estás a pensar ir.
Como já houve incidentes no passado, o clube tem uma política de acesso à porta muito específica que tens de dominar antes de tentares entrar.

No clube de poesia há duas portas, uma da frente e uma de trás, e ambas estão vigiadas.
Para entrares, tens de descobrir a palavra-passe do dia.

A palavra-passe é sempre baseada num poema e pode ser obtida num processo de dois passos.

1. O guarda recita o poema, verso a verso, e tu tens de responder com uma letra adequada desse verso.
2. O guarda diz-te agora todas as letras com que respondeste de uma só vez, e tu tens de as escrever num papel com um formato específico.

Os detalhes do processo dependem da porta por onde estás a tentar entrar.

## 1. Obtém a primeira letra de uma frase

Para determinares as letras da palavra-passe da porta da frente, tens de responder com a primeira letra do verso do poema que o guarda te recita.

Para obterem uma palavra-passe bonita, os membros do clube de poesia gostam de usar poemas _acrósticos_.
Isto significa que a primeira letra de cada frase forma uma palavra.
Eis um exemplo de um dos seus escritores favoritos, Michael Lockwood.

```text
Stands so high
Huge hooves too
Impatiently waits for
Reins and harness
Eager to leave
```

Por isso, quando o guarda recita **Stands so high**, respondes **S**; quando o guarda recita **Huge hooves too**, respondes **H**.

Implementa a função `frontDoorResponse`, que recebe um verso do poema como argumento e devolve a primeira letra desse verso.

```javascript
frontDoorResponse('Stands so high');
// => "S"
```

## 2. Capitaliza uma palavra

Agora que tens todas as letras corretas, para obteres a palavra-passe da porta da frente só precisas de capitalizar a palavra corretamente.

Implementa a função `frontDoorPassword`, que aceita uma string (as letras combinadas que encontraste na tarefa 1) e devolve-a com a capitalização correta.

```javascript
frontDoorPassword('SHIRE');
// => "Shire"

frontDoorPassword('shire');
// => "Shire"
```

## 3. Obtém a última letra de uma frase

Para determinares as letras da palavra-passe da porta de trás, tens de responder com a última letra do verso do poema que o guarda te recita.

Os membros do clube de poesia são mesmo espertos.
O poema mencionado antes também é um _telesticho_, o que significa que a última letra de cada frase também forma uma palavra:

```text
Stands so high
Huge hooves too
Impatiently waits for
Reins and harness
Eager to leave
```

Quando o guarda recita **Stands so high**, respondes **h**; quando o guarda recita **Huge hooves too**, respondes **o**.

Repara que, por vezes, o guarda faz pausas estilísticas (sob a forma de espaços em branco) no início ou no fim de um verso.
Tens de ignorar essas pausas para obteres a letra correta.

Implementa a função `backDoorResponse`, que recebe um verso do poema como argumento e devolve a última letra desse verso que não seja um caráter de espaço em branco.

```javascript
backDoorResponse('Stands so high');
// => "h"

backDoorResponse('Stands so high   ');
// => "h"
```

## 4. Sê educado

Para entrares no clube de poesia pela porta de trás, tens de ser muito educado.
Por isso, para obteres a palavra-passe, desta vez tens de capitalizar a palavra corretamente e acrescentar `', please'` no fim.

Implementa a função `backDoorPassword`, que aceita uma string (as letras combinadas que encontraste na tarefa 3) e devolve a versão educada da palavra-passe capitalizada.

```javascript
backDoorPassword('horse');
// => "Horse, please"
```

## Source

### Created by

- @SleeplessByte

### Contributed to by

- @hayashi-ay
- @junedev
- @mmmmmrob