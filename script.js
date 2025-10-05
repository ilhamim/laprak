// Mobile navigation toggle
document.addEventListener('DOMContentLoaded', function () {
	const navToggle = document.querySelector('.nav-toggle');
	const navMenu = document.querySelector('.nav-menu');

	if (navToggle) {
		navToggle.addEventListener('click', function () {
			navMenu.classList.toggle('nav-open');
			navToggle.setAttribute('aria-expanded', navMenu.classList.contains('nav-open'));
		});
	}

	// Contact form handling
	const contactForm = document.getElementById('contact-form');
	if (contactForm) {
		contactForm.addEventListener('submit', function (e) {
			e.preventDefault();
			const name = contactForm.elements['name'].value.trim();
			const email = contactForm.elements['email'].value.trim();
			const message = contactForm.elements['message'].value.trim();
			const status = document.getElementById('form-status');

			// Simple validation
			if (!name || !email || !message) {
				status.textContent = 'Please fill in all fields.';
				status.className = 'error';
				return;
			}

			// Basic email pattern
			const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
			if (!emailPattern.test(email)) {
				status.textContent = 'Please enter a valid email address.';
				status.className = 'error';
				return;
			}

			// Use mailto fallback to open user's email client
			const subject = encodeURIComponent('Portfolio contact from ' + name);
			const body = encodeURIComponent(message + '\n\n— ' + name + '\n' + email);
			const mailto = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
			window.location.href = mailto;

			status.textContent = 'Opening your email client...';
			status.className = 'success';
			contactForm.reset();
		});
	}
});
