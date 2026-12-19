// 1
let student4= {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "B"
};

console.log(student4);
// 2
let car = {
    brand: "Toyota",
    model: "Corolla",
    color: "Blue",
    year: 2023
};

console.log(car.brand);
console.log(car.model);
// 3
let book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald"
};
console.log(book["title"], book["author"]);
// 4
let student = {
  name: "Ali",
  age: 20,
  grade: "B"
};
student.age = 21;
student.grade = "A";
console.log(student);
// 5
let customer = {
  name: "Hodan",
  phone: "0612345678",
  city: "Mogadishu"
};
customer["city"] = "Hargeisa";
console.log(customer);
// 6
let student = {name: "Amina", major: "Data Science"};
student.nationality = "Somali";
student["phoneNumber"] = "0615555555";
console.log(student);
// 7
let student = {
  name: "Ahmed",
  greet: function() {
    console.log("Hello, my name is " + this.name);
  }
};
student.greet();
// 8
let bankAccount = {
  holderName: "Mohamed",
  balance: 2500,
  showBalance: function() {
    console.log(this.holderName, this.balance);
  }
};
bankAccount.showBalance();
// 9
let product2 = {
  name: "Laptop",
  price: 750,
  quantity: 10,
  calculateTotal: function() {
    return this.price * this.quantity;
  }
};
console.log(product2.calculateTotal());
// 10
let employee4 = {
  name: "Fatima",
  position: "Developer",
  department: "IT",
  salary: 900
};
for (let key in employee) {
  console.log(key, employee4[key]);
}
// 11
let student = {
  name: "Hassan",
  age: 21,
  major: "Computer Science",
  grade: "A"
};
console.log(Object.keys(student));
// 12
let student = {
  name: "Maryan",
  age: 20,
  major: "Data Science",
  grade: "B"
};
console.log(Object.values(student));
// 13
let product = {
  name: "Phone",
  price: 350,
  category: "Electronics",
  stock: 20
};
console.log(Object.entries(product));
// 14
let student = {
  name: "Ahmed",
  courses: ["JavaScript", "Python", "SQL"]
};
console.log(student.name, student.courses);
// 15
let employee = {
  name: "Hodan",
  skills: ["Python", "SQL", "Excel", "Power BI"]
};
console.log(employee.name, employee.skills);
// 16
let restaurant = {
  name: "Hodan Restaurant",
  menu: ["Rice", "Pasta", "Chicken", "Fish"]
};
console.log(restaurant.name);
console.log(restaurant.menu[0]);
console.log(restaurant.menu[3]);
// 17
let student = {
  name: "Amina",
  courses: ["Statistics", "Python", "Machine Learning", "Database"]
};
student.courses.push("NLP");
student.courses[3] = "SQL";
console.log(student);
// 18
let student = {
  name: "Abdullahi",
  address: {
    city: "Mogadishu",
    district: "Hodan",
    street: "Makaar"
  }
};
console.log(student.name, student.address.city);
// 19
let customer = {
  name: "Khadra",
  account: {
    accountNumber: "ACC5001",
    accountType: "Savings",
    balance: 3200
  }
};
console.log(customer.name);
console.log(customer.account.balance);
// 20
let employee1 = {
  name: "Hassan",
  contact: {
    phone: "0611122334",
    email: "hassan@company.com"
  }
};
employee.contact.phone = "0619999999";
console.log(employee1.contact);
// 21
let student = {
  name: "Mohamed",
  studentId: "S001",
  courses: ["JavaScript", "Database", "Networking"],
  address: {city: "Mogadishu", district: "Wadajir"}
};
console.log(student.name);
console.log(student.courses[1]);
console.log(student.address.city);
// 22
let product1 = {
  name: "Laptop",
  price: 900,
  features: ["8GB RAM", "256GB SSD", "Core i5"],
  supplier: {name: "SomTech", country: "Somalia"}
};
console.log(product1.name);
console.log(product1.features);
console.log(product1.supplier.name);
// 23
function Student(name, age, major) {
  this.name = name;
  this.age = age;
  this.major = major;
}
let s1 = new Student("Ali", 20, "Computer Science");
let s2 = new Student("Amina", 22, "Data Science");

console.log(s1);
console.log(s2);
// 24
class Car {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }
  showInfo() {
    console.log(this.brand, this.year);
  }
}
let c1 = new Car("Toyota", 2022);
let c2 = new Car("BMW", 2024);

c1.showInfo();
c2.showInfo();
// 25
let data = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

let student = JSON.parse(data);
console.log(student.name);
console.log(student.courses);

student.university = "Jamhuriya University";

console.log(JSON.stringify(student));