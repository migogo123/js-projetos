# Gigassegundo

Bem-vindo ao Gigassegundo no percurso JavaScript do Exercism.
Se precisares de ajuda para correr os testes ou para submeter o teu código, consulta o `HELP.md`.

## Introduction

A forma como medimos o tempo é um bocado confusa.
Um minuto tem 60 segundos e uma hora tem 60 minutos.
Isto vem da antiga Babilónia, onde o 60 era a base do sistema de numeração.
Um dia tem 24 horas, uma semana tem 7 dias, e quantos dias tem um mês?
Bom, o número de dias de um mês depende não só do mês em questão, mas também do tipo de calendário usado no país onde vives.

E se, em vez disso, usássemos apenas segundos para expressar intervalos de tempo?
Assim, podemos usar os prefixos do sistema métrico para escrever grandes números de segundos em quantidades mais fáceis de compreender.

- Uma receita pode explicar que tens de deixar os brownies no forno durante dois quilosegundos (ou seja, dois mil segundos).
- Talvez tu e a tua família viajassem até um lugar exótico durante dois megassegundos (ou seja, dois milhões de segundos).
- E se tu e o teu cônjuge estivessem casados há _mil milhões_ de segundos, celebrariam o vosso aniversário de um gigassegundo.

~~~~exercism/note
Se algum dia colonizarmos Marte ou outro planeta qualquer, medir o tempo vai ficar ainda mais confuso.
Quando alguém diz «ano», está a referir-se a um ano na Terra ou a um ano em Marte?

A ideia para este exercício veio do romance de ficção científica ["A Deepness in the Sky"][vinge-novel], do autor Vernor Vinge.
Nele, o autor usa o sistema métrico como base para medir o tempo.

[vinge-novel]: https://www.tor.com/2017/08/03/science-fiction-with-something-for-everyone-a-deepness-in-the-sky-by-vernor-vinge/
~~~~

## Instructions

A tua tarefa é determinar a data e a hora um gigassegundo depois de uma determinada data.

Um gigassegundo é mil milhões de segundos.
Ou seja, é o número um seguido de nove zeros.

Se tivesses nascido a _24 de janeiro de 2015, às 22:00 (10:00:00 da noite)_, a _2 de outubro de 2046, às 23:46:40 (11:46:40 da noite)_, terias um gigassegundo de idade.

## Notas

O parâmetro de entrada e o valor devolvido da função `gigasecond` são do tipo [Date][date-link].

É possível devolver um valor correto para este exercício alterando o argumento da função da solução. Apesar de haver casos de uso legítimos para alterar argumentos de funções, isso costuma ser indesejável e, neste exercício, é claramente inesperado. Por isso, o conjunto de testes tem um teste que falha caso o argumento tenha sido alterado depois da execução da função.

[date-link]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date

## Source

### Created by

- @rchavarria

### Contributed to by

- @ankorGH
- @draalger
- @jagdish-15
- @kytrinyx
- @matthewmorgan
- @paparomeo
- @ryanplusplus
- @SleeplessByte
- @trvrfrd
- @xarxziux

### Based on

Chapter 9 in Chris Pine's online Learn to Program tutorial. - https://pine.fm/LearnToProgram/chap_09.html