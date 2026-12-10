# Day 1: OOP pillars

- **Encapsulation:** private data, changed only through methods that enforce the rules.
- **Abstraction:** expose what something does, hide how.
- **Inheritance:** "is-a" reuse. Use sparingly because it couples classes.
- **Polymorphism:** one call, behaviour depends on the actual object. Replaces long if/switch chains.

Object oriented Programming
    1. Class- A blueprint or template for creating objects
    2. Object- An instance of a class.
    3. Encapsulation- Protect data from direct acess.
    4. Abtraction- Hide unnecessary Details.
    5. Polymorphism- Allow the method to behave differently.
    6. Inheritence- Reuses code from existing classes.  

**Interview:** abstraction simplifies design, encapsulation protects state. An interface is only a contract; an abstract class can also share code and state.

## Exercise: payment system

- Card, UPI and Wallet payments.
- Amount can't be zero or negative.
- Each type processes differently.
- Wallet balance can't be changed directly from outside.
- Adding NetBanking must not change checkout code.

## What shapes.ts taught me

- **Abstraction:** `Shape` says what every shape can do (`area()`), not how.
- **Encapsulation:** each class keeps its size `private` and validates it in the constructor, so an invalid object can't exist.
- **Polymorphism:** one loop calls `area()`; each object runs its own formula, with no `if`/`switch`.
- **Inheritance:** not used. There was no shared code, so no parent class was needed.
- **Design habit:** an object holds its own data, so methods don't ask for it (`area()`, not `area(length, width, radius)`).
- **Extending:** a `Rectangle` is one new class; the loop stays unchanged.

**Steps for a design question:** find the things (classes), what they all do (interface), what each one owns (private fields), and which rules protect that data (validation).
