// Fade-in sections
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + window.innerHeight - 100;
    sections.forEach(section => {
        if (scrollPos > section.offsetTop) {
            section.classList.add('visible');
        }
    });
});

// Parallax effect for header background
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    const offset = window.scrollY * 0.5;
    header.style.backgroundPositionY = `${offset}px`;
});

// Bloc-notes SpireNotes
const noteField = document.getElementById('note');
const saveBtn = document.getElementById('saveBtn');
const status = document.getElementById('status');

// Charger la note sauvegardée
document.addEventListener('DOMContentLoaded', () => {
    const savedNote = localStorage.getItem('spireNote');
    if (savedNote) {
        noteField.value = savedNote;
    }
});

// Sauvegarder la note
saveBtn.addEventListener('click', () => {
    localStorage.setItem('spireNote', noteField.value);
    status.textContent = 'Note sauvegardée ! ✅';
    setTimeout(() => { status.textContent = ''; }, 2000);
});
