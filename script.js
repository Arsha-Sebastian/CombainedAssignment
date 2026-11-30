
function calculate() {

    // Get input values
    let A = parseInt(document.getElementById("a").value);
    let B = parseInt(document.getElementById("b").value);

    // Calculate Sum using XOR
    let sum = A ^ B;

    // Calculate Carry using AND
    let carry = A & B;

    // Display results
    document.getElementById("sum").innerHTML = sum;
    document.getElementById("carry").innerHTML = carry;
}
