import { greet, add, multiply, PI } from './utils.js';
import mainUtil from './utils.js';
import * as Utils from './utils.js';
import { square, cube, E } from './math.js';

console.log("=== Лабораторная работа №24: Современный JavaScript ===\n");

console.log("--- Шаг 6: Деструктуризация ---");

const colors = ['red', 'green', 'blue'];
const [firstColor, secondColor, thirdColor] = colors;
console.log(`Цвета: ${firstColor}, ${secondColor}, ${thirdColor}`);

const [, , third, fourth = 'yellow'] = colors;
console.log(`Пропуск и дефолт: ${third}, ${fourth}\n`);

const user = { name: 'Alice', age: 25, city: 'Moscow' };
const { name, age, country = 'Russia' } = user;
const { name: userName } = user;
console.log(`Объект: ${name}, ${age} лет. Страна: ${country}. Переименование: ${userName}`);

function printUserInfo({ name, age }) {
    console.log(`Функция (деконструкция): ${name}, ${age} лет`);
}
printUserInfo(user);

const product = { name: 'Laptop', price: 1200, category: 'Electronics', inStock: true };
function printProduct({ name, price, category, inStock }) {
    console.log(`Продукт: ${name} | Цена: $${price} | Категория: ${category} | В наличии: ${inStock}`);
}
printProduct(product);

console.log("------------------------\n");

console.log("--- Шаг 7: Spread и Rest ---");

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
console.log(`Объединение: ${[...arr1, ...arr2]}`);
console.log(`Копия: ${[...arr1]}`);
console.log(`Добавление: ${[0, ...arr1, 7]}`);

const person = { firstName: 'John', lastName: 'Doe' };
const address = { city: 'New York', zip: '10001' };
console.log(`Слияние объектов:`, { ...person, ...address });
console.log(`Переопределение:`, { ...person, lastName: 'Smith' });

function sum(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log(`Сумма (rest): ${sum(10, 20, 30)}`);

const [first, ...rest] = [10, 20, 30, 40];
console.log(`Деструктуризация с rest: first=${first}, rest=[${rest}]`);

const findMax = (...nums) => Math.max(...nums);
console.log(`Max из объединённых массивов: ${findMax(...arr1, ...arr2)}`);

const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
console.log(`Слияние объектов (практика):`, { ...obj1, ...obj2 });

console.log("------------------------\n");

console.log("--- Шаг 8: Модули ---");
console.log(greet('Студент'));
console.log(`add(5, 3) = ${add(5, 3)}, PI = ${PI}`);
console.log(`Default: ${mainUtil()}`);
console.log(`Utils.multiply(4, 5) = ${Utils.multiply(4, 5)}`);
console.log(`math.js: square(4)=${square(4)}, cube(2)=${cube(2)}, E=${E}`);

console.log("------------------------\n");

console.log("--- Шаг 9: Промисы ---");

const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => resolve("Промис выполнен успешно!"), 1000);
});
myPromise.then(res => console.log(res));

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
delay(500).then(() => console.log("Задержка 0.5 сек завершена"));

function fetchUserData(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            userId > 0 ? resolve({ id: userId, name: `User_${userId}` }) : reject("Неверный ID");
        }, 1500);
    });
}
fetchUserData(1).then(data => console.log('Данные пользователя:', data));

function checkInventory(item) {
    return new Promise((resolve, reject) => {
        const stock = { laptop: true, mouse: false, keyboard: true };
        setTimeout(() => {
            stock[item] 
                ? resolve(`Товар "${item}" в наличии!`) 
                : reject(`Товар "${item}" отсутствует на складе.`);
        }, 800);
    });
}

checkInventory('laptop').then(console.log).catch(console.error);
checkInventory('mouse').then(console.log).catch(console.error);

console.log("\n=== Все шаги завершены ===");