function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2200);
}

function bindPopupButtons() {
  document.querySelectorAll('.popup-btn').forEach((button) => {
    button.addEventListener('click', () => {
      showToast('Feature available in beta version');
    });
  });
}

const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  bookingForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const hours = document.getElementById('hours').value;
    const total = Number(hours) * 250;

    const message = document.getElementById('bookingMessage');
    message.textContent = `Book successful! ${name || 'Guest'} booked ${hours} hour(s) of buffalo rental. Total: ₹${total}. Development in progress beta version.`;
    showToast('Booking request received. Feature available in beta version.');
  });
}

const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', function (event) {
    event.preventDefault();
    showToast('Newsletter signup is available in beta version.');
  });
}

bindPopupButtons();
