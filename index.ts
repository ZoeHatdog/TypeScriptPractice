/*
function greet(name: string): string {
    return `Hello, ${name}!`;
}

console.log(greet("World"));

*/       

// THIS IS AN EXERCISE I AM GETTING DUMB BECAUSE I AM ALWAYS RELYING ON AI XD

//EXERCISE 1
/*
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
*/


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