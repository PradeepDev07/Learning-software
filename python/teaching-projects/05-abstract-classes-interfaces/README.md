# Abstract classes and interfaces

## Run

~~~bash
python3 main.py
~~~

Requires Python 3.10+ and only the standard library.

## How to understand it

1. Identify each class's state (attributes) and behaviour (methods).
2. Read inline comments and ask which invalid state, bug, or maintenance problem the design avoids.
3. Follow the main guard demo to see how objects collaborate.
4. Change one input and predict the output before running it.

## Exercises

- Add one new requirement without changing unrelated responsibilities.
- Add tests for at least two invalid inputs.
- Draw a UML class diagram showing attributes, methods and relationships.
- Explain when this design would be unnecessary or over-engineered.

## Backend connection

Relate the example to services, repositories, domain models, payment providers, inventory and order workflows. Prefer composition for collaboration; use inheritance only when a subtype can safely replace its parent.
