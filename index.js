"use strict";
/*
function greet(name: string): string {
    return `Hello, ${name}!`;
}

console.log(greet("World"));

*/
// THIS IS AN EXERCISE I AM GETTING DUMB BECAUSE I AM ALWAYS RELYING ON AI XD
//EXERCISE 1
class Car {
    model;
    year;
    brand;
    constructor(model, year, brand) {
        this.model = model;
        this.year = year;
        this.brand = brand;
    }
    StartEngine() {
        return `The engine of the ${this.brand} ${this.model} ${this.year} is starting..`;
    }
}
const newCar = new Car("Model S", 2022, "Tesla");
console.log(newCar.StartEngine());
// EXERCISE 2 
class BankAccount {
    AccountHolder;
    Balance;
    constructor(AccountHolder, Balance) {
        this.AccountHolder = AccountHolder;
        this.Balance = Balance;
    }
    Deposit(amount) {
        this.Balance += amount;
        return `Deposit of ${amount} successful. New Balance: ${this.Balance}`;
    }
    Withdraw(amount) {
        if (amount > this.Balance) {
            return `Insufficient funds.`;
        }
        else {
            this.Balance -= amount;
            return `Withdrawal of ${amount} successful. New Balance: ${this.Balance}`;
        }
    }
    DisplayBalance() {
        return `Current Balance: ${this.Balance}`;
    }
}
const myAccount = new BankAccount("John", 0);
console.log(myAccount.Deposit(500));
console.log(myAccount.Withdraw(200));
console.log(myAccount.DisplayBalance());
//EXERCISE 3:
class Product {
    ProductName;
    Price;
    Quantity;
    constructor(ProductName, Price, Quantity) {
        this.ProductName = ProductName;
        this.Price = Price;
        this.Quantity = Quantity;
    }
}
const product = new Product("Basketball", 30, 5);
console.log(`Product: ${product.ProductName}`);
console.log(`Price: ${product.Price}`);
console.log(`Quantity: ${product.Quantity}`);
//EXERCISE 4:
class BankAccount2 {
    AccountHolder;
    Balance;
    constructor(AccountHolder, Balance) {
        this.AccountHolder = AccountHolder;
        this.Balance = Balance;
    }
    Deposit(amount) {
        this.Balance += amount;
        return `Deposit of ${amount} successful. New Balance: ${this.Balance}`;
    }
    Withdraw(amount) {
        if (amount > this.Balance) {
            return `Insufficient funds.`;
        }
        else {
            this.Balance -= amount;
            return `Withdrawal of ${amount} successful. New Balance: ${this.Balance}`;
        }
    }
    DisplayBalance() {
        return `Current Balance: ${this.Balance}`;
    }
}
const myAccount2 = new BankAccount2("John", 0);
console.log(myAccount2.Deposit(500));
console.log(myAccount2.Withdraw(200));
console.log("Public Balance:", myAccount.Balance);
//console.log("Private Balance:", myAccount2.Balance); Cant be accessible since it is private
console.log(myAccount2.DisplayBalance());
//Exercise 5:
class User {
    _age;
    age;
    constructor(age, _age) {
        this.age = age;
        this._age = _age;
    }
    CheckAge() {
        if (this.age < 0 || this.age > 120) {
            return "Invalid age";
        }
        return `Age is valid: ${this.age}`;
    }
}
const newuser = new User(25, 30);
console.log(newuser.CheckAge());
//Exercise 6: Getters and Setters (Encapsulation)
class Book {
    title;
    author;
    price;
    constructor(title, author, price) {
        this.title = title;
        this.author = author;
        this.price = price;
    }
    get getTitle() {
        return this.title;
    }
    get getAuthor() {
        return this.author;
    }
    get getPrice() {
        return this.price;
    }
    set setPrice(newPrice) {
        if (newPrice < 0) {
            throw new Error("Price cannot be negative");
        }
        this.price = newPrice;
    }
}
const book = new Book("OOP Basics", "John Doe", 29.99);
book.setPrice = 35;
console.log(`Updated Price: ${book.getPrice}`);
book.setPrice = -10;
console.log(`Updated Price: ${book.getPrice}`);
