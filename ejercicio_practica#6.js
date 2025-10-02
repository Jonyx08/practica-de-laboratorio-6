let inventario = [
  { nombre: "Espada", precio: 100, cantidad: 1 },
  { nombre: "Poción", precio: 30, cantidad: 3 },
  { nombre: "Escudo", precio: 80, cantidad: 1 }
];

// 1. Mostrar todos los items con forEach
console.log("1. Mostrar items con forEach:");
inventario.forEach(item => {
  console.log(`${item.nombre} - Precio: ${item.precio} - Cantidad: ${item.cantidad}`);
});

// 2. Agregar un nuevo objeto con push
console.log("\n2. Agregar un nuevo objeto con push:");
inventario.push({ nombre: "Arco", precio: 120, cantidad: 1 });
console.log(inventario);

// 3. Eliminar el último objeto con pop
console.log("\n3. Eliminar el último objeto con pop:");
inventario.pop();
console.log(inventario);

// 4. Filter: items con precio > 50
console.log("\n4. Items con precio mayor a 50:");
let mayores50 = inventario.filter(item => item.precio > 50);
console.log(mayores50);

// 5. Map: obtener solo los nombres
console.log("\n5. Nombres de los items:");
let nombres = inventario.map(item => item.nombre);
console.log(nombres);

// 6. Some: verificar si hay algún item con precio > 100
console.log("\n6. ¿Hay algún item con precio mayor a 100?");
let hayMayor100 = inventario.some(item => item.precio > 100);
console.log(hayMayor100);

// 7. Every: verificar si todos los items tienen cantidad > 0
console.log("\n7. ¿Todos tienen cantidad mayor a 0?");
let todosConCantidad = inventario.every(item => item.cantidad > 0);
console.log(todosConCantidad);

// 8. Reduce: valor total del inventario
console.log("\n8. Valor total del inventario:");
let valorTotal = inventario.reduce((total, item) => total + (item.precio * item.cantidad), 0);
console.log(valorTotal);
