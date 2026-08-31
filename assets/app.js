const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const form = document.querySelector('#application-form');
const message = form.querySelector('.form-message');
const dateField = form.elements.date;
dateField.min = new Date().toISOString().slice(0, 10);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  message.className = 'form-message';
  if (!form.checkValidity()) {
    message.textContent = 'Please complete the required fields with valid details.';
    message.classList.add('error');
    form.reportValidity();
    return;
  }
  const selected = new Date(`${dateField.value}T00:00:00`);
  if (selected < new Date(new Date().toDateString())) {
    message.textContent = 'Please choose an installation date from today onward.';
    message.classList.add('error');
    return;
  }
  message.textContent = 'Thank you — your application is ready for our team to review.';
  message.classList.add('success');
  form.reset();
  dateField.min = new Date().toISOString().slice(0, 10);
});
document.querySelector('#year').textContent = new Date().getFullYear();

const inquiryForm = document.querySelector('#inquiry-form');
const inquiryMessage = inquiryForm.querySelector('.form-message');
inquiryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  inquiryMessage.className = 'form-message';
  if (!inquiryForm.checkValidity()) {
    inquiryMessage.textContent = 'Please complete all required inquiry details.';
    inquiryMessage.classList.add('error');
    inquiryForm.reportValidity();
    return;
  }
  inquiryMessage.textContent = 'Thank you — your inquiry is ready for our team to review.';
  inquiryMessage.classList.add('success');
  inquiryForm.reset();
});
