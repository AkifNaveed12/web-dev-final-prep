const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 1500 },
    { name: "Keyboard", price: 3000 }
];

console.log(products[1].price);
console.log(products[0].price=55000);
console.log(products);
products.push({
    "name" : "table",
    "price": 25000,
});
console.log(products);

console.log(products.length);