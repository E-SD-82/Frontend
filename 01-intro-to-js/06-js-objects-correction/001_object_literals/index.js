// Create an object called book using object literal syntax.
// The book object should have the following properties:
// title: a string representing the title of the book.
// author: a string representing the author of the book.
// pages: a number representing the total pages in the book.
// isRead: a boolean indicating if the book has been read or not.
// Add a method named summary to the book object. This method
//  should return a string summarizing the book details in the format:
// "Title: [title], Author: [author], Pages: [pages], Read: [Yes/No]".

const book = {
	title: 'The Traveller',
	author: 'John Doe',
	pages: 200,
	isRead: false,
	summary() {
		// let read;
		// if (this.isRead) {
		// 	read = 'Yes';
		// } else {
		// 	read = 'No';
		// }
		return `Title: ${this.title}, Author: ${this.author},
    Pages: ${this.pages}, Read: ${this.isRead ? 'Yes' : 'No'}`;
	}
};

console.log(book);

console.log(book.summary());
