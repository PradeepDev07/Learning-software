class BankAccount:
    def __init__(self, owner, opening_paise=0):
        self.owner = owner
        self._balance_paise = 0  # Underscore marks internal state by Python convention.
        self.deposit(opening_paise)  # Reuse validation instead of duplicating the rule.
    @property
    def balance_paise(self):
        # Read-only property exposes state without allowing arbitrary assignment.
        return self._balance_paise
    def deposit(self, amount):
        if not isinstance(amount, int) or amount <= 0: raise ValueError("deposit must be positive integer paise")
        self._balance_paise += amount
    def withdraw(self, amount):
        if not isinstance(amount, int) or amount <= 0: raise ValueError("withdrawal must be positive integer paise")
        if amount > self._balance_paise: raise ValueError("insufficient funds")
        self._balance_paise -= amount
if __name__ == "__main__":
    account = BankAccount("Asha", 100000)
    account.deposit(25000)
    account.withdraw(30000)
    print(account.balance_paise)
