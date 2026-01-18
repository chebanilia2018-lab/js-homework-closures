'use strict';

/*
 * #1
 *
 * Створіть функцію, яка повертає функцію counter
 * має реалізувати лічильник за допомогою замикання:
 * функція може приймати число як аргумент counter(n)
 * якщо число передано у функцію - лічба починається із зазначеного числа
 * якщо ні - то лічба триває
 */

const counter = (function () {
  let count = 0; // змінна зберігається в замиканні

  return function (n) {
    if (typeof n === 'number') {
      count = n;
      return count;
    }

    let current = count;
    count = count + 1;
    return current;
  };
})();

// перевірка
console.log(counter());      // 0
console.log(counter());      // 1
console.log(counter(100));   // 100
console.log(counter());      // 101
console.log(counter());      // 102
console.log(counter(500));   // 500
console.log(counter());      // 501
console.log(counter());      // 502
console.log(counter(0));     // 0
console.log(counter());      // 0
console.log(counter());      // 1


/*
 * #2
 *
 * Створіть функцію, яка повертає counterFactory, яка має реалізувати три методи за допомогою замикання:
 * початкове значення лічильника - 0
 * counterFactory.value() - повертає значення лічильника
 * counterFactory.value(n) - встановлює значення лічильника, повертає нове значення
 * counterFactory.increment() - збільшує значення лічильника на 1
 * counterFactory.decrement() - зменшує значення лічильника на 1
 */

const counterFactory = (function () {
  let value = 0; // закрита змінна

  return {
    value: function (n) {
      if (typeof n === 'number') {
        value = n;
      }
      return value;
    },

    increment: function () {
      value = value + 1;
      return value;
    },

    decrement: function () {
      value = value - 1;
      return value;
    }
  };
})();

// перевірка
console.log(counterFactory.value()); // 0
counterFactory.increment();
counterFactory.increment();
counterFactory.increment();
console.log(counterFactory.value()); // 3
counterFactory.decrement();
counterFactory.decrement();
console.log(counterFactory.value()); // 1
console.log(counterFactory.value(100)); // 100
counterFactory.decrement();
console.log(counterFactory.value()); // 99
console.log(counterFactory.value(200)); // 200
counterFactory.increment();
console.log(counterFactory.value()); // 201
