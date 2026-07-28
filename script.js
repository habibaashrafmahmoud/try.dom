const showBtn = document.getElementById("showBtn");
const result = document.getElementById("result");

showBtn.addEventListener("click", function () {

    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value.trim();
    let grade = Number(document.getElementById("grade").value);

    if (name === "" || age === "" || document.getElementById("grade").value === "") {

        result.innerHTML = "Please fill in all fields.";
        result.style.color = "red";
        result.style.fontSize = "22px";
        return;
    }

    let status = "";
    let color = "";

    if (grade < 0 || grade > 100) {
        status = "Invalid Grade";
        color = "red";
    }
    else if (grade >= 90) {
        status = "Excellent";
        color = "green";
    }
    else if (grade >= 75) {
        status = "Very Good";
        color = "blue";
    }
    else if (grade >= 50) {
        status = "Pass";
        color = "orange";
    }
    else {
        status = "Fail";
        color = "red";
    }

    result.innerHTML = `
        <h2> Student Result</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Age:</strong> ${age}</p>
    <p><strong>Grade:</strong> ${grade}</p>
    <p><strong>Status:</strong> ${status}</p>
    ` ;


    result.style.color = color;
    result.style.fontSize = "22px";
});