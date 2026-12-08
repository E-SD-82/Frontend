const pond = document.querySelector('#pond');
const summonBtn = document.querySelector('#summon-btn');
const addForm = document.querySelector('#add-form');

// with Template String
const renderDucks = (ducksArray, container) => {
	container.innerHTML = '';
	ducksArray.forEach(({ imgUrl, name, quote }) => {
		container.innerHTML += ` 
        <div class='shadow-xl hover:shadow-2xl hover:cursor-pointer w-96 rounded-md m-auto flex-flex-col'>
             <figure class='rounded-t-md overflow-hidden w-full h-96'>
                <img
                    class='w-full h-full'
                    src=${imgUrl}
                    alt=${name}
                />
            </figure>
            <div class='flex flex-col p-6 pt-2 rounded-b-md bg-slate-800 h-40'>
                <h2 class='text-3xl border-b-2 mb-4 border-b-gray-400'>
                    ${name}
                </h2>
                <p>${quote}</p>
            </div>
        </div>
        `;
	});
};

// with .createElement()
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

const errorHandler = (errorMsg, container) => {
	console.error(errorMsg);
	const h2 = document.createElement('h2');
	h2.className = 'inline-block m-auto text-6xl mb-6 text-red-600';
	h2.textContent = errorMsg;
	container.append(h2);
};

const getAllDucks = async () => {
	const res = await fetch('https://duckpond-89zn.onrender.com/wild-ducks');

	if (!res.ok) throw new Error(`${res.status}. Something went wrong!`);

	const data = await res.json();
	return data;
};

const createDuck = async (newDuck) => {
	const res = await fetch('https://duckpond-89zn.onrender.com/wild-ducks', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(newDuck)
	});

	if (!res.ok) throw new Error(`${res.status}. Something went wrong!`);

	const data = await res.json();
	return data;
};

// summonBtn.addEventListener('click', () => {
// 	fetch('https://duckpond-89zn.onrender.com/wild-ducks')
// 		.then((res) => {
// 			if (!res.ok) throw new Error(`${res.status}. Something went wrong!`);
// 			// console.log(res);
// 			return res.json();
// 		})
// 		.then((data) => renderDucks(data, pond))
// 		.catch((error) => errorHandler(error.message, pond));

// 	// renderDucks(ducksInThePond, pond)
// });

summonBtn.addEventListener('click', async () => {
	try {
		const allDucks = await getAllDucks();
		console.log(allDucks);
		renderDucks(allDucks, pond);
	} catch (error) {
		errorHandler(error.message, pond);
	}
});

addForm.addEventListener('submit', async (e) => {
	e.preventDefault();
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

		const duckData = await createDuck(newDuck);
		console.log(duckData);
		renderSingleDuck(duckData, pond);
		e.target.reset();
	} catch (error) {
		alert(error.message);
	}
});
