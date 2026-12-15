// function createCard(title, content) {
//   const card = document.createElement('div');
//   card.className = 'card';
//   const cardTitle = document.createElement('h2');
//   cardTitle.textContent = title;
//   const cardContent = document.createElement('p');
//   cardContent.textContent = content;
//   card.appendChild(cardTitle);
//   card.appendChild(cardContent);
//   return card;
// }

const createCard = (title, content) => {
    const card = document.createElement('div');
    card.className = 'card';
    const cardTitle = document.createElement('h2');
    cardTitle.textContent = title;
    const cardContent = document.createElement('p');
    cardContent.textContent = content;
    card.appendChild(cardTitle);
    card.appendChild(cardContent);
    return card;
}

const pokemons = [ "pikachu", "ditto"]

pokemons.forEach((pokemon)=> console.log(pokemon))
export default createCard;