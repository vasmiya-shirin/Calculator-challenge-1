const display = document.getElementById('display')

function btnClick(input) {
    display.value += input;
}

function btnClear() {
    display.value = "";
}

function btnEqual() {
    try {
        display.value = eval(display.value)
    }
    catch (error) {
        display.value = "Error"
    }
}