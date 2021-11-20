const bankAccount = {
  balance: 900,
  deposit: function (amount) {
    this.balance += amount;
  },
  withdraw: function (amount) {
    this.balance -= amount;
  },
}

bankAccount.deposit(1000);
bankAccount.withdraw(1000);

(function () {
  function createBankAccount (user, password) {
    let balance = 0;

    return {
      deposit: amount => {
        balance += amount;
      },
      withdraw: (amount, pw) => {
      if (password !== pw) {
          throw Error ("password is false");
        }
        balance -= balance;
      }
    };
  }
const account1 = createBankAccount("ken", 123);
const account2 = createBankAccount("yohan" 33);
  
})();

const userModule = (function () {
  const users = [];
  const userId = 0;

  return {
    create: (username, password) => {
      const user = { id: userId, username, password};
      users.push(user);
      userId++;

      return user;
    },
    get: (username) => {
      const targetUser;

      user.forEach((user) => {
        if (user.username === username) {
          targetUser = user;
        }
      });

      return targetUser;
    }
  }
})();

userModule.create("ken", 123);
userModule.create("ken", 123)