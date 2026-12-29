// ===== ADD YOUR PROJECTS HERE =====
// To add one, copy a whole { ... }, block and change the words.
const PROJECTS = [
  {
    title: "Online Complaint and Feedback Management System",
    about: "A university project intended to help users submit complaints and feedback online and support their management.",
    type: "Academic project",
    link: ""   // paste the GitHub or live link when ready
  },
  {
    title: "Personal Portfolio Website",
    about: "A responsive website introducing my background, interests, skills and practical work, built with HTML, CSS and JavaScript.",
    type: "Personal project",
    link: ""
  },
];

// ===== PUT YOUR CONTACT DETAILS HERE (inside the quotes) =====
const CONTACT = {
  email: "taarre44@gmail.com", // e.g. "name@gmail.com"
  telegram: "tarre_man", // username only, without @
  instagram: "tarr.eman",  // username only
  linkedin: "tarekegn-jiru-3a51aa459",   // the part after linkedin.com/in/
  facebook: "JiruBekel",   // the part after facebook.com/
  github: "taarre44-max"
};
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const menu = $('#menu'), links = $('#links');
const setMenu = open => { links.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!links.classList.contains('open'));
$$('#links a').forEach(a => a.onclick = () => setMenu(false));

// Skill filter
$$('.filters button').forEach(b => b.onclick = () => {
  $$('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('.skills li').forEach(li => li.hidden = b.dataset.f !== 'all' && li.dataset.c !== b.dataset.f);
});

// Highlight the current section in the menu
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('#links a').forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50%' });
$$('main section').forEach(s => spy.observe(s));

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Typing effect
if (!calm) {
  const words = ['Aspiring Cybersecurity Specialist', 'Networking Learner', 'Linux Explorer', 'Web Developer in Training'];
  let w = 0, n = words[0].length, step = -1;
  (function type() {
    n += step;
    $('#typed').textContent = words[w].slice(0, n);
    let wait = step > 0 ? 70 : 35;
    if (n === 0) { step = 1; w = (w + 1) % words.length; }
    else if (n === words[w].length) { step = -1; wait = 1800; }
    setTimeout(type, wait);
  })();

  // Photo tilts toward the mouse
  const win = $('.window');
  win.onmousemove = e => {
    const r = win.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    win.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  };
  win.onmouseleave = () => win.style.transform = '';
}
$('#year').textContent = new Date().getFullYear();

// Contact cards
const sites = { email: ['Email','https://mail.google.com/mail/?view=cm&fs=1&to='], telegram: ['Telegram','https://t.me/'], instagram: ['Instagram','https://instagram.com/'], linkedin: ['LinkedIn','https://linkedin.com/in/'], facebook: ['Facebook','https://facebook.com/'], github: ['GitHub','https://github.com/'] };
for (const [key, [name, base]] of Object.entries(sites)) {
  const value = CONTACT[key].trim();
  const card = document.createElement(value ? 'a' : 'div');
  card.className = key;
  if (value) { card.href = base + value; card.target = '_blank'; card.rel = 'noopener noreferrer'; }
  const title = document.createElement('b'), text = document.createElement('span');
  title.textContent = name;
  text.textContent = value || 'Coming soon';
  card.append(title, text);
  $('#social').append(card);
}

// Project list
PROJECTS.forEach((p, i) => {
  const box = document.createElement('details');
  box.open = i === 0;
  const add = (tag, text) => { const el = document.createElement(tag); el.textContent = text; box.append(el); return el; };
  add('summary', p.title);
  add('p', p.about);
  add('small', p.type);
  if (p.link) Object.assign(add('a', 'View project'), { href: p.link, target: '_blank', rel: 'noopener noreferrer', className: 'view' });
  $('#projectList').append(box);
});

// Copy email button (works even without an email app)
$('#copyMail').onclick = async e => {
  const button = e.currentTarget;
  try {
    await navigator.clipboard.writeText(CONTACT.email);
    button.textContent = 'Email copied ✓';
  } catch {
    button.textContent = CONTACT.email;
  }
};
