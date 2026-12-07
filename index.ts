/*
function greet(name: string): string {
    return `Hello, ${name}!`;
}

console.log(greet("World"));

*/       

// THIS IS AN EXERCISE I AM GETTING DUMB BECAUSE I AM ALWAYS RELYING ON AI XD

//EXERCISE 1

class Car {

    model: string;
    year: number;
    brand: string;


    constructor(model:string, year:number, brand: string){
        this.model = model;
        this.year = year;
        this.brand = brand;
    }

    StartEngine(): string{
        return `The engine of the ${this.brand} ${this.model} ${this.year} is starting..`;
    }
}

const newCar = new Car("Model S", 2022, "Tesla");
console.log(newCar.StartEngine());



// EXERCISE 2 

class BankAccount {
    AccountHolder: string;
    Balance: number;

    constructor(AccountHolder: string, Balance: number){
        this.AccountHolder = AccountHolder;
        this.Balance = Balance;
    }

    Deposit(amount: number): string{
        this.Balance += amount;
        return `Deposit of ${amount} successful. New Balance: ${this.Balance}`;
        
    }

    Withdraw(amount: number): string{
        if(amount > this.Balance){
            return `Insufficient funds.`;
        } else {
            this.Balance -= amount;
            return `Withdrawal of ${amount} successful. New Balance: ${this.Balance}`;
        }
    }
    DisplayBalance(): string{
        return `Current Balance: ${this.Balance}`;
    }
}

const myAccount = new BankAccount("John", 0);
console.log(myAccount.Deposit(500));
console.log(myAccount.Withdraw(200));
console.log(myAccount.DisplayBalance());




//EXERCISE 3:

class Product {
    ProductName: string;
    Price: number;
    Quantity: number;

    constructor(ProductName: string, Price: number, Quantity: number) {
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
    AccountHolder: string;
    private Balance: number;

    constructor(AccountHolder: string, Balance: number){
        this.AccountHolder = AccountHolder;
        this.Balance = Balance;
    }

    Deposit(amount: number): string{
        this.Balance += amount;
        return `Deposit of ${amount} successful. New Balance: ${this.Balance}`;
        
    }

    Withdraw(amount: number): string{
        if(amount > this.Balance){
            return `Insufficient funds.`;
        } else {
            this.Balance -= amount;
            return `Withdrawal of ${amount} successful. New Balance: ${this.Balance}`;
        }
    }
    DisplayBalance(): string{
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


class User{
    private _age: number;
    public age: number;

    constructor(age: number, _age:number){
        this.age = age;
        this._age = _age;
    }

    CheckAge(): string{
        if(this.age < 0 || this.age > 120){
            return "Invalid age";
        }
        return `Age is valid: ${this.age}`;
    }
}

const newuser = new User(25, 30);
console.log(newuser.CheckAge());


//Exercise 6: Getters and Setters (Encapsulation)


class Book {
    private title: string;
    private author: string;
    private price: number;

    constructor(title: string, author: string, price: number){
        this.title = title;
        this.author = author;
        this.price = price;
    }

    get getTitle(): string{
        return this.title;
    }

    get getAuthor(): string{
        return this.author;
    }

    get getPrice(): number{
        return this.price;
    }

    set setPrice(newPrice:number){
        if(newPrice < 0) {
            throw new Error("Price cannot be negative");
        }
        this.price = newPrice;
    }
}

const book = new Book("OOP Basics", "John Doe", 29.99);

book.setPrice = 35;
console.log(`Updated Price: ${book.getPrice}`);
//book.setPrice = -10;
//console.log(`Updated Price: ${book.getPrice}`);

