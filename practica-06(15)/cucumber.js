{
    let colors = ["red", "green", "blue", "yellow", "black"];
    console.log("Завдання 1:");
    console.log(colors);
    console.log("Перший елемент:", colors[0]);
    console.log("Третій елемент:", colors[2]);
    console.log("Останній елемент:", colors[colors.length - 1]);
    console.log("Кількість елементів:", colors.length);
}

{
    let numbers = [10, 20, 30, 40, 50];
    numbers[0] = 100;
    numbers[2] = 300;
    console.log("Завдання 2:");
    console.log(numbers);
}

{
    let fruits = ["Apple", "Banana", "Orange"];
    console.log("Завдання 3:");
    console.log(fruits);

    fruits.push("Kiwi");
    console.log("Після push:", fruits);

    fruits.unshift("Mango");
    console.log("Після unshift:", fruits);

    fruits.pop();
    console.log("Після pop:", fruits);

    fruits.shift();
    console.log("Після shift:", fruits);
}

{
    let numbers = [5, 10, 15, 20, 25];
    console.log("Завдання 4:");
    let sum = 0;
    for (let num of numbers) {
        console.log(num);
        sum = sum + num;
    }
    console.log("Сума: " + sum);
}

{
    let student = {
        name: "Олександр",
        surname: "Шевченко",
        age: 18,
        group: "КН-21",
        isStudent: true
    };
    console.log("Завдання 5:");
    console.log(student);
    console.log(student.name);
    console.log(student.surname);
    console.log(student.age);
    console.log(student.group);
    console.log(student.isStudent);
}

{
    let phone = {
        brand: "Apple",
        model: "iPhone 15",
        price: 30000
    };
    phone.model = "iPhone 16";
    phone.price = 35000;
    phone.color = "Black";
    phone.memory = 256;
    delete phone.price;

    console.log("Завдання 6:");
    console.log(phone);
}

{
    let products = [
        { name: "Laptop", price: 25000 },
        { name: "Phone", price: 15000 },
        { name: "Monitor", price: 8000 }
    ];
    console.log("Завдання 7:");
    for (let product of products) {
        console.log(product.name + " — " + product.price + " грн");
    }
}