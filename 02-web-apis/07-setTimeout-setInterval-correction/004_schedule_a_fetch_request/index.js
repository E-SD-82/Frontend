const getSinglePokemon = async (pokeNumber) => {
	const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokeNumber}`);
	if (!res.ok) throw new Error(`${res.status}. Something went wrong!`);
	const data = await res.json();
	return data;
};

// Create a variable counter and set it to 1.
let counter = 1;
// Use setInterval to schedule a fetch request to

// const logNextPokemon = async () => {
// 	try {
// 		if (counter > 150) {
// 			clearInterval(intervalId);
// 			return;
// 		}
// 		const pokemon = await getSinglePokemon(counter);
// 		console.log({ name: pokemon.name, id: pokemon.id });
// 		counter++;
// 	} catch (error) {
// 		console.error(error);
// 	}
// };

// const intervalId = setInterval(logNextPokemon, 100);
const intervalId = setInterval(async () => {
	try {
		if (counter > 150) return clearInterval(intervalId);

		const { name, id } = await getSinglePokemon(counter);

		console.log({ name, id });

		counter++;
	} catch (error) {
		console.error(error);
	}
}, 1000);
