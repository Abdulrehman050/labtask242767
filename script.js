// helpers
function getHistory() {
    return document.getElementById("history-value").innerText;
}

function printHistory(num) {
    document.getElementById("history-value").innerText = num;
}

function getOutput() {
    return document.getElementById("output-value").innerText;
}

function printOutput(num) {
    document.getElementById("output-value").innerText = num;
}

// number buttons
var numbers = document.getElementsByClassName("number");

for (var i = 0; i < numbers.length; i++) {
    numbers[i].addEventListener("click", function () {
        var output = getOutput();

        if (output === "0") {
            output = "";
        }

        output = output + this.id;
        printOutput(output);
    });
}

// operator buttons
var operators = document.getElementsByClassName("operator");

for (var i = 0; i < operators.length; i++) {
    operators[i].addEventListener("click", function () {

        if (this.id === "clear") {
            printHistory("");
            printOutput("0");
        }

        else if (this.id === "backspace") {
            var output = getOutput().toString();
            if (output.length > 1) {
                output = output.slice(0, -1);
            } else {
                output = "0";
            }
            printOutput(output);
        }

        else if (this.id === "=") {
            var expression = getHistory() + getOutput();
            try {
                var result = eval(expression);
                printOutput(result);
                printHistory("");
            } catch {
                printOutput("Error");
            }
        }

        else {
            var output = getOutput();
            var history = getHistory();

            if (output !== "0") {
                history = history + output;
            }

            history = history + this.id;
            printHistory(history);
            printOutput("0");
        }
    });
}
