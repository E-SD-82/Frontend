// CRUD Operations
//CREATE & UPDATE
// .setItem()
// localStorage.setItem('newThing', 'Look Ma, I set something in localStorage!');
// localStorage.setItem('newThing', '???');

// READ
// .getItem()
const myNewThing = localStorage.getItem('newThing');
// console.log('value of newThing:', myNewThing);
// localStorage.setItem('newThing', '???');

// console.log(localStorage.getItem('newThing'));
// console.log('value of newThing after change:', myNewThing);

// DELETE
// .removeItem()
// setTimeout(() => {
// 	localStorage.removeItem('newThing');
// 	console.log('after removing:', localStorage.getItem('newThing'));
// 	console.log('variable after removing:', myNewThing);
// }, 2000);

// .clear()
// localStorage.setItem(
// 	'secondThing',
// 	'Look Ma, I set something else in localStorage!'
// );
// localStorage.setItem(
// 	'thirdThing',
// 	'Look Ma, I set a third thing in localStorage!'
// );

// setTimeout(() => {
// 	localStorage.clear();
// }, 1000);

const addForm = document.querySelector('#my-pond-add-form');
const myPond = document.querySelector('#my-pond');
// const myDucks = JSON.parse(localStorage.getItem('myDucks')) || [];
// const parsedDucks = JSON.parse(myDucks);
// console.log(myDucks);
// console.log(typeof myDucks);
// console.log(parsedDucks);
// console.log(Array.isArray(parsedDucks));

// oneline without brackets has implied return keyword
const getDucksFromStorage = () =>
	JSON.parse(localStorage.getItem('myDucks')) || [];
// same as above
// const getDucksFromStorage = () => {
// 	return JSON.parse(localStorage.getItem('myDucks')) || [];
// };
const renderSingleDuck = (duckObj, container) => {
	const { imgUrl, name, quote } = duckObj;
	const card = document.createElement('div');
	card.className =
		'shadow-xl hover:shadow-2xl hover:cursor-pointer w-96 rounded-md m-auto flex-flex-col';

	const figure = document.createElement('figure');
	figure.className = 'rounded-t-md overflow-hidden w-full h-96';
	const img = document.createElement('img');
	img.className = 'w-full';
	img.src = imgUrl;
	img.alt = name;
	figure.appendChild(img);

	const body = document.createElement('div');
	body.className = 'flex flex-col p-6 pt-2 rounded-b-md bg-slate-800 h-40';
	const title = document.createElement('h2');
	title.className = 'text-3xl border-b-2 mb-4 border-b-gray-400';
	title.textContent = name;
	const text = document.createElement('p');
	text.textContent = quote;
	body.appendChild(title);
	body.appendChild(text);

	card.appendChild(figure);
	card.appendChild(body);

	container.appendChild(card);
};
const myDucks = getDucksFromStorage();

myDucks.forEach((duck) => renderSingleDuck(duck, myPond));

addForm.addEventListener('submit', (e) => {
	e.preventDefault();
	const currentDucks = getDucksFromStorage();
	const name = e.target.querySelector('#name').value.trim();
	const imgUrl = e.target.querySelector('#img-url').value.trim();
	const quote = e.target.querySelector('#quote').value.trim();

	try {
		if (!name) {
			throw new Error('Name is required');
		}
		if (!imgUrl) {
			throw new Error('Image URL is required');
		}
		if (!quote) {
			throw new Error('Quote is required');
		}
		const newDuck = {
			name,
			imgUrl,
			quote
		};

		const updatedDucks = [...currentDucks, newDuck];

		localStorage.setItem('myDucks', JSON.stringify(updatedDucks));
		renderSingleDuck(newDuck, myPond);
		e.target.reset();
	} catch (error) {
		alert(error.message);
	}
});
