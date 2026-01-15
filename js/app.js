const grid = document.getElementById("animeGrid");
const search = document.getElementById("search");

if (grid) {
  render(animeData);

  search.addEventListener("input", e => {
    const key = e.target.value.toLowerCase();
    const filtered = animeData.filter(a =>
      a.title.toLowerCase().includes(key)
    );
    render(filtered);
  });
}

function render(data) {
  grid.innerHTML = "";
  data.forEach(anime => {
    const card = document.createElement("div");
    card.className = "anime-card";
    card.innerHTML = `
      <img src="${anime.image}">
      <div class="info">
        <h3>${anime.title}</h3>
        <span>${anime.seasons.length} Seasons</span>
      </div>
    `;
    card.onclick = () => {
      localStorage.setItem("anime", JSON.stringify(anime));
      location.href = "watch.html";
    };
    grid.appendChild(card);
  });
}

const epList = document.getElementById("episodeList");
if (epList) {
  const anime = JSON.parse(localStorage.getItem("anime"));
  anime.seasons.forEach(s => {
    for (let i = 1; i <= s.episodes; i++) {
      const ep = document.createElement("div");
      ep.className = "episode";
      ep.textContent = `S${s.season} • Episode ${i}`;
      epList.appendChild(ep);
    }
  });
}
