let boxes = document.querySelectorAll(".but");
let display = document.querySelector("#display");

let expression = "";

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        let value = box.innerText;

        if (value === "C") {
            expression = "";
            display.innerText = "0";
        }
        else if (value === "=") {
            
                let result=expression = eval(expression);
                result=Number(result.toFixed(2));
                expression=result;
                display.innerText = expression;
            
        }
        else {
            expression += value;
            display.innerText = expression;
        }
    });
});
