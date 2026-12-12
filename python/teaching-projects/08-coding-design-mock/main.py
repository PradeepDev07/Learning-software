from dataclasses import dataclass
@dataclass(frozen=True)
class Product:
    sku: str
    price_paise: int
class Inventory:
    def __init__(self): self._stock = {}  # Encapsulated SKU-to-quantity mapping.
    def add_stock(self, sku, quantity):
        if quantity <= 0: raise ValueError("quantity must be positive")
        self._stock[sku] = self._stock.get(sku, 0) + quantity
    def reserve(self, sku, quantity):
        if quantity <= 0 or self._stock.get(sku, 0) < quantity: raise ValueError("insufficient stock")
        self._stock[sku] -= quantity
    def available(self, sku): return self._stock.get(sku, 0)
@dataclass
class OrderLine:
    product: Product
    quantity: int
    def total(self):
        if self.quantity <= 0: raise ValueError("quantity must be positive")
        return self.product.price_paise * self.quantity
class Order:
    def __init__(self, inventory):
        # Inject inventory to avoid hidden global dependencies and simplify tests.
        self.inventory, self.lines = inventory, []
    def add(self, product, quantity): self.lines.append(OrderLine(product, quantity))
    def place(self):
        if not self.lines: raise ValueError("empty order")
        # Real multi-line orders need a DB transaction to roll back partial reservations.
        for line in self.lines: self.inventory.reserve(line.product.sku, line.quantity)
        return sum(line.total() for line in self.lines)
if __name__ == "__main__":
    stock = Inventory(); mug = Product("MUG-1", 49900); stock.add_stock(mug.sku, 10)
    order = Order(stock); order.add(mug, 2)
    print("Total paise:", order.place(), "Remaining:", stock.available(mug.sku))
