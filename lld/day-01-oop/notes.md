# Day 1: OOP pillars

- **Encapsulation:** private data, changed only through methods that enforce the rules.
- **Abstraction:** expose what something does, hide how.
- **Inheritance:** "is-a" reuse. Use sparingly because it couples classes.
- **Polymorphism:** one call, behaviour depends on the actual object. Replaces long if/switch chains.

**Interview:** abstraction simplifies design, encapsulation protects state. An interface is only a contract; an abstract class can also share code and state.

## Exercise: payment system

- Card, UPI and Wallet payments.
- Amount can't be zero or negative.
- Each type processes differently.
- Wallet balance can't be changed directly from outside.
- Adding NetBanking must not change checkout code.
