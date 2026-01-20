
const main = document.querySelector(".main");
const input = document.getElementById("search");
const select = document.getElementById("type");

let allShows = []; 
let allGenres = []; 

// Отримуємо дані з API
fetch("https://api.tvmaze.com/shows")
  .then(res => res.json())
  .then(json => {
    allShows = json; 
    renderCards(allShows); 
    setupGenres(allShows); 
  })
  .catch(err => console.error("Помилка завантаження:", err));


function renderCards(data) {
  main.innerHTML = ""; 

  data.forEach(element => {
    
    const summaryText = element.summary 
      ? element.summary.replace(/<[^>]*>/g, "").slice(0, 150) + "..." 
      : "Опис відсутній";

   
    const cardLink = document.createElement("a");
    cardLink.href = element.url;
    cardLink.target = "_blank";
    cardLink.classList.add("card-link"); 
  
    cardLink.dataset.name = element.name.toLowerCase();
    cardLink.dataset.genres = element.genres.join(",").toLowerCase();

  
    const container = document.createElement("div");
    container.classList.add("container");

 
    const title = document.createElement("h1");
    title.classList.add("title_block");
    title.textContent = element.name;

  
    const describe = document.createElement("p");
    describe.classList.add("describe");
    describe.textContent = summaryText;

    // Блок з картинкою
    const imgBlock = document.createElement("div");
    imgBlock.classList.add("q");
    const img = document.createElement("img");
    img.src = element.image ? element.image.medium : "https://via.placeholder.com/210x295?text=No+Image";
    imgBlock.append(img);
    
    // Футер картки 
    const footer = document.createElement("div");
    footer.classList.add("footer");
    
    
    
    const grade = document.createElement("p");
    grade.classList.add("grade");
    grade.textContent = `${element.rating.average || "N/A"}⭐`;

    const genreInfo = document.createElement("p");
    genreInfo.classList.add("watshes");
    genreInfo.textContent = element.genres[0] || "Unknown";
    
    footer.append(grade, genreInfo);
    
    // Збираємо все докупи
    container.append(title, describe, imgBlock, footer);
    cardLink.append(container);
    main.append(cardLink);
  });
}


function setupGenres(data) {
  const genresSet = new Set();
  
  data.forEach(show => {
    show.genres.forEach(g => genresSet.add(g));
  });

  // Сортуємо та додаємо жанри в select
  Array.from(genresSet).sort().forEach(genre => {
    const opt = document.createElement("option");
    opt.value = genre.toLowerCase();
    opt.textContent = genre;
    select.append(opt);
  });
}


function filterData() {
  const searchQuery = input.value.toLowerCase();
  const selectedGenre = select.value.toLowerCase();
  const cards = document.querySelectorAll(".card-link");

  cards.forEach(card => {
    const name = card.dataset.name;
    const genres = card.dataset.genres;

    const matchesSearch = name.includes(searchQuery);
    const matchesGenre = selectedGenre === "" || genres.includes(selectedGenre);


    if (matchesSearch && matchesGenre) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}


input.addEventListener("input", filterData);
select.addEventListener("change", filterData);