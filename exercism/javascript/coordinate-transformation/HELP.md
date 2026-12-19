# Help

## Correr os testes

## Preparação

Segue as [instruções de instalação para JavaScript][docs-exercism-javascript] para instalares as dependências necessárias.

## Requisitos

Instala as dependências do exercício:

```shell
corepack pnpm install
```

Se o `corepack` se queixar de não estar ativado, podes ativá-lo executando:

```bash
corepack enable pnpm
```

## Fazer passar o conjunto de testes

Todos os exercícios incluem um conjunto de testes que te ajuda a validar a tua solução antes de a submeteres.
Podes executar estes testes abrindo uma linha de comandos na pasta do exercício e executando:

```bash
corepack pnpm test
```

Em alguns conjuntos de testes, todos os testes, exceto o primeiro, estão ignorados.

Assim que conseguires passar num teste, podes ativar o seguinte mudando `xtest` para `test`.

## Escrever testes personalizados

Se quiseres escrever testes adicionais e personalizados, cria um ficheiro novo, `custom.spec.js`, e submete-o juntamente com a tua solução:

```shell
exercism submit numbers.js custom.spec.js
```

[docs-exercism-javascript]: https://exercism.org/docs/tracks/javascript/installation

## Submeter a tua solução

Podes submeter a tua solução com o comando `exercism submit coordinate-transformation.js`.
Este comando envia a tua solução para o site do Exercism e imprime o URL da página da solução.

É possível submeter uma solução incompleta, o que te permite:

- Ver como outras pessoas resolveram o exercício
- Pedir ajuda a um mentor

## Precisas de ajuda?

Se quiseres ajuda para resolver o exercício, consulta as seguintes páginas:

- A [documentação do percurso JavaScript](https://exercism.org/docs/tracks/javascript)
- A [categoria de programação do percurso JavaScript no fórum](https://exercism.org/forum/search?q=track:javascript)
- A [categoria de programação do Exercism no fórum](https://exercism.org/forum/programming)
- As [Perguntas Frequentes](https://exercism.org/docs/using/faqs)

Se esses recursos não forem suficientes, podes submeter a tua solução (incompleta) para pedir mentoria.

Se tiveres dificuldades, podes recorrer a um dos seguintes recursos:

- [/r/javascript](https://www.reddit.com/r/javascript) é o subreddit de JavaScript.
- O [StackOverflow](https://stackoverflow.com/questions/tagged/javascript+exercism) podes usá-lo para procurar o teu problema e ver se já foi respondido. Também podes fazer perguntas e responder às dos outros.
- O [Registo de problemas do Github](https://github.com/exercism/javascript/issues) é onde acompanhamos o desenvolvimento e a manutenção dos exercícios de JavaScript no Exercism. Mas se nenhuma das ligações acima te ajudar, podes abrir um problema aqui.