# Vehicle Constructor JS 🚗🏍️

A beginner-friendly JavaScript project that demonstrates how to use constructor functions to create objects with properties and methods. This project includes two constructors: **Car** and **Bike**, each with their own attributes and a `drive()` method.

---

## 📌 Features
- **Car Constructor**
  - Properties: `make`, `model`, `year`, `color`
  - Method: `drive()` → logs `"you drive the <model>"`

- **Bike Constructor**
  - Properties: `company`, `model`, `year`, `color`, `cc`
  - Method: `drive()` → logs `"I will drive the <model>"`

---

## 🛠️ Example Usage

```javascript
// Car objects
const car1 = new Car("Ford", "Mustang", 2024, "red");
const car2 = new Car("BMW", "M4", 2022, "black");
const car3 = new Car("Dodge", "Charger", 2026, "silver");

car1.drive(); // you drive the Mustang
car2.drive(); // you drive the M4
car3.drive(); // you drive the Charger

// Bike objects
const bike1 = new Bike("Yamaha", "R15", 2024, "black", "150cc");
const bike2 = new Bike("TVS", "Apache 4V", 2022, "blue", "160cc");
const bike3 = new Bike("GPX", "Da Corsa 2", 2025, "black", "165cc");

bike1.drive(); // I will drive the R15
bike2.drive(); // I will drive the Apache 4V
bike3.drive(); // I will drive the Da Corsa 2
