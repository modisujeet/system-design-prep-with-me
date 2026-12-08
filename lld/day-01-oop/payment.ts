// 1. ABSTRACTION: Contract for all payment methods
export interface PaymentStrategy {
  pay(amount: number): void;
}

// 2. INHERITANCE: Shared amount validation across payment types
export abstract class BasePayment implements PaymentStrategy {
  protected validateAmount(amount: number): void {
    if (amount <= 0) {
      throw new Error("Payment amount must be greater than zero.");
    }
  }

  abstract pay(amount: number): void;
}

// 3. POLYMORPHISM: Distinct processing for each payment type
export class CardPayment extends BasePayment {
  constructor(private readonly cardNumber: string) {
    super();
  }

  pay(amount: number): void {
    this.validateAmount(amount);
    const lastFour = this.cardNumber.slice(-4);
    console.log(`Charging ₹${amount} to card ending in ${lastFour}`);
  }
}

export class UpiPayment extends BasePayment {
  constructor(private readonly upiId: string) {
    super();
  }

  pay(amount: number): void {
    this.validateAmount(amount);
    console.log(`Requesting ₹${amount} via UPI ID: ${this.upiId}`);
  }
}

// 4. ENCAPSULATION: True runtime privacy using ES `#balance` field
export class Wallet {
  #balance: number;

  constructor(initialBalance: number) {
    if (initialBalance < 0) {
      throw new Error("Initial balance cannot be negative.");
    }
    this.#balance = initialBalance;
  }

  get balance(): number {
    return this.#balance;
  }

  addFunds(amount: number): void {
    if (amount <= 0) {
      throw new Error("Deposit amount must be positive.");
    }
    this.#balance += amount;
  }

  deduct(amount: number): void {
    if (amount <= 0) {
      throw new Error("Deduction amount must be positive.");
    }
    if (amount > this.#balance) {
      throw new Error("Insufficient wallet balance.");
    }
    this.#balance -= amount;
  }
}

export class WalletPayment extends BasePayment {
  constructor(private readonly wallet: Wallet) {
    super();
  }

  pay(amount: number): void {
    this.validateAmount(amount);
    this.wallet.deduct(amount);
    console.log(`Paid ₹${amount} via Wallet. Remaining balance: ₹${this.wallet.balance}`);
  }
}

// 5. CHECKOUT SERVICE: Closed for modification, open for extension
export class CheckoutService {
  checkout(amount: number, paymentMethod: PaymentStrategy): void {
    paymentMethod.pay(amount);
    console.log("Order confirmed.\n");
  }
}

// Adding NetBanking requires zero changes to CheckoutService
export class NetBankingPayment extends BasePayment {
  constructor(private readonly bankCode: string) {
    super();
  }

  pay(amount: number): void {
    this.validateAmount(amount);
    console.log(`Redirecting to ${this.bankCode} NetBanking for ₹${amount}`);
  }
}

// --- Usage ---
const checkoutService = new CheckoutService();
const userWallet = new Wallet(1000);

checkoutService.checkout(500, new CardPayment("4111222233334444"));
checkoutService.checkout(250, new UpiPayment("alex@okaxis"));
checkoutService.checkout(300, new WalletPayment(userWallet));
checkoutService.checkout(1200, new NetBankingPayment("HDFC"));
