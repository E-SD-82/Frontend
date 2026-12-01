// 1.  Define a variable `temperature` and set it to any integer to represent the temperature in degrees Celsius.
let temperature = 30;
// 2.  Use `if/else` to advise wearing a coat if the temperature is below 15 degrees.
if (temperature < 15) {
	console.log('Take coat.');
} else {
	console.log('Do nothing.');
}

// 3.  Use `if/else if/else` to give advice based on three temperature ranges:
//     *   Below 15 degrees: suggest a coat.
if (temperature < 15) {
	console.log('Take coat.');
	//     *   Between 15 and 25 degrees: suggest a sweater.
} else if (temperature >= 15 && temperature <= 25) {
	console.log('Take sweater.');
	//     *   Above 25 degrees: suggest a t-shirt.
} else if (temperature > 25) {
	console.log('Take t-shirt.');
} else {
	console.log('Do nothing.');
}
// 4.  Use a `switch` statement to provide advice based on specific temperatures
//  (just a few for example): 10, 20, and 30 degrees.
switch (temperature) {
	// temperature === 10
	case 10:
		console.log('Wear a coat.');
		break;
	// temperature === 20
	case 20:
		console.log('Wear a sweater.');
		break;
	// temperature === 30
	case 30:
		console.log('Wear a t-shirt.');
		break;
	default:
		console.log('Do nothing.');
}

switch (true) {
	// true === temperature < 15
	case temperature < 15:
		console.log('Take sweater.');
}

// 5.  Print the results for each task to the console.

// Play with different values for `temperature` and different scenarios!
