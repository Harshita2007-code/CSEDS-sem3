
const openForm = document.getElementById("openForm");
const formSection = document.getElementById("formSection");

const studentForm = document.getElementById("studentForm");
const message = document.getElementById("message");

// Open enrollment form
openForm.addEventListener("click", () => {

    formSection.style.display = "block";

    formSection.scrollIntoView({
        behavior: "smooth"
    });

});

// Save student details
studentForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        course: document.getElementById("course").value,
        department: document.getElementById("department").value,
        year: document.getElementById("year").value
    };

    try {

        message.textContent = "Saving details...";
        message.style.color = "black";

        const response = await fetch("/save-student", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        message.textContent = result.message;
        message.style.color = "green";

        studentForm.reset();

    } catch (error) {

        message.textContent = error.message;
        message.style.color = "red";

    }

});
