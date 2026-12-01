console.log("Завдання 1. Простий лічильник");
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

console.log("Завдання 2. Зворотний відлік");
let i = 10;
while (i >= 1) {
    console.log(i);
    i--;
}
console.log("Старт!");

console.log("Завдання 3. Парні числа");
for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}

console.log("Завдання 4. Сума чисел");
let sum = 0;
for (let i = 1; i <= 10; i++) {
    sum += i;
}
console.log("Сума:", sum);

console.log("Завдання 5. Таблиця множення");
for (let i = 1; i <= 10; i++) {
    console.log(`5 × ${i} = ${5 * i}`);
}

console.log("Завдання 6. Перебір символів");
let word = "JavaScript";
for (let letter of word) {
    console.log(letter);
}

console.log("Завдання 7. Оператор break");
for (let i = 1; i <= 20; i++) {
    if (i === 6) {
        break;
    }
    console.log(i);
}
