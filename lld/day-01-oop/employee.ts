export interface Employee {
    calculatePay(): number;
}

export class FullTimeEmployee implements Employee {
    
    private salary: number;
    constructor(salary: number) {
        if(salary <= 0) throw new Error("Salary must be greater then 0");
        this.salary = salary;
    }
    calculatePay(): number {
        return this.salary + this.salary * 0.20 + this.salary * 0.15;
    }
}

export class contractEmployee implements Employee {
    private hourlyRate: number;
    private hrsWorked : number;

    constructor(hourlyRate: number, hrsWorked: number) {
        if(hourlyRate <= 0 && hrsWorked <= 0) throw new Error("Worked hours and hourly rate can't be negative.")
        this.hourlyRate= hourlyRate;
        this.hrsWorked= hrsWorked;    
    }

    calculatePay(): number {
        return this.hourlyRate *this.hrsWorked;
    }
}

const employees : Employee[] = [new FullTimeEmployee(40000), new contractEmployee(600,80)];

employees.forEach(employee => console.log(employee.calculatePay()));