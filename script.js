// Wait until page fully loads
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("studentForm");
    const studentList = document.getElementById("studentList");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // stop page refresh

        // Get input values
        const name = document.getElementById("name").value.trim();
        const age = document.getElementById("age").value.trim();
        const course = document.getElementById("course").value.trim();
        const email = document.getElementById("email").value.trim();

        // Validation (extra safety)
        if (name === "" || age === "" || course === "" || email === "") {
            alert("Please fill all fields");
            return;
        }

        // Create new row
        const newRow = document.createElement("tr");

        newRow.innerHTML = `
            <td>${name}</td>
            <td>${age}</td>
            <td>${course}</td>
            <td>${email}</td>
            <td><button class="delete-btn">Delete</button></td>
        `;

        // Add row to table
        studentList.appendChild(newRow);

        // Delete button functionality
        newRow.querySelector(".delete-btn").addEventListener("click", function () {
            newRow.remove();
        });

        // Clear form
        form.reset();
    });

});