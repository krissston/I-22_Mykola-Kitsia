"use strict";

// 1. Парне чи непарне
{
  const input = prompt("1. Введіть ціле число:");
  const num = Number(input);

  if (input === null || input.trim() === "" || !Number.isInteger(num)) {
    console.log("Потрібно ввести ціле число");
  } else if (num % 2 === 0) {
    console.log(`Число ${num} парне`);
  } else {
    console.log(`Число ${num} непарне`);
  }
}

// 2. Знак числа
{
  const input = prompt("2. Введіть число:");
  const num = Number(input);

  if (input === null || input.trim() === "" || Number.isNaN(num)) {
    console.log("Потрібно ввести число");
  } else if (num > 0) {
    console.log(`Число ${num} додатне`);
  } else if (num < 0) {
    console.log(`Число ${num} від'ємне`);
  } else {
    console.log("Це нуль");
  }
}

// 3. Більше з двох чисел
{
  const rawA = prompt("3. Перше число:");
  const rawB = prompt("3. Друге число:");
  const a = Number(rawA);
  const b = Number(rawB);

  if (
    rawA === null || rawB === null ||
    rawA.trim() === "" || rawB.trim() === "" ||
    Number.isNaN(a) || Number.isNaN(b)
  ) {
    console.log("Введіть два коректні числа");
  } else if (a > b) {
    console.log(`Більше число: ${a}`);
  } else if (b > a) {
    console.log(`Більше число: ${b}`);
  } else {
    console.log("Числа рівні");
  }
}

// 4. Оцінка (1-12)
{
  const input = prompt("4. Введіть оцінку (1-12):");
  const score = Number(input);

  if (input === null || input.trim() === "" || !Number.isInteger(score) || score < 1 || score > 12) {
    console.log("Оцінка має бути цілим числом від 1 до 12");
  } else if (score <= 3) {
    console.log("Початковий рівень");
  } else if (score <= 6) {
    console.log("Середній рівень");
  } else if (score <= 9) {
    console.log("Достатній рівень");
  } else {
    console.log("Високий рівень");
  }
}

// 5. Пора року
{
  const input = prompt("5. Введіть номер місяця (1-12):");
  const month = Number(input);

  if (input === null || input.trim() === "" || !Number.isInteger(month)) {
    console.log("Такого місяця немає");
  } else if (month === 12 || month === 1 || month === 2) {
    console.log("Зима");
  } else if (month >= 3 && month <= 5) {
    console.log("Весна");
  } else if (month >= 6 && month <= 8) {
    console.log("Літо");
  } else if (month >= 9 && month <= 11) {
    console.log("Осінь");
  } else {
    console.log("Такого місяця немає");
  }
}

// 6. Порада щодо одягу
{
  const input = prompt("6. Температура (°C):");
  const t = Number(input);

  if (input === null || input.trim() === "" || Number.isNaN(t)) {
    console.log("Введіть температуру числом");
  } else if (t < -10) {
    console.log("Дуже холодно, краще залишитися вдома");
  } else if (t <= 0) {
    console.log("Зимова куртка, шапка й рукавиці");
  } else if (t <= 10) {
    console.log("Демісезонна куртка");
  } else if (t <= 20) {
    console.log("Светр або вітровка");
  } else {
    console.log("Футболка");
  }
}

// 7. Високосний рік
{
  const input = prompt("7. Введіть рік:");
  const year = Number(input);

  if (input === null || input.trim() === "" || !Number.isInteger(year)) {
    console.log("Введіть цілий рік");
  } else {
    const isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
    console.log(isLeap ? `${year} — високосний рік` : `${year} — звичайний рік`);
  }
}

// 8. Квиток у кіно
{
  const input = prompt("8. Введіть вік:");
  const age = Number(input);

  if (input === null || input.trim() === "" || Number.isNaN(age) || age < 0) {
    console.log("Некоректний вік");
  } else {
    const isWeekend = confirm("Сьогодні вихідний?");
    const isStudent = confirm("Ви студент?");
    const basePrice = isWeekend ? 200 : 150;

    if (age < 6) {
      console.log("Ціна квитка: 0 грн");
    } else {
      let discount = 0;
      if ((age >= 6 && age <= 17) || age >= 60) {
        discount = 0.3;
      }
      if (isStudent && discount < 0.2) {
        discount = 0.2;
      }
      console.log(`Ціна квитка: ${basePrice * (1 - discount)} грн`);
    }
  }
}

// 9. Вхід до системи
{
  const validLogin = "student";
  const validPass = "js2026";
  const rawLogin = prompt("9. Введіть логін:");

  if (rawLogin === null) {
    console.log("Вхід скасовано");
  } else {
    const login = rawLogin.trim().toLowerCase();
    if (login === "") {
      console.log("Логін не може бути порожнім");
    } else if (login !== validLogin) {
      console.log("Користувача не знайдено");
    } else {
      const pass = prompt("9. Введіть пароль:");
      if (pass === null) {
        console.log("Вхід скасовано");
      } else if (pass === validPass) {
        console.log(`Вітаємо, ${validLogin}!`);
      } else {
        console.log("Неправильний пароль");
      }
    }
  }
}

// 10. Трикутник
{
  const rA = prompt("10. Сторона a:");
  const rB = prompt("10. Сторона b:");
  const rC = prompt("10. Сторона c:");
  const a = Number(rA);
  const b = Number(rB);
  const c = Number(rC);

  if (
    rA === null || rB === null || rC === null ||
    rA.trim() === "" || rB.trim() === "" || rC.trim() === "" ||
    Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(c) ||
    a <= 0 || b <= 0 || c <= 0
  ) {
    console.log("Сторони мають бути додатними числами");
  } else if (!(a < b + c && b < a + c && c < a + b)) {
    console.log("Трикутник з такими сторонами не існує");
  } else {
    let type = "Різносторонній трикутник";
    if (a === b && b === c) {
      type = "Рівносторонній трикутник";
    } else if (a === b || a === c || b === c) {
      type = "Рівнобедрений трикутник";
    }

    const isRight =
      a * a + b * b === c * c ||
      a * a + c * c === b * b ||
      b * b + c * c === a * a;

    console.log(isRight ? `${type}, прямокутний` : type);
  }
}

// 11. Кошик і тернарний оператор
{
  const rawCount = prompt("11. Кількість товарів:");
  const rawSum = prompt("11. Сума замовлення, грн:");
  const count = Number(rawCount);
  const sum = Number(rawSum);

  if (
    rawCount === null || rawSum === null ||
    rawCount.trim() === "" || rawSum.trim() === "" ||
    !Number.isInteger(count) || count < 0 ||
    Number.isNaN(sum) || sum < 0
  ) {
    console.log("Некоректні дані");
  } else {
    const last1 = count % 10;
    const last2 = count % 100;
    let word = "товарів";

    if (last1 === 1 && last2 !== 11) {
      word = "товар";
    } else if ((last1 === 2 || last1 === 3 || last1 === 4) && !(last2 >= 12 && last2 <= 14)) {
      word = "товари";
    }

    const delivery = sum >= 1000 ? "безкоштовна" : "80 грн";
    console.log(`У кошику ${count} ${word}. Доставка: ${delivery}`);
  }
}

// 12. Виправлення помилок
{
  // а) Помилка: 18 <= age <= 60 рахує зліва направо (18 <= 75 -> false, false <= 60 -> true).
  const age = 75;
  if (age >= 18 && age <= 60) {
    console.log("Робочий вік");
  }

  // б) Помилка: = присвоює значення замість порівняння ===.
  const role = "user";
  if (role === "admin") {
    console.log("Панель адміністратора");
  }

  // в) Помилка: 0 — це falsy, тому if (count) йде в else при 0 товарах.
  const count = 0;
  if (count >= 0) {
    console.log(`На складі: ${count}`);
  } else {
    console.log("Кількість не вказано");
  }

  // г) Помилка: без фігурних дужок другий рядок виконується завжди.
  const isAdmin = false;
  if (isAdmin) {
    console.log("Доступ дозволено");
    console.log("Усі записи видалено");
  }

  // ґ) Помилка: score >= 60 стоїть першим і перехоплює 95.
  const score = 95;
  if (score >= 90) {
    console.log("Відмінно");
  } else if (score >= 75) {
    console.log("Добре");
  } else if (score >= 60) {
    console.log("Задовільно");
  }

  // д) Помилка: порівняння числа 5 з рядком '5' через === дає false.
  const answer = 5;
  if (answer === 5) {
    console.log("Правильно!");
  }
}

// 13. Закони де Моргана та іменовані умови
{
  const age = 20;
  const hasTicket = true;
  const isWeekend = false;
  const isHoliday = false;
  const x = 12;

  console.log("а):", !(age >= 18 && hasTicket), age < 18 || !hasTicket);
  console.log("б):", !(isWeekend || isHoliday), !isWeekend && !isHoliday);
  console.log("в):", !(x > 0 && x < 10), x <= 0 || x >= 10);

  const user = { age: 20, balance: 500, isBlocked: false };
  const price = 300;

  const isAdult = user.age >= 18;
  const canAfford = user.balance >= price;
  const isActive = !user.isBlocked;

  if (isAdult && canAfford && isActive) {
    console.log("Можна купити");
  }
}

// 14. Індекс маси тіла 
{
  const rawW = prompt("14. Вага, кг:");
  const rawH = prompt("14. Зріст, см:");

  if (rawW === null || rawH === null || rawW.trim() === "" || rawH.trim() === "") {
    console.log("Потрібно ввести вагу і зріст");
  } else {
    const weight = Number(rawW);
    const heightCm = Number(rawH);

    if (Number.isNaN(weight) || weight < 20 || weight > 300) {
      console.log("Вага має бути від 20 до 300 кг");
    } else if (Number.isNaN(heightCm) || heightCm < 50 || heightCm > 250) {
      console.log("Зріст має бути від 50 до 250 см");
    } else {
      const heightM = heightCm / 100;
      const bmi = weight / (heightM * heightM);
      let status = "ожиріння";

      if (bmi < 18.5) {
        status = "недостатня вага";
      } else if (bmi < 25) {
        status = "норма";
      } else if (bmi < 30) {
        status = "надлишкова вага";
      }

      console.log(`ІМТ ${bmi.toFixed(1)} — ${status}`);
    }
  }
}

// 15. Координатна площина
{
    const rawX = prompt("15. Координата x:");
    const rawY = prompt("15. Координата y:");
    const x = Number(rawX);
    const y = Number(rawY);
  
    const isEmpty = rawX === null || rawY === null || rawX.trim() === "" || rawY.trim() === "";
    const isInvalidNumber = Number.isNaN(x) || Number.isNaN(y);
  
    if (isEmpty || isInvalidNumber) {
      console.log("Введіть коректні числа x та y");
    } else {
      const isOrigin = x === 0 && y === 0;
      const isOnAxisY = x === 0 && y !== 0;
      const isOnAxisX = y === 0 && x !== 0;
  
      if (isOrigin) {
        console.log("Початок координат");
      } else if (isOnAxisY) {
        console.log("Точка лежить на осі Y");
      } else if (isOnAxisX) {
        console.log("Точка лежить на осі X");
      } else if (x > 0 && y > 0) {
        console.log("I чверть");
      } else if (x < 0 && y > 0) {
        console.log("II чверть");
      } else if (x < 0 && y < 0) {
        console.log("III чверть");
      } else {
        console.log("IV чверть");
      }
    }
  }
  
  // 16. Вартість доставки
  {
    const rawWeight = prompt("16. Вага посилки (0-30 кг):");
    const rawZone = prompt("16. Зона (1 - місто, 2 - область, 3 - Україна):");
    const rawSum = prompt("16. Сума замовлення, грн:");
  
    const weight = Number(rawWeight);
    const zone = Number(rawZone);
    const sum = Number(rawSum);
  
    const isEmpty =
      rawWeight === null || rawZone === null || rawSum === null ||
      rawWeight.trim() === "" || rawZone.trim() === "" || rawSum.trim() === "";
  
    if (isEmpty || Number.isNaN(weight) || Number.isNaN(sum)) {
      console.log("Введіть коректні дані");
    } else if (weight < 0 || weight > 30) {
      console.log("Вага має бути від 0 до 30 кг");
    } else if (!Number.isInteger(zone) || zone < 1 || zone > 3) {
      console.log("Зона має бути 1, 2 або 3");
    } else if (sum < 0) {
      console.log("Сума не може бути від'ємною");
    } else {
      let basePrice = 120;
      if (zone === 1) {
        basePrice = 60;
      } else if (zone === 2) {
        basePrice = 90;
      }
  
      const extraKg = weight > 2 ? Math.ceil(weight - 2) : 0;
      let total = basePrice + extraKg * 10;
  
      const isExpress = confirm("Потрібна термінова доставка?");
      if (isExpress) {
        total = total * 1.5;
      }
  
      const isFreeShipping = sum >= 2000 && !isExpress;
      if (isFreeShipping) {
        total = 0;
      }
  
      console.log(`Вартість доставки: ${total} грн`);
    }
  }
  
  // 17. Камінь, ножиці, папір
  {
    const rawChoice = prompt("17. Введіть: камінь, ножиці або папір:");
  
    if (rawChoice === null || rawChoice.trim() === "") {
      console.log("Вибір не зроблено");
    } else {
      const player = rawChoice.trim().toLowerCase();
      const isValidChoice = player === "камінь" || player === "ножиці" || player === "папір";
  
      if (!isValidChoice) {
        console.log("Введіть коректний варіант: камінь, ножиці або папір");
      } else {
        const random = Math.floor(Math.random() * 3);
        const computer = random === 0 ? "камінь" : random === 1 ? "ножиці" : "папір";
        const isDraw = player === computer;
        const isPlayerWin =
          (player === "камінь" && computer === "ножиці") ||
          (player === "ножиці" && computer === "папір") ||
          (player === "папір" && computer === "камінь");
  
        console.log(`Ваш вибір: ${player}, вибір комп'ютера: ${computer}`);
        if (isDraw) {
          console.log("Нічия");
        } else if (isPlayerWin) {
          console.log("Ви перемогли");
        } else {
          console.log("Переміг комп'ютер");
        }
      }
    }
  }
