const openFormBtn = document.getElementById('openFormBtn');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('closeBtn');
const form = document.getElementById('applicationForm');


openFormBtn.addEventListener('click', () => {
overlay.style.display = 'flex';
});


closeBtn.addEventListener('click', () => {
overlay.style.display = 'none';
});


overlay.addEventListener('click', (e) => {
if (e.target === overlay) {
overlay.style.display = 'none';
}
});


form.addEventListener('submit', (e) => {
e.preventDefault();
alert('Application submitted successfully!');
overlay.style.display = 'none';
form.reset();
});