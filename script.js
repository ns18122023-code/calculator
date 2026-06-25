let display = document.querySelector(".display");

document.querySelectorAll("button").forEach((btn) => {

    btn.addEventListener("click", () => {

        let value = btn.innerText;

        if (value == "AC") {
            display.value = "";
        }

        else if (value == "DEL") {
            display.value = display.value.slice(0, -1);
        }

        else if (value == "=") {
            display.value = eval(display.value);
        }

        else if (["+", "-", "*", "/", "%"].includes(value)) {

            let current = display.value;
            let lastChar = current.slice(-1);

            if (["+", "-", "*", "/", "%"].includes(lastChar)) {
                display.value = current.slice(0, -1) + value;
            }
            else {
                display.value += value;
            }
        }

        else {
            display.value += value;
        }

    });

});