const dndChar = {
	name: 'Kaladan',
	dndClass: 'paladin',
	level: 12,
	spellsList: ['divine smite', 'bless', "crusader's mantle"],
	// 'spells-list': ['divine smite', 'bless', "crusader's mantle"],
	yellCatchPhrase() {
		return 'To smite is right! ';
	},
	introduce() {
		return `My name is ${this.name} the ${this.dndClass}!`;
	}
};

console.log(dndChar);

console.log(dndChar.name);
// console.log(dndChar['spells-list']);
const propIWant = 'dndClass';
console.log(dndChar[propIWant]);

dndChar.level = 13;

dndChar.age = 27;

delete dndChar.age;

console.log(dndChar);
console.log(dndChar.yellCatchPhrase('Yahoo!'));
console.log(dndChar.introduce());

// destructuring
const myName = dndChar.name;
console.log(myName);

const { name, dndClass, myDndClass } = dndChar;
console.log(name, dndClass, myDndClass);
// function greet(someObj) {
// 	console.log(
// 		`Hello, my name is ${someObj.name} and I am a ${someObj.dndClass}.`
// 	);
// }
function greet({ name, dndClass, yellCatchPhrase }) {
	console.log(`Hello, my name is ${name} and I am a ${dndClass}.`);
	console.log(yellCatchPhrase());
}

greet(dndChar);

console.log(console);

// random number generator
console.log(
	dndChar.spellsList[Math.floor(Math.random() * dndChar.spellsList.length)]
);
