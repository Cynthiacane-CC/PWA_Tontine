class Member {
    constructor(name, contributions = [], loans = []) {
        this.name = name;
        this.contributions = contributions;
        this.loans = loans;
    }

    addContribution(amount, date) {
        this.contributions.push({ amount, date });
    }

    addLoan(amount, interestRate) {
        this.loans.push({ amount, interestRate });
    }

    calculateInterest() {
        return this.loans.map(loan => loan.amount * loan.interestRate).reduce((sum, interest) => sum + interest, 0);
    }

    trackMissedPayments(paymentDueDate, paymentMadeDate) {
        return new Date(paymentDueDate) < new Date(paymentMadeDate);
    }
}

// Example usage
const member1 = new Member("John Doe");
member1.addContribution(100, "2026-03-01");
member1.addLoan(500, 0.05);

console.log(`Total Interest: $${member1.calculateInterest()}`);
console.log(`Missed Payment: ${member1.trackMissedPayments("2026-03-10", "2026-03-15")}`);
