class Product:
    currency = "INR"  # Class attribute shared by instances.
    def __init__(self, name, price_paise):
        # __init__ initializes a new instance; self is the object being initialized.
        if not name.strip() or price_paise < 0: raise ValueError("invalid product")
        self.name = name.strip()  # Instance attribute: each product has its own value.
        self.price_paise = price_paise  # Integer paise avoids float rounding for money.
    def describe(self):
        # Method keeps behaviour next to the data it uses.
        return f"{self.name}: ₹{self.price_paise / 100:.2f}"
if __name__ == "__main__":
    # Main guard lets this file run directly without running the demo during imports.
    print(Product("Keyboard", 249900).describe())
    print(Product("Mouse", 79900).describe())
