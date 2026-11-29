function bankAccount() {
    let balance = 1000;

    return {
        deposit(amount) {
            balance += amount;
            console.log("Deposited:", amount);
        },

        withdraw(amount) {
            balance -= amount;
            console.log("Withdrawn:", amount);
        },

        getBalance() {
            console.log("Balance:", balance);
        }
    };
}

const account = bankAccount();

account.deposit(500);
account.withdraw(200);
account.getBalance();