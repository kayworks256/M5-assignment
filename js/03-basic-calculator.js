// ADD A FUNCTION CALLED CALCULATE
function calculate(x, y, operation) {
    let result
    if (isNaN(x) || isNaN(y)) {
        alert('Invalid input. Please enter numbers for the first and second numbers.')
        result = null
    }
    else {
        switch (operation) {
            case 'add':
            case '+':
                result = x + y
                break
            case 'subtract':
            case '-':
                result = x - y
                break
            case 'multiply':
            case '*':
                result = x * y
                break
            case 'divide':
            case '/':
                if (y === 0) {
                    alert('Error: You cannot divide by zero!')
                    result = null
                }
                else {
                    result = x / y
                }
                break
            default:
                alert('Invalid operation. Please enter add, subtract, multiply, or divide (+, -, *, or /).')
                result = null
        }
    }
    return result
}

let result
do {

// COLLECT FIRST NUMBER FROM USER
    let num1 = Number(prompt('Enter the first number:'))

// COLLECT SECOND NUMBER FROM USER
    let num2 = Number(prompt('Enter the second number:'))

// COLLECT OPERATION TO PERFORM (+,-,*,/) FROM USER
    let operation = prompt('Enter the operation (add, subtract, multiply, divide (+, -, *, or /)):').toLowerCase()

// CALL THE FUNCTION AND RETURN THE RESULT WITHIN AN ALERT
    result = calculate(num1, num2, operation)
    if (result !== null && !isNaN(result)) {
        alert(`The result is: ${result}`);
    }

 } while (result === null);

 document.write('Please refresh to use Basic Calculator.')
