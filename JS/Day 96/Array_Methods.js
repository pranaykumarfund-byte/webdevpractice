let colors = ["red","yellow","blue"];
console.log(colors.indexOf("yellow"));
console.log(colors.indexOf("red"));
console.log(colors.indexOf("Blue"));
console.log(colors.includes("red"));

let primary = ["red","green","blue"];
let secondary = ["orange","black","white"];

console.log(primary.concat(secondary));
console.log(primary.reverse());

let allColors = primary.concat(secondary);
console.log(allColors);
console.log(allColors.slice(2));
console.log(allColors.slice(-2));
console.log(allColors.slice(allColors.length));
console.log(allColors.slice(19));
console.log(allColors.slice(1,3));

let cars = ["bmw","audi","xuv","toyato","ferari","bugati","lambo","mercedes"];
let marks = [99,89,67,42,100];
console.log(cars.splice(2));
console.log(cars.splice(1,3));
console.log(cars.splice(1,0,"tata"));
 console.log(cars.splice(1,2,"tata"));
console.log(cars.sort());
console.log(marks.sort());
