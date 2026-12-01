// LOOPS
// for loop
for (let i = 0; i < 5; i++) {
	// console.log("It's party time!");
	// console.log('The current index is:', i);
}

// while loop
// while (true) {
// 	console.log('I will print');
// }

let percentLoaded = 0;

// while (percentLoaded < 100) {
// 	console.log('Loading...');

// 	percentLoaded += 10;
// }

let stillLoading = true;

// while (stillLoading) {
// 	console.log('Loading...');

// 	stillLoading = false;
// }

// do while
while (false) {
	console.log('Will I print?');
}

// do {
// 	console.log('What about me?');
// } while (false);

// Arrays
// const wizard = 'wizard';
// const rogue = 'rogue';
// const bard = 'bard';
// const paladin = 'paladin';

const dndClasses = ['wizard', 'rogue', 'bard', 'paladin'];

// console.log('dndClasses:', dndClasses);
// console.log('dndClasses length:', dndClasses.length);
// console.log(dndClasses[0]);
// console.log(dndClasses[1]);
// console.log(dndClasses[2]);
// console.log(dndClasses[3]);

dndClasses[3] = 'monk';

// console.log(dndClasses[3]);

// dndClasses[5] = 'paladin';
// loop over an array
// for (let i = 0; i < dndClasses.length; i++) {
// 	console.log(dndClasses[i]);
// }

// for.. of
// for (const dndClass of dndClasses) {
// 	console.log(dndClass);
// }

const mixedArray = [true, 'string', 45, [2, 3, 4]];

// Array methods
// copy an array with spread operator
const dndClassesCopy = [...dndClasses];

// .push()
// mutates array
// returns new length of array
const newLength = dndClasses.push('fighter');
// console.log(newLength);

// console.log(dndClasses);

// .pop()
// mutates original array
// returns item that was removed
const returnOfPop = dndClasses.pop();

// console.log(returnOfPop);
// console.log(dndClasses);
// console.log(dndClassesCopy);

// .shift()
dndClasses.shift();

// .unshift()
dndClasses.unshift('warlock');
// console.log(dndClasses);

// .reverse() & .toReversed()
// .reverse() mutates the original array
dndClasses.reverse();
// console.log(dndClasses);

// .toReversed() does NOT mutate original array
// returns a reversed copy of array
const dndClassesReversed = dndClasses.toReversed();
console.log(dndClasses);
// console.log(dndClassesReversed);

// .splice()
// dndClasses.splice(1, 2);
dndClasses.splice(2, 1, 'sorcerer', 'barbarian');
console.log(dndClasses);

// .toSpliced()
const newDndClasses = dndClasses.toSpliced(1, 0, 'wizard');
console.log(dndClasses);
console.log('newDndClasses:', newDndClasses);

// .slice()
// does NOT mutate original array
// returns a copy
const shallowClasses = dndClasses.slice(0, 3);

console.log('shallowClasses:', shallowClasses);

// .join()
const dndClassStr = dndClasses.join('-');
console.log(dndClassStr);

console.log(dndClassStr.split('-'));

let mySentence = 'This is a sentence.';
const mySentenceArray = mySentence.split(' ');
console.log(mySentenceArray);
for (const word of mySentenceArray) {
	let firstLetter = word.charAt(0);
	firstLetter = firstLetter.toUpperCase();
}
