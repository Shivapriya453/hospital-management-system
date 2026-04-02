const API_URL = "http://localhost:8080/api/v1/patients";

function fetchPatients() {
    console.log("Button clicked");

    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            console.log(data);

            const list = document.getElementById("patientList");
            list.innerHTML = "";

            data.content.forEach(p => {
                const li = document.createElement("li");
                li.textContent = p.name + " | " + p.age + " | " + p.gender;
                list.appendChild(li);
            });
        })
        .catch(error => {
            console.log("ERROR:", error);
            alert("Backend connection failed");
        });
}