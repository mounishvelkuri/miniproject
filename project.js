const btn = document.querySelector("#transportBtn");
const container = document.querySelector("#transportContainer");
const apiURL = "https://raw.githubusercontent.com/mounishvelkuri/chennai-api/refs/heads/main/chennai_places.json";

btn.addEventListener("click", async () => {
  container.innerHTML = "Loading spots...";

  try {
    const res = await fetch(apiURL);
    const spots = await res.json();

    container.innerHTML = "";

    spots.forEach(spot => {
      const card = document.createElement("div");
      card.classList.add("station-card");
      card.innerHTML = `
        <h3>${spot.name}</h3>
        <p>Type: ${spot.type}</p>
        <p>Address: ${spot.address}</p>
        <a href="${spot.map}" target="_blank">View on Google Maps</a>
      `;
      container.appendChild(card);
    });
  } catch (err) {
    container.innerHTML = "Error loading spots!";
  }
});