const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-navigation');

if (menuToggle && navigation) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    navigation.classList.toggle('is-open', !expanded);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuToggle.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
    }
  });
}

const year = document.querySelector('#current-year');
if (year) year.textContent = String(new Date().getFullYear());

const enquiryForm = document.querySelector('#enquiry-form');
const formStatus = document.querySelector('#form-status');

if (enquiryForm && formStatus) {
  enquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!enquiryForm.reportValidity()) return;

    const formData = new FormData(enquiryForm);
    const details = [
      'Hello Sajawat Handicraft, I’d like to make an enquiry.',
      `Name: ${formData.get('name').trim()}`,
      formData.get('phone').trim() && `Phone: ${formData.get('phone').trim()}`,
      `Interested in: ${formData.get('interest')}`,
      formData.get('message').trim() && `Message: ${formData.get('message').trim()}`,
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/919016249230?text=${encodeURIComponent(details.join('\n'))}`;
    formStatus.replaceChildren();
    formStatus.append('We’ve prepared your message. If WhatsApp did not open, ');
    const fallbackLink = document.createElement('a');
    fallbackLink.href = whatsappUrl;
    fallbackLink.target = '_blank';
    fallbackLink.rel = 'noopener noreferrer';
    fallbackLink.textContent = 'open your enquiry in WhatsApp';
    formStatus.append(fallbackLink, '. Review it there and press send when you’re ready.');
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}
