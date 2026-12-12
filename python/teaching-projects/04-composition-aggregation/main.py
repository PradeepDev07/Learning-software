from dataclasses import dataclass
@dataclass
class Product:
    sku: str
    price_paise: int
@dataclass
class CartLine:
    # A line has a Product; it collaborates with it instead of inheriting from it.
    product: Product
    quantity: int
    def subtotal(self):
        if self.quantity <= 0: raise ValueError("quantity must be positive")
        return self.product.price_paise * self.quantity
class ShoppingCart:
    def __init__(self):
        self._lines = []  # Composition: the cart owns its line-item collection.
    def add(self, product, quantity=1): self._lines.append(CartLine(product, quantity))
    def total(self): return sum(line.subtotal() for line in self._lines)
class Customer:
    def __init__(self, name, cart):
        # Association: an already-created cart is supplied to this customer.
        self.name, self.cart = name, cart
if __name__ == "__main__":
    cart = ShoppingCart()
    cart.add(Product("KB-01", 249900), 2)
    print(Customer("Asha", cart).cart.total())
