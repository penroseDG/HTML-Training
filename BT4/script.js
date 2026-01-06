const card = document.querySelector(".card");

const fetchCard = async () => {
    const res = await fetch("https://dogapi.dog/api/v2/breeds/036feed0-da8a-42c9-ab9a-57449b530b13");
    res.json().then((data) => {
        console.log(data);
        const dog = data.data.attributes;
        const check = dog.hypoallergenic ;
        const head = `
        <div class="header">
            <h1>${dog.name}</h1>
            <p>Playful and Intelligent Companion</p>
        </div>
        `
        card.innerHTML = head;
        const body = `
            <div class="body">
    
    <div class="info">
      <p class="desc">
            ${dog.description}
      </p>

      <div class="row">
        <span class="icon red">❤</span>
        <b>Life Span</b>
        <span>${dog.life.min} - ${dog.life.max} Years</span>
      </div>

      <div class="row">
        <span class="icon blue">⚖</span>
        <b>Weight</b>
        <span>  ${dog.male_weight.min} - ${dog.male_weight.max} (Male & Female)</span>
      </div>

      <div class="row">
        <span class="icon green">🛡</span>
        <b>Hypoallergenic</b>
        <span class="yes">${check ? "Yes" : "No"}</span>
      </div>

      <div class="row">
        <span class="icon dark">🐾</span>
        <b>Group</b>
        <span>Toy Group</span>
      </div>

      <div class="traits">
        <div>💡 Intelligent</div>
        <div>⚡ Energetic</div>
        <div>❤️ Affectionate</div>
        <div>🔍 Small Game Hunter</div>
      </div>
    </div>

    <div class="image">
      <img src="data:image/jpeg;base64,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" alt="">
    </div>
  </div>
        `
        card.innerHTML += body;
    })

}

fetchCard();    