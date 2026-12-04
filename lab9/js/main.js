'use strict';

const output = document.querySelector('#console-output');
const hint = document.querySelector('#console-hint');

function printResult(label, value, tone = '') {
  const row = document.createElement('p');
  row.className = `output-row ${tone}`.trim();
  const key = document.createElement('span');
  key.className = 'output-key';
  key.textContent = label;
  const result = document.createElement('code');
  result.textContent = value;
  row.append(key, result);
  output.append(row);
}

function section(title) {
  console.group(`ЛР9 · ${title}`);
  const heading = document.createElement('h3');
  heading.textContent = title;
  output.append(heading);
}

function finish() {
  console.groupEnd();
  hint.hidden = true;
}

function runHoistingDemo() {
  section('Завдання 1. Ініціалізація та hoisting');
  console.log('var до ініціалізації:');
  console.log(a);
  printResult('console.log(a) до var a = 10', String(a));
  var a = 10;
  console.log('var після ініціалізації:', a);
  printResult('var a після ініціалізації', String(a));

  try {
    console.log(b);
  } catch (error) {
    console.log('let до ініціалізації:', error.name);
    printResult('let b до ініціалізації', error.name, 'error');
  }
  let b = 20;
  console.log('let після ініціалізації:', b);
  printResult('let b після ініціалізації', String(b));

  try {
    console.log(c);
  } catch (error) {
    console.log('const до ініціалізації:', error.name);
    printResult('const c до ініціалізації', error.name, 'error');
  }
  const c = 30;
  console.log('const після ініціалізації:', c);
  printResult('const c після ініціалізації', String(c));
  finish();
}

function runScopeDemo() {
  section('Завдання 2. Область видимості');
  function testScope() {
    if (true) {
      var x = 5;
      let y = 10;
      const z = 15;
    }
    console.log('var x після if:', x);
    printResult('var x поза if', String(x));
    try { console.log(y); } catch (error) {
      console.log('let y поза if:', error.name);
      printResult('let y поза if', error.name, 'error');
    }
    try { console.log(z); } catch (error) {
      console.log('const z поза if:', error.name);
      printResult('const z поза if', error.name, 'error');
    }
  }
  testScope();
  finish();
}

function runCoercionDemo() {
  section('Завдання 3. Приведення типів');
  const examples = [
    ['5 + "5"', 5 + '5'],
    ['"5" - 2', '5' - 2],
    ['true + false', true + false],
    ['null + 1', null + 1],
    ['undefined + 1', undefined + 1],
    ['0 == false', 0 == false], // eslint-disable-line eqeqeq
    ['0 === false', 0 === false]
  ];
  for (const [expression, value] of examples) {
    console.log(`${expression} →`, value);
    printResult(expression, String(value));
  }
  finish();
}

function runObjectDemo() {
  section('Завдання 4. const та Object.freeze()');
  const person = { name: 'John', age: 30 };
  person.age = 31;
  person.city = 'New York';
  console.log('Після зміни властивостей:', person);
  printResult('person після зміни age і city', JSON.stringify(person));
  try {
    person = { name: 'Alice', age: 25 }; // Демонстрація заборони переназначення const.
  } catch (error) {
    console.log('Переназначення const person:', error.name);
    printResult('переназначення person', error.name, 'error');
  }
  Object.freeze(person);
  const changed = Reflect.set(person, 'age', 32);
  const added = Reflect.set(person, 'country', 'Ukraine');
  console.log('Object.freeze(person):', Object.isFrozen(person));
  console.log('Спроба змінити age:', changed, 'об’єкт:', person);
  console.log('Спроба додати country:', added, 'об’єкт:', person);
  printResult('Object.isFrozen(person)', String(Object.isFrozen(person)));
  printResult('Reflect.set(age, 32)', String(changed));
  printResult('Reflect.set(country, Ukraine)', String(added));
  finish();
}

function checkType(value) {
  return typeof value;
}

function runTypeDemo() {
  section('Завдання 5. Функція checkType(value)');
  const values = [
    ['10', 10],
    ['"Hello"', 'Hello'],
    ['null', null],
    ['true', true],
    ['undefined', undefined],
    ['[]', []],
    ['{}', {}]
  ];
  for (const [label, value] of values) {
    const type = checkType(value);
    console.log(`checkType(${label}) →`, type);
    printResult(`checkType(${label})`, type);
  }
  finish();
}

const actions = {
  hoisting: runHoistingDemo,
  scope: runScopeDemo,
  coercion: runCoercionDemo,
  object: runObjectDemo,
  types: runTypeDemo
};

document.querySelectorAll('[data-run]').forEach((button) => {
  button.addEventListener('click', () => actions[button.dataset.run]());
});

document.querySelector('#clear-output').addEventListener('click', () => {
  output.replaceChildren();
  hint.hidden = false;
  console.clear();
});

// Функцію також можна викликати безпосередньо з консолі браузера.
window.checkType = checkType;
window.runLab9 = actions;
