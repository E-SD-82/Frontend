// Array of 10 random tasks as strings
const tasks = [
	'Complete the project',
	'Attend the meeting',
	'Write a report',
	'Review the code',
	'Fix the bugs',
	'Update the documentation',
	'Plan the next sprint',
	'Conduct user testing',
	'Optimize the performance',
	'Design'
];
// HTML Structure:
// Use the provided HTML structure which includes three buttons and an empty ul element.
// JavaScript Tasks:
const addBtn = document.querySelector('#add-item-btn');
const alertBtn = document.querySelector('#alert-btn');
const logBtn = document.querySelector('#console-btn');
const itemList = document.querySelector('#item-list');
addBtn.addEventListener('click', () => {
	// Attach an event to the first button to create a new li in the ul with a
	//  random task from the provided array.
	const newTask = document.createElement('li');
	const randomIndex = Math.floor(Math.random() * tasks.length);
	newTask.textContent = tasks[randomIndex];
	itemList.append(newTask);
	// Make sure you scroll to the last task so the last one is always visible!
	newTask.scrollIntoView();
});

// Attach an event to the second button to display an alert with a custom message.
alertBtn.addEventListener('click', () => alert('Do you feel alerted?'));

// Attach an event to the third button to output a custom message to the console.
logBtn.addEventListener('click', () => console.log('Clicked!'));

// What would happen if instead of element.addEventListener('click', listener) you
// used element.onclick = listener? What are the differences?
