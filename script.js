
function Car(make, model, year, color){
  this.make = make,
  this.model = model,
  this.year = year,
  this.color = color,
  this.drive = function (){console.log(`you drive the ${this.model}`)}
};

const car1 = new Car("Ford", "Mustang", 2024, "red");
const car2 = new Car("BMW", "M4", 2022, "black");
const car3 = new Car("dondge", "charger", 2026, "silver")

console.log(car1.make);
console.log(car1.model);
console.log(car1.year);
console.log(car1.color);

console.log(car2.make);
console.log(car2.model);
console.log(car2.year);
console.log(car2.color);

console.log(car3.make);
console.log(car3.model);
console.log(car3.year);
console.log(car3.color);

car1.drive();
car2.drive();
car3.drive();

function Bike (company, model, year, color, cc){
  this.company = company,
  this.model = model,
  this.year = year,
  this.color = color,
  this.cc = cc,
  this.drive =function (){console.log(`I will drive the ${model}`)}
};

const bike1 = new Bike("Yamaha", "R15", 2024, "black", "150cc");
const bike2 = new Bike("TVS", "apache 4v", 2022, "blue", "160cc");
const bike3 = new Bike("GPX", "da corsa 2", 2025, "black", "165cc");

console.log(bike1.company);
console.log(bike1.model);
console.log(bike1.year);
console.log(bike1.color);
console.log(bike1.cc);
bike1.drive();

console.log(bike2.company);
console.log(bike2.model);
console.log(bike2.year);
console.log(bike2.color);
console.log(bike2.cc);
bike2.drive();

console.log(bike3.company);
console.log(bike3.model);
console.log(bike3.year);
console.log(bike3.color);
console.log(bike3.cc);
bike3.drive();


