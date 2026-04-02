function fetchPatients() {
    console.log("Button clicked");

    fetch("http://localhost:8080/api/v1/patients")
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.json();
        })
        .then(data => {
            console.log("API Response:", data);

            const list = document.getElementById("patientList");
            list.innerHTML = "";

            data.content.forEach(p => {
                const card = document.createElement("div");
                card.className = "card";

                card.innerHTML = `
                    <h3>${p.name}</h3>
                    <p>Age: ${p.age}</p>
                    <p>Gender: ${p.gender}</p>
                `;

                list.appendChild(card);
            });
        })
        .catch(error => {
            console.error("Error:", error);
            alert("Error connecting to backend");
        });
}