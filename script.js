const API_URL = "https://script.google.com/macros/s/AKfycbxG31ao-UEBJsFqFiea-SgisXojTw0Y95MgnzRZEdTIkfiv3quZPoGVg3TIz-5wDlmz/exec"
fetch(API_URL)
  .then(res => res.json())
  .then(data => {
    const cards = document.getElementById("cards");
    const loading = document.getElementById("loading");

    loading.style.display = "none";

    if (data.length === 0) {
      cards.innerHTML = "<p class='empty'>No messages yet 🤍</p>";
      return;
    }

    data.reverse().forEach(item => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <h3>${item.nama}</h3>
        <p>${item.pesan}</p>
      `;

      cards.appendChild(card);
    });
  })
  .catch(err => {
    document.getElementById("loading").innerText = "Failed to load messages 💔";
    console.error(err);
  });
