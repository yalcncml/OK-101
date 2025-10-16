document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.querySelector('.buttons');

    let currentInput = '0';
    let operator = null;
    let previousInput = null;

    buttons.addEventListener('click', (event) => {
        const target = event.target;
        if (!target.matches('.btn')) {
            return;
        }

        const value = target.dataset.value;

        if (target.classList.contains('operator')) {
            handleOperator(value);
        } else if (target.classList.contains('equals')) {
            handleEquals();
        } else if (target.classList.contains('clear')) {
            handleClear();
        } else {
            handleNumber(value);
        }
        updateDisplay();
    });

    function handleNumber(value) {
        if (value === '.') {
            if (!currentInput.includes('.')) {
                currentInput += '.';
            }
        } else {
            if (currentInput === '0') {
                currentInput = value;
            } else {
                currentInput += value;
            }
        }
    }

    function handleOperator(nextOperator) {
        if (operator && previousInput !== null) {
            handleEquals();
        }
        operator = nextOperator;
        previousInput = currentInput;
        currentInput = '0';
    }

    function handleEquals() {
        if (operator === null || previousInput === null) {
            return;
        }

        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);
        let result;

        switch (operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    alert("Sıfıra bölünemez!");
                    handleClear();
                    return;
                }
                result = prev / current;
                break;
            default:
                return;
        }

        currentInput = result.toString();
        operator = null;
        previousInput = null;
    }

    function handleClear() {
        currentInput = '0';
        operator = null;
        previousInput = null;
    }

    function updateDisplay() {
        display.textContent = currentInput;
    }
});