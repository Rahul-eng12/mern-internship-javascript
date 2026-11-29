class BankAccount {
    #pin;

    constructor(pin) {
        this.#pin = pin;
    }

    checkPin(pin) {
        return this.#pin === pin;
    }
}

const account = new BankAccount(1234);

console.log(account.checkPin(1234));
console.log(account.checkPin(5678));