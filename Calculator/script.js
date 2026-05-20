let display = document.getElementById('display');
let history = document.getElementById('history');
let expression = '';

function appendNumber(num) {
    if (num === '.' && expression.includes('.')) {
        return;
    }
    expression += num;
    updateDisplay();
}

function appendOperator(op) {
    if (expression === '') return;
    
    // Check if last character is an operator
    const lastChar = expression.charAt(expression.length - 1);
    if (['+', '-', '*', '/', '%'].includes(lastChar)) {
        expression = expression.slice(0, -1);
    }
    
    expression += op;
    updateDisplay();
}

function backspace() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function clearDisplay() {
    expression = '';
    history.textContent = '';
    display.value = '0';
}

function updateDisplay() {
    display.value = expression || '0';
}

function calculate() {
    if (expression === '') return;
    
    try {
        // Remove trailing operators
        let finalExpression = expression;
        if (['+', '-', '*', '/', '%'].includes(finalExpression.charAt(finalExpression.length - 1))) {
            finalExpression = finalExpression.slice(0, -1);
        }
        
        // Replace mathematical symbols with JavaScript operators
        finalExpression = finalExpression
            .replace(/÷/g, '/')
            .replace(/×/g, '*')
            .replace(/−/g, '-');
        
        // Evaluate the expression
        let result = eval(finalExpression);
        
        // Round to avoid floating point errors
        result = Math.round(result * 100000000) / 100000000;
        
        // Update history
        history.textContent = expression + ' =';
        
        expression = result.toString();
        updateDisplay();
    } catch (error) {
        display.value = 'Error';
        expression = '';
    }
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    if (e.key === '.') appendNumber('.');
    if (e.key === '+' || e.key === '-') appendOperator(e.key);
    if (e.key === '*') {
        e.preventDefault();
        appendOperator('*');
    }
    if (e.key === '/') {
        e.preventDefault();
        appendOperator('/');
    }
    if (e.key === '%') {
        e.preventDefault();
        appendOperator('%');
    }
    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    }
    if (e.key === 'Backspace') {
        e.preventDefault();
        backspace();
    }
    if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        clearDisplay();
    }
});

// Initialize display
updateDisplay();
