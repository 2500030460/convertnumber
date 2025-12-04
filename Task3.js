function convertNumber() {
    const num = document.getElementById("numInput").value;
    const format = document.getElementById("formatSelect").value;
    const resultDiv = document.getElementById("result");

    if (isNaN(num) || num === "") {
        resultDiv.innerHTML = "Please enter a valid number.";
        resultDiv.style.color = "red";
        return;
    }

    let result = "";

    if (format === "octal") {
        result = Number(num).toString(8);
    } else if (format === "hex") {
        result = Number(num).toString(16).toUpperCase();
    }

    resultDiv.innerHTML = `convert Value: ${result};`
    resultDiv.style.color = "black";
}