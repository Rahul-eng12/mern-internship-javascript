let num1 = 20;
let num2 = 10;
let operator = "+";

let result;

switch (operator) {
    case "+":
        result = num1 + num2;
        break;

    case "-":
        result = num1 - num2;
        break;

    case "*":
        result = num1 * num2;
        break;

    case "/":
        result = num1 / num2;
        break;

    default:
        console.log("Invalid Operator");
}

if (result !== undefined) {
    console.log("Result:", result);
}