const nodes = [...document.querySelectorAll('[data-en]')];
nodes.forEach(n => n.dataset.fr = n.textContent);
let en = false;
document.querySelector('#lang').addEventListener('click', () => { en = !en; document.documentElement.lang = en ? 'en' : 'fr'; nodes.forEach(n => n.textContent = n.dataset[en ? 'en' : 'fr']); document.querySelector('#lang').setAttribute('aria-label', en ? 'Passer en français' : 'Switch to English'); document.querySelector('.visual>svg').setAttribute('aria-label', en ? 'Graphic illustration of strength training equipment' : 'Illustration graphique de matériel de musculation'); });
document.querySelector('#form').addEventListener('submit', e => { e.preventDefault(); document.querySelector('#success').hidden = false; });
function sizeBackdrop() { const h = document.querySelector(".hero"), b = document.querySelector(".photo-backdrop"); b.style.height = (h.getBoundingClientRect().bottom + window.scrollY) + "px"; }
window.addEventListener("resize", sizeBackdrop);
window.addEventListener("load", sizeBackdrop);
new ResizeObserver(sizeBackdrop).observe(document.querySelector(".hero"));
sizeBackdrop();
const syncPhoto = () => { document.body.style.setProperty("--photo-height", Math.ceil(document.querySelector(".hero").getBoundingClientRect().bottom - document.body.getBoundingClientRect().top) + "px"); };
new ResizeObserver(syncPhoto).observe(document.querySelector(".hero"));
window.addEventListener("resize", syncPhoto);
syncPhoto();
