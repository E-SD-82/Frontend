const form = document.querySelector('form');
const ul = document.querySelector('ul');
const reloadBtn = document.querySelector('#reload');

const tasksKey = 'tasks';

const getTasks = () => JSON.parse(localStorage.getItem(tasksKey)) || [];
const createTaskLi = (newTask) => {
	const newLi = document.createElement('li');
	const newP = document.createElement('p');
	const deleteBtn = document.createElement('button');

	newLi.id = newTask.id;
	newLi.className = 'flex gap-4 items-baseline px-4 justify-between';

	newP.textContent = newTask.content;

	deleteBtn.textContent = 'Delete';
	deleteBtn.className =
		'mt-5 px-4 py-2 bg-red-500 hover:bg-red-400 text-white rounded';
	deleteBtn.addEventListener('click', (e) => {
		const currentTasks = getTasks();
		// Make sure that clicking on a given 'Delete' button,
		// deletes the item from the DOM but also from the array in localStorage.
		// Tip: use the .filter method
		const updatedTasks = currentTasks.filter(
			(quote) => quote.id !== newTask.id
		);
		localStorage.setItem(tasksKey, JSON.stringify(updatedTasks));
		e.target.parentElement.remove();
	});

	newLi.append(newP);
	newLi.append(deleteBtn);

	return newLi;
};

const renderTasks = () => {
	const tasks = getTasks();
	tasks.forEach((task) => {
		const taskLi = createTaskLi(task);
		ul.append(taskLi);
	});
};

renderTasks();
// Store data:

form.addEventListener('submit', (e) => {
	e.preventDefault();
	const taskInput = e.target.querySelector('#userInput');
	const taskValue = taskInput.value.trim();
	// From the boilerplate, get the contents of the input once the form is submitted.
	// Make sure the input is not empty before saving!
	if (!taskValue) return alert('Task cannot be empty!');
	// For every user input, create an object with the following properties:
	// id: check this out, since a UUID may not be a valid CSS selector,
	//  we will remove the hyphens and prepend the prefix task-
	// content: the user input
	const newTask = {
		id: 'task-' + crypto.randomUUID().replaceAll('-', ''),
		content: taskValue
	};
	console.log(newTask);
	const currentTasks = getTasks();
	// Store this value in localStorage as part of an array.
	// Store the new value at the beginning of the array!
	const updatedTasks = [newTask, ...currentTasks];
	localStorage.setItem(tasksKey, JSON.stringify(updatedTasks));

	const newLi = createTaskLi(newTask);
	ul.prepend(newLi);

	// Reset the form
	e.target.reset();
});
// Retrieve data:

// Every time you hit the "Submit" button, add a new list item to the empty ul.
// Make sure the new item is at the top!
// Set the id of the object as an id to the list item element, it'll come in handy.
// Within the list item, add a red button that reads 'Delete'. Make it look cool! 😀
// Attach an event to this button on click, for now, just log the id of the item!
// Make sure that when the document loads, you populate the contents
// of your storage item into the list. You can try to add an event listener of type load to the window itself!

// Reload:

// Just because we can. Add an event to the reload button so it reloads the preview. Your stored data should reload too!
reloadBtn.addEventListener('click', () => {
	window.location.reload();
});
// Bonus:

// Chances are your code for creating the list items on load and new creation is VERY similar, if not the same, try to abstract it into a reusable function called createListItem. This approach is called DRY
