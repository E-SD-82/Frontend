import { fetchPokemon } from '../network/pokemonApi.js';

async function createPokemonCard(pokemonName) {
  const card = document.createElement('div');
  card.className = 'pokemon-card';
  const title = document.createElement('h2');
  title.textContent = pokemonName;
  const content = document.createElement('p');
  content.textContent = 'Loading...';
  card.appendChild(title);
  card.appendChild(content);

  const pokemon = await fetchPokemon(pokemonName);
  content.textContent = `Type: ${pokemon.type}, HP: ${pokemon.hp}`;

  return card;
}

export default createPokemonCard;