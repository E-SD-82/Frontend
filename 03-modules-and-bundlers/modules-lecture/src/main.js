import {getTodos, saveTodos} from './modules/storage/todosStorage.js';
import createCard from './modules/ui/card.js';
import createPokemonCard from './modules/ui/pokemonCard.js';
import { fetchPokemon } from './modules/network/pokemonApi.js';

const cardContainer = document.getElementById('cardContainer');
const todos = getTodos();

// todos.forEach(todo => {
//   const card = createCard(todo.title, todo.content);
//   cardContainer.appendChild(card);
// });

const pokemonNames = ['Pikachu', 'Charmander', 'Bulbasaur'];

document.addEventListener('DOMContentLoaded', async () => {
  const cardContainer = document.getElementById('cardContainer');
  
  for (const name of pokemonNames) {
    const card = await createPokemonCard(name);
    cardContainer.appendChild(card);
  }
});