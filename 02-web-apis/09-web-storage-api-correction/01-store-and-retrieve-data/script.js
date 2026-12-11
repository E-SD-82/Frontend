const form = document.querySelector('form');
const ul = document.querySelector('ul');
const reloadBtn = document.querySelector('#reload');
// const input = document.querySelector('#userInput');
// const input = form.querySelector('#userInput');
const quotesKey = 'quotes';

const getQuotes = () => {
	return JSON.parse(localStorage.getItem(quotesKey)) || [];
};

const createQuoteLi = (quote) => {
	const newLi = document.createElement('li');
	newLi.textContent = quote;
	return newLi;
};

const renderStorage = () => {
	const quotes = getQuotes();
	quotes.forEach((quote) => {
		const newLi = createQuoteLi(quote);
		ul.append(newLi);
	});
};

renderStorage();
// Store data:

form.addEventListener('submit', (e) => {
	e.preventDefault();
	const input = e.target.querySelector('#userInput');
	const currentQuotes = getQuotes();
	console.log(currentQuotes);
	// From the boilerplate, get the contents of the input once the form is submitted.
	const quote = input.value.trim();
	console.log(quote);
	// Make sure the input is not empty before saving!
	// if (quote === '') return alert('Cannot submit an empty quote!');
	if (!quote) return alert('Cannot submit an empty quote!');

	// Store this value in localStorage as part of an array.
	// Store the new value at the beginning of the array!

	// to do it in place
	// currentQuotes.unshift(quote)
	const updatedQuotes = [quote, ...currentQuotes];
	localStorage.setItem(quotesKey, JSON.stringify(updatedQuotes));

	const quoteLi = createQuoteLi(quote);
	// Every time you hit the "Submit" button, add a new list item to the empty ul.
	// Make sure the new item is at the top!

	// ul.insertBefore(quoteLi, ul.firstChild);
	ul.prepend(quoteLi);

	// Reset the form
	e.target.reset();
});

// Retrieve data:

// Make sure that when the document loads, you populate the
// contents of your storage item into the list. You can
// try to add an event listener
// of type load to the window itself!

// Reload:

// Just because we can. Add an event to the reload button so it reloads the preview.
//  Your stored data should reload too!
reloadBtn.addEventListener('click', () => {
	window.location.reload();
});
