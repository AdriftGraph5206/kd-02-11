function recommend() {
    const climate = document.getElementById("climate").value;
    const type = document.getElementById("type").value;
    const budget = document.getElementById("budget").value;

    let destination = "";
    let description = "";

    if (climate === "warm" && type === "beach") {
        destination = "Bali, Indonesia";
        description = "Perfect for warm weather lovers, beautiful beaches, and affordable stays.";
    } else if (climate === "cold" && type === "nature") {
        destination = "Reykjavik, Iceland";
        description = "Ideal for cold climates, glaciers, waterfalls, and northern lights.";
    } else if (climate === "mild" && type === "city") {
        destination = "Barcelona, Spain";
        description = "A mild climate city with architecture, beaches, and great food.";
    } else if (climate === "warm" && type === "culture") {
        destination = "Marrakech, Morocco";
        description = "Warm climate, rich culture, markets, and unique experiences.";
    } else {
        destination = "Tokyo, Japan";
        description = "A versatile destination that fits many travel styles.";
    }

    document.getElementById("result").style.display = "block";
    document.getElementById("result").innerHTML =
        `<h3>Recommended Destination: ${destination}</h3><p>${description}</p>`;
}
