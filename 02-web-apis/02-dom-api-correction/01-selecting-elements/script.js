// Select Elements and Log to Console:
// Select the h1 element inside the .hero-content div and log it to the console.
const h1 = document.querySelector('.hero-content h1');
console.log(h1.textContent);
// Select all the a elements inside the .nav-list and log them to the console.
const navLinks = document.querySelectorAll('.nav-list a');
console.log(navLinks);

// Select the .btn element and log it to the console.
const btn = document.querySelector('.btn');
console.log(btn);

// Modify Styles:
// Change the background color of the .header element to #b5651d.
const header = document.querySelector('.header');
console.log(header);
header.style.backgroundColor = '#b5651d';

// Change the font size of the h1 element inside the .hero-content div to 3rem.
h1.style.fontSize = '3rem';

// Change the text color of all a elements inside the .nav-list to #faf0e6.
navLinks.forEach((link) => (link.style.color = '#faf0e6'));
// navLinks.forEach((link) => console.log(link));

// for (const link of navLinks) {
// 	link.style.color = '#faf0e6';
// }

// Add Content:
// Select the .hero-content div
const heroContent = document.querySelector('.hero-content');
// create a new p element
const openingHours = document.createElement('p');

console.log(openingHours);
// assign it text  "Open daily from 7 AM to 9 PM." inside it.
openingHours.textContent = 'Open daily from 7 AM to 9 PM.';
// add it to the page
heroContent.append(openingHours);
