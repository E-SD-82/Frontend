// Add an event listener to handle form submission.
const contactForm = document.querySelector('#contact-form');
const output = document.querySelector('#output');
contactForm.addEventListener('submit', (e) => {
	e.preventDefault();
	// const nameInput = e.target.querySelector('#name');
	// const emailInput = e.target.querySelector('#email');
	// const messageTextArea = e.target.querySelector('#message');

	const name = e.target.querySelector('#name').value.trim();
	const email = e.target.querySelector('#email').value.trim();
	const message = e.target.querySelector('#message').value.trim();

	try {
		// Validate that all fields are not empty.
		if (!name) {
			throw new Error('Name is required');
		}
		if (!email) {
			throw new Error('Email is required');
		}
		if (!message) {
			throw new Error('Message is required');
		}

		// If validation passes, output the form data to
		// the console and display it in the p element as a list (ul)
		console.log({ name, email, message });
		output.innerHTML = `<ul>
    <li>${name}</li>
    <li>${email}</li>
    <li>${message}</li>
    </ul>`;

		output.classList.add('bg-green-500');
		output.classList.remove('bg-red-500');
		// Clear the form fields
		e.target.reset();
	} catch (error) {
		console.error(error.message);
		output.textContent = error.message;
		// If not output an error message in the p element, style it as an error.
		//  Maybe something red and flashy?
		output.classList.remove('bg-green-500');
		output.classList.add('bg-red-500');

		// Make sure to toggle the error and success styles!
	}
});
