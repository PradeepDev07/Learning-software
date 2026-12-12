from abc import ABC, abstractmethod
class PaymentGateway(ABC):
    # ABC prevents instantiating a gateway that has no implementation of charge().
    @abstractmethod
    def charge(self, amount_paise, reference):
        """Return a transaction reference after a successful charge."""
class DemoGateway(PaymentGateway):
    def charge(self, amount_paise, reference):
        if amount_paise <= 0: raise ValueError("amount must be positive")
        # Fake response makes this safe to run without real payment credentials.
        return f"demo-{reference}-{amount_paise}"
def checkout(gateway, amount_paise):
    # Depend on the contract, not a vendor class; another gateway can be injected.
    return gateway.charge(amount_paise, "ORDER-1001")
if __name__ == "__main__": print(checkout(DemoGateway(), 159900))
