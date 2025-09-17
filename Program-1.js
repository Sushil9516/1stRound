// Problem-1: Simple Calculator using class
class Calculator {
  constructor(a, b, operation) {
    this.a = a;
    this.b = b;
    this.operation = operation;
  }

  calculate() {
    if (this.operation === "add") {
      return this.a + this.b;
    } else if (this.operation === "sub") {
      return this.a - this.b;
    } else if (this.operation === "mul") {
      return this.a * this.b;
    } else if (this.operation === "div") {
      if (this.b === 0) {
        return "Cannot divide by zero";
      }
      return this.a / this.b;
    } else {
      return "Invalid operation";
    }
  }
}
// Example
let calc1 = new Calculator(10, 5, "add");
console.log("Result:", calc1.calculate());
