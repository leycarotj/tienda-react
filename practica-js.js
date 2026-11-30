// ==========================================
// RETO 1: Funciones, parámetros y return
// ==========================================
function calcularTotal(precio, cantidad) {
  const total = precio * cantidad;
  return total;
}

function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) return "No se puede dividir entre cero";
  return a / b;
}

function calcularPromedio(nota1, nota2, nota3) {
  return (nota1 + nota2 + nota3) / 3;
}

/*
Pregunta de control — Diferencia entre console.log() y return:
console.log() solo muestra un mensaje por pantalla en la consola para depurar o visualizar,
pero no entrega ningún valor a quien llamó la función. En cambio, return devuelve un dato real
fuera de la función para guardarlo en una variable, reutilizarlo o pasarlo a otra operación.
*/

console.log("Total:", calcularTotal(50000, 3));
console.log("Suma:", sumar(12, 8));
console.log("Resta:", restar(20, 7));
console.log("Multiplicación:", multiplicar(6, 4));
console.log("División:", dividir(30, 5));
console.log("Promedio:", calcularPromedio(4.0, 4.5, 5.0));

// ==========================================
// RETO 2: Funciones flecha
// ==========================================
const aplicarIva = precio => precio * 1.19;
const cuadrado = numero => numero * numero;
const esMayorEdad = edad => edad >= 18;
const nombreCompleto = (nombre, apellido) => `${nombre} ${apellido}`;

console.log("IVA 50000:", aplicarIva(50000));
console.log("Cuadrado de 5:", cuadrado(5));
console.log("¿Mayor de edad (18)?:", esMayorEdad(18));
console.log("Nombre completo:", nombreCompleto("Leidy", "Trujillo"));