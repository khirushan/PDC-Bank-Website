// Load and display services using AJAX
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("services-container");

    fetch("assets/data/services.json")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to load services data");
            }
            return response.json();
        })
        .then(data => {
            let html = "";
            data.forEach(service => {
                html += `
                    <div class="service-card">
                        <h3>${service.title}</h3>
                        <p>${service.description}</p>
                    </div>
                `;
            });
            container.innerHTML = html;
        })
        .catch(error => {
            container.innerHTML = `<p class="error">Error loading services: ${error.message}</p>`;
        });
});
