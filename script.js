// Get the display element once so we can reuse it
const display = document.getElementById('display');

// 1. Adds numbers or operators to the screen
function append(input) {
    // If the display shows "0", replace it. Otherwise, add to it.
    if (display.innerText === "0") {
        display.innerText = input;
    } else {
        display.innerText += input;
    }
}

// 2. Clears the entire screen
function clearDisplay() {
    display.innerText = "0";
}

// 3. Deletes only the last character (the DEL button)
function deleteLast() {
    if (display.innerText.length > 1) {
        display.innerText = display.innerText.slice(0, -1);
    } else {
        display.innerText = "0";
    }
}

// 4. The "Brain": Calculates the result
function calculate() {
    try {
        // eval() takes the string (e.g., "5+5") and does the math
        display.innerText = eval(display.innerText);
    } catch (error) {
        display.innerText = "Error";
        // Reset to 0 after 1.5 seconds if there's an error
        setTimeout(clearDisplay, 1500);
    }
}
