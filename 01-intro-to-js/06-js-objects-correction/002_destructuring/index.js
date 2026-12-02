// Simple Array Destructuring
const fruits = ['apple', 'banana', 'cherry', 'date'];

// Extract the first two elements from the fruits array and
//  store them in variables fruit1 and fruit2.
const [fruit1, fruit2] = fruits;
console.log(fruit1, fruit2);
// Skipping Elements in Array Destructuring

// Extract the first and third elements from the fruits array,
// skipping the second element.

const [fruitA, , fruitB] = fruits;
console.log(fruitA, fruitB);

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
const { name: personName, age, fakeOut } = person;
console.log(personName, age, fakeOut);

// Nested Object Destructuring

// Extract the city from the address property of the person object.
const {
	address: { city }
	// notHere: { fake }
} = person;

console.log(city /*fake*/);

// Destructuring in Function Parameters
// function displayPerson(person) {
// 	console.log(`Name: ${person.name}, Age: ${person.age}`);
// }
// displayPerson is a function that takes a person object and logs the name and age properties using dot notation. Modify the function to destructure the name and age properties directly in the parameters.

// Modify the function to use destructuring in the parameters
function displayPerson({ name, age }) {
	console.log(`Name: ${name}, Age: ${age}`);
}

displayPerson(person);
