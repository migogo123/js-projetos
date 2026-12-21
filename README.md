# js-projetos

Mini-projetos em **JavaScript puro** (sem frameworks) para aprender a linguagem passo a passo — do DOM e eventos até `fetch` e `async/await`.

O percurso tem três partes:

1. **Exercism** — exercícios curtos com testes para dominar a sintaxe.
2. **JavaScript30** — projetos guiados no browser para aprender o DOM e as APIs do JS.
3. **Mini-projetos próprios** — feitos de raiz, cada um com demo no GitHub Pages.

**Legenda:** ✅ Feito · 🔜 Por fazer

## 1. Exercism

Exercícios da [track de JavaScript do Exercism](https://exercism.org/tracks/javascript), em [`exercism/javascript/`](exercism/javascript).

| Exercício | O que treina | Estado |
|-----------|--------------|--------|
| [lasagna](exercism/javascript/lasagna) | Funções, constantes | ✅ |
| [freelancer-rates](exercism/javascript/freelancer-rates) | Números e aritmética | ✅ |
| [annalyns-infiltration](exercism/javascript/annalyns-infiltration) | Booleanos | ✅ |
| [line-up](exercism/javascript/line-up) | Template strings | ✅ |
| [elyses-enchantments](exercism/javascript/elyses-enchantments) | Arrays | ✅ |
| [vehicle-purchase](exercism/javascript/vehicle-purchase) | Condicionais e comparações | ✅ |
| [poetry-club-door-policy](exercism/javascript/poetry-club-door-policy) | Métodos de strings | ✅ |
| [bird-watcher](exercism/javascript/bird-watcher) | Ciclos `for` | ✅ |
| [mixed-juices](exercism/javascript/mixed-juices) | `while` e `switch` | ✅ |
| [leap](exercism/javascript/leap) | Lógica booleana | ✅ |
| [pascals-triangle](exercism/javascript/pascals-triangle) | Arrays aninhados | ✅ |
| [anagram](exercism/javascript/anagram) | Strings, `sort`, `filter` | ✅ |
| [camicia](exercism/javascript/camicia) | Simulação com estado e ciclos | ✅ |
| [raindrops](exercism/javascript/raindrops) | Resto da divisão e construção de strings | ✅ |
| [matching-brackets](exercism/javascript/matching-brackets) | Pilha (stack) com `push` e `pop` | ✅ |
| [twelve-days](exercism/javascript/twelve-days) | Ciclos aninhados, `switch`, parâmetros com valor por omissão | ✅ |
| [gigasecond](exercism/javascript/gigasecond) | Datas com `Date` e `getTime` | ✅ |
| [nth-prime](exercism/javascript/nth-prime) | Números primos, ciclos `while` e erros com `throw` | ✅ |
| [high-score-board](exercism/javascript/high-score-board) | Objetos: adicionar, apagar e percorrer chaves com `for...in` | ✅ |
| [rotational-cipher](exercism/javascript/rotational-cipher) | Códigos de caracteres com `charCodeAt` e `fromCharCode`, regex | ✅ |
| [isbn-verifier](exercism/javascript/isbn-verifier) | Validar strings com regex, ciclo `for...of` e somas com pesos | ✅ |
| [roman-numerals](exercism/javascript/roman-numerals) | Arrays de pares com destructuring, `for...of` e `while` | ✅ |
| [saddle-points](exercism/javascript/saddle-points) | Matrizes: percorrer linhas e colunas com `map`, `Math.max` e `Math.min` com spread | ✅ |
| [transpose](exercism/javascript/transpose) | Matrizes de strings: `padEnd`, `unshift` e percorrer colunas | ✅ |
| [amusement-park](exercism/javascript/amusement-park) | Objetos, `null` vs `undefined` e optional chaining `?.` | ✅ |
| [tournament](exercism/javascript/tournament) | Objetos como tabela de dados, `split`, `switch`, `sort` com desempate e `padStart` | ✅ |
| [lucky-numbers](exercism/javascript/lucky-numbers) | Conversão de tipos com `Number` e `String`, valores truthy e falsy | ✅ |
| [lasagna-master](exercism/javascript/lasagna-master) | Parâmetros com valor por omissão, `for...of`, `for...in` e copiar objetos com `structuredClone` | ✅ |
| [elyses-destructured-enchantments](exercism/javascript/elyses-destructured-enchantments) | Destructuring de arrays e objetos, trocar valores e mudar nomes | ✅ |
| [fruit-picker](exercism/javascript/fruit-picker) | Callbacks: passar funções como argumentos e `import`/`export` | ✅ |
| [coordinate-transformation](exercism/javascript/coordinate-transformation) | Closures: funções que devolvem funções, composição e memoização | ✅ |
| [elyses-looping-enchantments](exercism/javascript/elyses-looping-enchantments) | Percorrer arrays com `forEach` e `for...of` | ✅ |

### Como testar

```bash
cd exercism/javascript/<exercício>
npm install
npm test
```

## 2. JavaScript30

Seleção de projetos do [JavaScript30](https://javascript30.com), focada na linguagem e no DOM.

| Dia | Projeto | O que treina | Estado |
|-----|---------|--------------|--------|
| 01 | Drum Kit | Eventos de teclado, `querySelector` | 🔜 |
| 02 | JS + CSS Clock | `Date`, `setInterval`, estilos | 🔜 |
| 04 | Array Cardio 1 | `map`, `filter`, `sort`, `reduce` | 🔜 |
| 07 | Array Cardio 2 | `some`, `every`, `find`, `findIndex` | 🔜 |
| 09 | Dev Tools Domination | Debug com a consola | 🔜 |
| 14 | References vs Copying | Referências de objetos e arrays | 🔜 |
| 06 | Type Ahead | `fetch`, filtros, regex | 🔜 |
| 10 | Hold Shift and Check Checkboxes | Lógica com estado | 🔜 |
| 15 | LocalStorage | `localStorage`, event delegation | 🔜 |
| 18 | Adding Up Times with Reduce | `reduce` | 🔜 |
| 25 | Event Capture & Bubbling | Propagação de eventos | 🔜 |
| 29 | Countdown Timer | Temporizadores | 🔜 |
| 30 | Whack-a-Mole *(extra)* | Junta tudo num mini-jogo | 🔜 |

## 3. Mini-projetos próprios

Feitos de raiz, sem tutorial.

| #  | Projeto | O que treina | Demo | Estado |
|----|---------|--------------|------|--------|
| 01 | Calculadora | DOM, eventos de clique, condicionais | — | 🔜 |
| 02 | Adivinha o número / Pedra-papel-tesoura | `Math.random`, funções, estado | — | 🔜 |
| 03 | Lista de tarefas | Arrays, `map`/`filter`, `localStorage` | — | 🔜 |
| 04 | Quiz | Arrays de objetos, iteração, pontuação | — | 🔜 |
| 05 | Temporizador Pomodoro | `setInterval`, `setTimeout` | — | 🔜 |
| 06 | App de meteorologia | `fetch`, `async/await`, JSON, erros | — | 🔜 |
| 07 | Jogo do galo / Snake | Lógica de jogo, eventos de teclado | — | 🔜 |

Os projetos do browser abrem-se pelo `index.html` de cada pasta, ou pela demo no link da tabela.

## Tecnologias

HTML · CSS · JavaScript (ES6+) · Jest (testes do Exercism)
