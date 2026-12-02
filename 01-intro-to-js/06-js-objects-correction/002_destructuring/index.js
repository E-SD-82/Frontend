// Simple Array Destructuring
const fruits = ['apple', 'banana', 'cherry', 'date'];

// Extract the first two elements from the fruits array and store them in variables fruit1 and fruit2.

// Skipping Elements in Array Destructuring

// Extract the first and third elements from the fruits array, skipping the second element.

// Simple Object Destructuring
const person = {
	name: 'John Doe',
	age: 30,
	address: {
		city: 'New York',
		zip: '10001'
	}
};

// Extract the name and age properties from the person object.

// Nested Object Destructuring

// Extract the city from the address property of the person object.

// Destructuring in Function Parameters
function displayPerson(person) {
	console.log(`Name: ${person.name}, Age: ${person.age}`);
}
// displayPerson is a function that takes a person object and logs the name and age properties using dot notation. Modify the function to destructure the name and age properties directly in the parameters.

// Modify the function to use destructuring in the parameters
