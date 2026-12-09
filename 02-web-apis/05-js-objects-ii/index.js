const dndChar = {
	name: 'Kaladan',
	dndClass: 'paladin',
	level: 12,
	spellsList: ['divine smite', 'bless', "crusader's mantle"],
	yellCatchPhrase() {
		return 'To smite is right!';
	},
	introduce() {
		return `My name is ${this.name} the ${this.class}!`;
	}
};

// function constructors
// function DndChar(name, dndClass, level, spellsList) {
// 	this.name = name;
// 	this.dndClass = dndClass;
// 	this.level = level;
// 	this.spellsList = spellsList;

// 	this.yellCatchPhrase = function () {
// 		return 'To smite is right!';
// 	};
// 	this.introduce = function () {
// 		return `My name is ${this.name} the ${this.class}!`;
// 	};
// }

// classes
class DndChar {
	constructor(name, dndClass, level, spellsList) {
		this.name = name;
		this.dndClass = dndClass;
		this.level = level;
		this.spellsList = spellsList;
	}
	yellCatchPhrase() {
		return 'To smite is right!';
	}
	introduce() {
		return `My name is ${this.name} the ${this.class}!`;
	}
}

const kaladan = new DndChar('Kaladan', 'paladin', 12, [
	'divine smite',
	'bless',
	"crusader's mantle"
]);

kaladan.newThing = "I'm new!";
const tobi = new DndChar('Tobi', 'wizard', 3, ['electric touch']);

console.log(dndChar);
console.log(kaladan);
console.log(tobi);

fetch('https://jsonplaceholder.typicode.com/posts/1')
	.then((response) => {
		console.log(response);
		return response.json();
	})
	.then((json) => console.log(json));
