const messageContainer = document.querySelector('#message-container');
// *   Use `setTimeout` to schedule the creation of a promotion
// message after 3 seconds.
setTimeout(() => {
	// early return if message container element is not found (null)
	if (!messageContainer) return;
	// *   Create a new DOM element (e.g., a `<div>`) for the promotion
	//  message.
	const h2 = document.createElement('h2');
	h2.id = 'promotion-message';
	// *   Add some text to the promotion message, like "Special Offer:
	// Get 20% off your next purchase!".
	h2.textContent = 'Special Offer: Get 20% off your next purchase!';
	// *   Use Tailwind CSS to style the message with a background
	// color, padding, rounded corners, and centered text.
	h2.className =
		'bg-red-500 text-white p-4 rounded-lg shadow-lg max-w-md mx-auto';
	// *   Append the new element to the `message-container` div.
	messageContainer.append(h2);
	// if you want to remove it
	setTimeout(() => {
		h2.remove();
	}, 3000);
}, 3000);
