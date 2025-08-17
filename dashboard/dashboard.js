const modalOverlay = document.getElementById('modalOverlay');
const openModalBtn = document.getElementById('openModalBtn');
const modalBox = document.getElementById('modalBox');
const closeBtn = document.querySelector('.close-btn');

// Open Modal
openModalBtn.addEventListener('click', () => {
  modalOverlay.style.display = 'flex';
  modalBox.style.display = 'flex';
});

// Close Modal (close button)
closeBtn.addEventListener('click', () => {
  modalOverlay.style.display = 'none';
  modalBox.style.display = 'none';
});

// Close Modal (click outside the modal box)
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.style.display = 'none';
    modalBox.style.display = 'none';
  }
});
