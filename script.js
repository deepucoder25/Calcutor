 let display = document.getElementById('display');
    let currentInput = '';

    function appendNumber(number) {
      if (display.innerText === '0') {
        currentInput = number;
      } else {
        currentInput += number;
      }
      updateDisplay();
    }

    function appendOperator(operator) {
      if (currentInput === '') return;
      const lastChar = currentInput.slice(-1);
      if ('+-*/.%**'.includes(lastChar)) {
        currentInput = currentInput.slice(0, -1) + operator;
      } else {
        currentInput += operator;
      }
      updateDisplay();
    }

    function clearDisplay() {
      currentInput = '';
      updateDisplay('0');
    }

    function deleteLast() {
      currentInput = currentInput.slice(0, -1);
      if (currentInput === '') {
        updateDisplay('0');
      } else {
        updateDisplay();
      }
    }

    function calculateResult() {
      try {
        const result = eval(currentInput);
        currentInput = result.toString();
        updateDisplay();
      } catch {
        updateDisplay('Error');
      }
    }

    function updateDisplay(val) {
      display.innerText = val || currentInput;
    }