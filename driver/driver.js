const modalOverlay = document.getElementById('modalOverlay');
const openModalBtn = document.getElementById('openModalBtn');
const modalBox = document.getElementById('modalBox');
const closeBtn = document.querySelector('.close-btn');

const openModalBtn2 = document.getElementById('openModalBtn2');
const modalBox2 = document.getElementById('modalBox2');
const closeBtn2 = document.querySelector('.close-btn2');

// Open Modal
openModalBtn.addEventListener('click', () => {
  modalOverlay.style.display = 'flex';
  modalBox.style.display = 'flex';
});

openModalBtn2.addEventListener('click', () => {
    modalBox2.style.display = 'flex';
    modalOverlay.style.display = 'flex' ;
});

// Close Modal (close button)

closeBtn.addEventListener('click', () => {
  modalOverlay.style.display = 'none';
  modalBox.style.display = 'none';
});


closeBtn2.addEventListener('click', () => {
  modalOverlay.style.display = 'none';
  modalBox2.style.display = 'none';
});

// Close Modal (click outside the modal box)
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.style.display = 'none';
    modalBox.style.display = 'none';
    modalBox2.style.display = 'none';
  }
});


