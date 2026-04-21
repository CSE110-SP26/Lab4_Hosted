async function fetchData() {
    let response = await fetch("citylots.json");
    let data = await response.json();

    document.getElementById("data-output").textContent =
        "Fetched citylots.json\n\nTop-level keys: " + Object.keys(data).join(", ");
}

function initExpose() {
    document.getElementById("fetch-data").addEventListener("click", fetchData);
}

window.addEventListener("DOMContentLoaded", initExpose);