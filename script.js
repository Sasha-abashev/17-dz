const API_KEY = "52883499-f8b872ddd9da854394a79b614";
const PER_PAGE = 12;
let currentPage = parseInt(localStorage.getItem("pixabayPage")) || 1;

const gallery = document.getElementById("gallery");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const loading = document.getElementById("loading");


async function fetchImages(page = 1) {
  loading.style.display = "block";

  try {
    const response = await fetch(
      `https://pixabay.com/api/?key=${API_KEY}&editors_choice=true&per_page=${PER_PAGE}&page=${page}`
    );
    const data = await response.json();
    renderImages(data.hits);
  } catch (error) {
    console.error("Помилка при завантаженні:", error);
  } finally {
    loading.style.display = "none";
  }
}


function renderImages(images) {
  images.forEach((img) => {
    const card = document.createElement("div");
    card.className = "image-card";
    card.innerHTML = `
      <img src="${img.webformatURL}" alt="${img.tags}">
    `;
    gallery.appendChild(card);
  });
}


loadMoreBtn.addEventListener("click", () => {
  currentPage++;
  localStorage.setItem("pixabayPage", currentPage);
  fetchImages(currentPage);
});


async function init() {
  for (let i = 1; i <= currentPage; i++) {
    await fetchImages(i);
  }
}

init();
