from abc import ABC, abstractmethod
from dataclasses import dataclass
@dataclass
class Order: total_paise: int
class DiscountPolicy(ABC):
    # OCP: add new policies by implementing this contract, not editing Checkout.
    @abstractmethod
    def calculate(self, order): ...
class TenPercentDiscount(DiscountPolicy):
    def calculate(self, order): return order.total_paise // 10
class ReceiptFormatter:
    # SRP: formatting is separate from discount calculation.
    def format(self, order, discount): return f"total={order.total_paise}, discount={discount}, due={order.total_paise-discount}"
class Checkout:
    # DIP: inject dependencies so Checkout does not construct concrete collaborators.
    def __init__(self, policy, formatter): self.policy, self.formatter = policy, formatter
    def complete(self, order):
        discount = self.policy.calculate(order)
        if not 0 <= discount <= order.total_paise: raise ValueError("invalid discount")
        return self.formatter.format(order, discount)
if __name__ == "__main__": print(Checkout(TenPercentDiscount(), ReceiptFormatter()).complete(Order(100000)))
