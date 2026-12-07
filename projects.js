const track = document.querySelector('#project-track');
const projects = Array.from(track.children);
const position = document.querySelector('#project-position');

function slideWidth() {
  return projects[1].offsetLeft - projects[0].offsetLeft;
}

function currentProject() {
  return Math.min(projects.length - 1, Math.max(0, Math.round(track.scrollLeft / slideWidth())));
}

function showPosition() {
  const label = (currentProject() + 1) + ' / ' + projects.length;
  if (position.textContent !== label) position.textContent = label;
}

function stepProject(direction) {
  const index = (currentProject() + direction + projects.length) % projects.length;
  track.scrollTo({
    left: index * slideWidth(),
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  });
}

document.querySelector('#project-prev').addEventListener('click', () => stepProject(-1));
document.querySelector('#project-next').addEventListener('click', () => stepProject(1));
track.addEventListener('keydown', event => {
  if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  stepProject(event.key === 'ArrowLeft' ? -1 : 1);
});
track.addEventListener('scroll', showPosition, {passive: true});
window.addEventListener('resize', showPosition);
showPosition();
document.querySelector('.project-controls').hidden = false;
