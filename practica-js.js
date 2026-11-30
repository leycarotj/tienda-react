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

// ==========================================
// RETO 3: Arreglos y objetos
// ==========================================
const productos = [
  { id: 1, nombre: 'Mouse', precio: 50000, categoria: 'Perifericos', stock: 5 },
  { id: 2, nombre: 'Teclado', precio: 90000, categoria: 'Perifericos', stock: 0 },
  { id: 3, nombre: 'Monitor', precio: 650000, categoria: 'Pantallas', stock: 3 },
  { id: 4, nombre: 'Diadema Gamer', precio: 145000, categoria: 'Audio', stock: 7 },
  { id: 5, nombre: 'Webcam Full HD', precio: 120000, categoria: 'Perifericos', stock: 4 },
  { id: 6, nombre: 'Mousepad XL', precio: 35000, categoria: 'Accesorios', stock: 10 },
  { id: 7, nombre: 'Portátil Oficina', precio: 1850000, categoria: 'Computadores', stock: 2 },
  { id: 8, nombre: 'Parlantes USB', precio: 75000, categoria: 'Audio', stock: 0 },
  { id: 9, nombre: 'Base Refrigerante', precio: 65000, categoria: 'Accesorios', stock: 6 },
  { id: 10, nombre: 'Teclado Mecánico RGB', precio: 230000, categoria: 'Perifericos', stock: 4 }
];

// ==========================================
// RETO 4: forEach()
// ==========================================
productos.forEach((producto, indice) => {
  console.log(`${indice + 1}. ${producto.nombre} - $${producto.precio} - stock: ${producto.stock}`);
});

// ==========================================
// RETO 5: map()
// ==========================================
const nombres = productos.map(producto => producto.nombre);
const preciosConIva = productos.map(producto => producto.precio * 1.19);
const nombresMayuscula = productos.map(producto => producto.nombre.toUpperCase());
const resumenProductos = productos.map(producto => `${producto.nombre} cuesta $${producto.precio}`);

console.log("Nombres:", nombres);
console.log("Precios con IVA:", preciosConIva);
console.log("Nombres en mayúscula:", nombresMayuscula);
console.log("Resumen productos:", resumenProductos);

// ==========================================
// RETO 6: filter() y find()
// ==========================================
const disponibles = productos.filter(producto => producto.stock > 0);
const producto3 = productos.find(producto => producto.id === 3);

const mayoresA100Mil = productos.filter(producto => producto.precio > 100000);
const entre50MilY200Mil = productos.filter(
  producto => producto.precio >= 50000 && producto.precio <= 200000
);
const categoriaPerifericos = productos.filter(
  producto => producto.categoria === 'Perifericos'
);
const productoId5 = productos.find(producto => producto.id === 5);

function buscarProducto(id) {
  return productos.find(producto => producto.id === id);
}

console.log("Disponibles:", disponibles.length);
console.log("Producto id 3:", producto3);
console.log("Precio > $100.000:", mayoresA100Mil);
console.log("Precio entre $50.000 y $200.000:", entre50MilY200Mil);
console.log("Categoría Perifericos:", categoriaPerifericos);
console.log("Producto id 5:", productoId5);
console.log("Buscar id 7:", buscarProducto(7));

// ==========================================
// RETO 7: some(), every() y reduce()
// ==========================================
const hayAgotados = productos.some(producto => producto.stock === 0);
const hayMayorAUnMillon = productos.some(producto => producto.precio > 1000000);
const preciosValidos = productos.every(producto => producto.precio > 0);
const stockValido = productos.every(producto => producto.stock >= 0);
const valorInventario = productos.reduce(
  (total, producto) => total + producto.precio * producto.stock,
  0
);

console.log("¿Existe algún producto agotado?:", hayAgotados);
console.log("¿Existe algún producto con precio mayor a $1.000.000?:", hayMayorAUnMillon);
console.log("¿Todos los productos tienen precio mayor que cero?:", preciosValidos);
console.log("¿Todos los productos tienen stock mayor o igual que cero?:", stockValido);
console.log("Valor total del inventario:", valorInventario);

// ==========================================
// RETO 8: JavaScript moderno
// ==========================================
// 12.1 Template literals
console.log(`El producto ${productos[0].nombre} cuesta $${productos[0].precio}`);

// 12.2 Desestructuración
const { nombre, precio, stock } = productos[0];
console.log(nombre, precio, stock);

// 12.3 Spread (sin mutar el objeto original)
const productoActualizado = {
  ...productos[0],
  precio: 58000,
  stock: 8
};

// 12.4 Operador ternario + template literal con la copia actualizada
const estadoActualizado = productoActualizado.stock > 0 ? 'Disponible' : 'Agotado';
console.log(
  `Copia: ${productoActualizado.nombre} ahora cuesta $${productoActualizado.precio} y está ${estadoActualizado}`
);
console.log(
  `Original intacto: ${productos[0].nombre} cuesta $${productos[0].precio} con stock ${productos[0].stock}`
);