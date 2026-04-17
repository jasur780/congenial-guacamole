// 1 - masala 

const p1 = new Promise(resolve => setTimeout(() => resolve("P1: 300ms"), 300));
const p2 = new Promise(resolve => setTimeout(() => resolve("P2: 100ms"), 100));
const p3 = new Promise(resolve => setTimeout(() => resolve("P3: 200ms"), 200));

Promise.race([p1, p2, p3]).then(result => console.log(result));

// 2-masala

class Animal {
    constructor(name) {
        if (new.target === Animal) throw new Error("Abstract class!");
        this.name = name;
    }
    speak() { throw new Error("speak() ni override qiling"); }
}

class Dog extends Animal { speak() { return `${this.name}: Vov!`; } }
class Cat extends Animal { speak() { return `${this.name}: Miyov!`; } }
class Cow extends Animal { speak() { return `${this.name}: Mo!`; } }

[new Dog("Rex"), new Cat("Kitty"), new Cow("Bessie")].forEach(a => console.log(a.speak()));


// 3-masala

class MathUtils {
    static add(a, b) { return a + b; }
    static max(...nums) { return Math.max(...nums); }
    static isPrime(n) {
        if (n < 2) return false;
        for (let i = 2; i <= Math.sqrt(n); i++)
            if (n % i === 0) return false;
        return true;
    }
}

MathUtils.add(3, 5);
MathUtils.max(4, 9, 2);
MathUtils.isPrime(17);

// 4-masala          

class BankAccount {
    #balance;
    #owner;

    constructor(owner, initialBalance) {
        this.#owner = owner;
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (amount <= 0) throw new Error("Musbat son kiriting");
        this.#balance += amount;
        return `Kirim: ${amount}. Balans: ${this.#balance}`;
    }

    withdraw(amount) {
        if (amount > this.#balance) throw new Error("Yetarli mablag' yo'q");
        this.#balance -= amount;
        return `Chiqim: ${amount}. Balans: ${this.#balance}`;
    }

    get info() { return `${this.#owner} — Balans: ${this.#balance}`; }
}

const acc = new BankAccount("Ali", 1000);

// console.log(acc.deposit(500));

// console.log(acc.withdraw(200));

// console.log(acc.info);
