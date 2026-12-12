# Python OOP Teaching Projects

Eight complete, runnable examples. Inline comments explain what each important construct does, why it is used, and the design trade-off.

| Folder | Concepts |
|---|---|
| 01 | Classes, objects, attributes, methods |
| 02 | Encapsulation, properties, validation |
| 03 | Inheritance, overriding, polymorphism |
| 04 | Composition, aggregation, association |
| 05 | Abstract base classes and contracts |
| 06 | SOLID principles |
| 07 | UML and class relationships |
| 08 | Integrated OOP coding mock |

## Run

Python 3.10+; standard library only.

~~~bash
python3 01-classes-objects/main.py
python3 02-encapsulation-abstraction/main.py
~~~

## Study loop

1. Sketch classes and relationships before running code.
2. Predict output, run the file, and explain the result.
3. Change one business rule and observe which class must change.
4. Add tests for invalid inputs and edge cases.
5. Then attempt the matching python-oop/challenges task without copying the worked code.

These are teaching examples, not production systems. The final inventory mock uses in-memory state; real multi-item order placement needs a database transaction so partial reservations can roll back.
