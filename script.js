 const typed = document.getElementById("calc-typed");
    const operation = document.getElementById("calc-operation");
    const buttons = document.querySelectorAll("button");

    let currentInput = "";
    let fullOperation = "";

    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        const value = btn.innerText;

        if (btn.classList.contains("ac")) {
          // Clear
          currentInput = "";
          fullOperation = "";
          typed.textContent = "0";
          operation.textContent = "";
        } 
        else if (btn.dataset.action === "back") {
          // Backspace
          currentInput = currentInput.slice(0, -1);
          typed.textContent = currentInput || "0";
        } 
        else if (btn.dataset.action === "sign") {
          // Change sign
          if (currentInput) {
            currentInput = String(-parseFloat(currentInput));
            typed.textContent = currentInput;
          }
        } 
        else if (btn.dataset.action === "percent") {
          // Percent
          if (currentInput) {
            currentInput = String(parseFloat(currentInput) / 100);
            typed.textContent = currentInput;
          }
        } 
        else if (value === "=") {
          // Evaluate
          try {
            let result = eval(fullOperation + currentInput);
            operation.textContent = fullOperation + currentInput + " =";
            typed.textContent = result;
            currentInput = String(result);
            fullOperation = "";
          } catch {
            typed.textContent = "Error";
          }
        } 
        else if (["+", "-", "*", "/"].includes(value)) {
          // Operators
          if (currentInput !== "") {
            fullOperation += currentInput + " " + value + " ";
            operation.textContent = fullOperation;
            currentInput = "";
            typed.textContent = "0";
          }
        } 
        else {
          // Numbers & dot
          currentInput += value;
          typed.textContent = currentInput;
        }
      });
    });