const buttons = document.querySelectorAll('[data-scroll]');

buttons.forEach((button) => {
	button.addEventListener('click', () => {
		const selector = button.getAttribute('data-scroll');
		const target = selector ? document.querySelector(selector) : null;

		target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	});
});

const form = document.getElementById('lead-form');
const message = document.getElementById('form-msg');

form?.addEventListener('submit', (event) => {
	event.preventDefault();

	if (message) {
		message.textContent = 'Спасибо! Заявка отправлена, мы свяжемся с вами в ближайшее время.';
	}

	form.reset();
});
