// What is this?
/* THis is a
multi-line comment.*/

20 + 5;
// console.log(20 + 5);

// VARIABLES
let result = 20 + 5;
// console.log('result:', result);

result = '25';
// console.log('result after reassigning:', result);

const somethingToKeep = 'I cannot be changed!';

// somethingToKeep = 'Changed!';

var dontUseMe = "Really, don't use me";

let notDefinedYet;
// console.log(notDefinedYet);

let iAmNothing = null;

const isCodingFun = true;
let isOn = true;

// ARITHMETIC
let myNum = 7;

// myNum = 7 + 11;
myNum += 11;
myNum *= 11;

// myNum += 1;
myNum++;
myNum--;

// console.log('myNum:', myNum);

const remainder = 11 % 2;
// console.log('remainder:', remainder);

// COMPARISONS
const trueThing = !false;

// console.log(trueThing);

//AND
// console.log(10 > 5 && !(4 < 5));

//OR
// console.log(10 > 5 || 4 > 5);

// IF/ELSE, IF/ELSE IF
// global scope
let weatherToday;
let temp = 20;

// let weatherToday = 'Hot';
if (temp >= 20) {
	let weatherToday = 'toasty';
	let localVar = 'I am a local!';
	// console.log('localVar', localVar);
	weatherToday = 'toasty';
	// console.log('inside if:', weatherToday);
} else if (temp >= 10) {
	weatherToday = 'chilly';
} else if (temp >= 0) {
	weatherToday = 'cold';
} else {
	weatherToday = 'Unclear';
}

// console.log('localVar', localVar);
// console.log('weatherToday:', weatherToday);

let isPlayTime = true;

// if (isPlayTime) {
// 	console.log('Yay, time to play!');
// } else {
// 	console.log('Oh no, I have to work :(');
// }

// ternary operator
isPlayTime
	? console.log('Yay, time to play!')
	: console.log('Oh no, I have to work :(');

// switch statement
let dndClass = 'wizard';

// if (dndClass === 'fighter') {
// 	console.log("I'm very strategic!");
// } else if (dndClass === 'monk') {
// 	console.log('Who needs weapons, when I have my fists!');
// } else if (dndClass === 'wizard') {
// 	console.log('I get my magic from books!');
// } else {
// 	console.log('I love DnD!');
// }

switch (dndClass) {
	// dndClass === 'fighter'
	case 'fighter':
		console.log("I'm very strategic!");
		break;
	case 'monk':
		console.log('Who needs weapons, when I have my fists!');
		break;
	case 'wizard':
		console.log('I get my magic from books!');
	case 'sorcerer':
	case 'warlock':
		console.log('I can do powerful magic!');
		break;
	default:
		console.log('I love DnD!');
}

// Functions
// function declarations
function sayHelloWorld() {
	console.log('Hello world!');
}

// console.log(sayHelloWorld());

function writeAMessage() {
	return 'Hello world!';
}

const helloMessage = writeAMessage();
console.log(helloMessage);

// function expressions
const goodByeWorld = function () {
	console.log('Goodbye, cruel world!');
};
goodByeWorld();

// arrow functions
const makeASandwich = () => {
	console.log('Here is your sandwich!');
};

makeASandwich();

const square = (num) => {
	return num * num;
};

console.log(square(8));

const multiply = (num1, num2 = 8) => {
	return num1 * num2;
};

const fiveTimesSeven = multiply(5, 7);
console.log(fiveTimesSeven);
console.log(multiply(6, 7));
console.log(multiply(5));
