export function greet(name) {
    return `Привет, ${name}! Добро пожаловать в лабораторную работу.`;
}

export function add(a, b) {
    return a + b;
}

export function multiply(a, b) {
    return a * b;
}

export const PI = 3.14159;

export default function mainUtil() {
    return "Это default-экспорт модуля utils";
}