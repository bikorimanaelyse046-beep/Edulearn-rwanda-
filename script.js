const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const search = document.getElementById('subjectSearch');
const cards = [...document.querySelectorAll('.course-card')];
const noResults = document.getElementById('noResults');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const match = card.textContent.toLowerCase().includes(query);
    card.hidden = !match;
    if (match) visible++;
  });
  noResults.hidden = visible !== 0;
});
document.querySelectorAll('[data-subject]').forEach(link => {
  link.addEventListener('click', () => {
    const subject = link.dataset.subject;
    const input = document.getElementById('subjectSearch');
    input.value = subject;
    input.dispatchEvent(new Event('input'));
  });
});
