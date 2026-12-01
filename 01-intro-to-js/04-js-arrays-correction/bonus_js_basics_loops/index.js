// Yes, yes, we could do this with array methods! But those declarative approaches use these basic loop constructs under the hood! So we better learn them! 😊
// Array of animals in the zoo
const animals = ['lion', 'tiger', 'bear', 'giraffe', 'zebra', 'monkey'];

// 1.  Use a `for` loop to count the total number of animals.
// variable to store the count
let totalAnimals = 0;

// loop over the array
for (let i = 0; i < animals.length; i++) {
	// increase the count
	totalAnimals++;
}

// alternate solution
let count1 = 0;

for (count1; count1 < animals.length; count1++) {}

console.log('number of animals:', totalAnimals, count1);

// 2.  Use a `while` loop to count animals whose names have five or more letters.
// You can check the [length of a string](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length)
let animals5OrMoreChar = 0;
let i = 0;

while (i < animals.length) {
	// if animal has 5 or more letters
	if (animals[i].length >= 5) {
		//  then increment animalsOrMoreChar
		animals5OrMoreChar++;
	}

	i++;
}

console.log('animals with 5 or more letters:', animals5OrMoreChar);
// 3.  Use a `do...while` loop to count animals until you encounter an
// animal whose name starts with 'm'

let countUntilM = 0;
do {
	// if the first letter of current word in array starts with m
	// if (animals[countUntilM].charAt(0) === 'm') {
	// 	// break out of the loop
	// 	break;
	// }
	// if (animals[countUntilM][0] === 'm') {
	// 	// break out of the loop
	// 	break;
	// }
	if (animals[countUntilM].startsWith('m')) {
		// break out of the loop
		break;
	}

	countUntilM++;
} while (countUntilM < animals.length);

console.log('Count until m:', countUntilM);
