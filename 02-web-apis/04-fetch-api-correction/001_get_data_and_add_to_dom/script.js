// *   **Fetch Data**: Write JavaScript to fetch todos from
// the JSON Placeholder API,
// we want the ToDos endpoint, [you can find more about the API docs in here]
// (https://jsonplaceholder.typicode.com).
// *   **Display Data:** Populate the DOM with the fetched todos.
// Pay attention to the completed status of each task in the response
// and style it accordingly!

// **JSON Placeholder API**: A free online REST API that you can use
// for testing and prototyping.

// This exercise should give you a good understanding of how to work with APIs
// and
// dynamically update the DOM with JavaScript. Happy coding!
const todoList = document.querySelector('#todo-list');

const getTodos = async () => {
	const res = await fetch('https://jsonplaceholder.typicode.com/todos');

	if (!res.ok) throw new Error(`${res.status}. Something went wrong!`);

	const data = await res.json();

	return data;
};

const renderTodo = (todo, container) => {
	const li = document.createElement('li');
	// li.id = todo.id;
	li.setAttribute('id', todo.id);
	li.textContent = todo.title;

	li.className = `border-2 my-2 ${todo.completed ? 'bg-green-500 ' : 'bg-red-500'}`;

	container.append(li);
};

const errorHandler = (errorMsg, container) => {
	console.error(errorMsg);
	const h2 = document.createElement('h2');
	h2.className = 'inline-block m-auto text-6xl mb-6 text-red-600';
	h2.textContent = errorMsg;
	container.append(h2);
};

const getAndRenderTodos = async () => {
	try {
		const allTodos = await getTodos();
		console.log(allTodos);

		allTodos.forEach((todo) => renderTodo(todo, todoList));
	} catch (error) {
		errorHandler(error.message, todoList);
	}
};

getAndRenderTodos();
