const searchImages = async (text) => {
  const keyApi = "59066537-85895c41a430ff181e272d519";
  const api = await fetch(`https://pixabay.com/api/?key=${keyApi}&q=${text}`);
  return await api.json();
};

const createTag = (tag) => {
  return `<a href="#" onClick="loadGallery('${tag}')">
    ${tag}
    </a>
  `;
};

const createCard = ({ webformatURL, pageURL, tags, likes, comments }) => {
  const card = document.createElement("div");
  card.classList.add("card-container");
  card.innerHTML = `
    <a href="${pageURL}" class="card-image">
    <img src ="${webformatURL}"/>
    </a>

    <div class="card-info">
        <div class="card-tag">
          ${tags.split(",").slice(0, 2).map(createTag).join("")}
        </div>

        <div class="card-actions">
            <div class="card-link">
              <i class="fa-regular fa-thumbs-up"></i>
                <span>${likes}</span>
            </div>
            <div class="card-comment">
            <i class="fa-regular fa-comment"></i>
                <span>${comments}</span>
            </div>
            <div class="card-save">
            <i class="far fa-bookmark"></i>
            </div>
        </div>
        
    </div>

    `;
  return card;
};

const loadGallery = async (text, page = 1) => {
  const container = document.querySelector(".container-gallery");
  const { hits, totalHits } = await searchImages(`${text}&page=${page}`);
  const cards = hits.map(createCard);
  container.replaceChildren(...cards);
  const totalPages = Math.ceil(totalHits / 20);

  document.querySelector(".total-page").textContent = `/ ${totalPages}`;
  document.querySelector("#search-input").value = text;
  document.querySelector("#page").value = page;
};

const handleKeyPress = ({ key, target }) => {
  if (key === "Enter") {
    loadGallery(target.value);
  }
};

const handlePage = ({ key, target }) => {
  const text = document.querySelector("#search-input").value;
  if (key === "Enter") {
    loadGallery(text, target.value);
  }
};


const handleRight = ()=>{
  let page = Number(document.querySelector("#page").value);
  const text = document.querySelector("#search-input").value;
  const totalPages = Number(document.querySelector(".total-page").textContent.replace('/',''));

  if(page < totalPages){
    page++;
    loadGallery(text, page)
  }
}

const handleLeft = ()=>{
   let page = Number(document.querySelector("#page").value);
  const text = document.querySelector("#search-input").value;

  if(page > 1){
    page--;
    loadGallery(text, page)
  }
}

document
  .querySelector("#search-input")
  .addEventListener("keypress", handleKeyPress);

document.
querySelector("#page").
addEventListener("keypress", handlePage);


document.
querySelector(".arrow-right").
addEventListener("click", handleRight);


document.
querySelector(".arrow-left").
addEventListener("click", handleLeft);
