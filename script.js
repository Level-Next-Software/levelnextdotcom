// Keep dates current
const thisYear = new Date().getFullYear();
document.getElementById('year').textContent = thisYear;
document.querySelectorAll('[data-years-since]').forEach((el) => {
  el.textContent = thisYear - Number(el.dataset.yearsSince);
});

// "Building with AI" problem picker
const topics = {
  broken: {
    title: 'Fix one thing, break two others',
    text: 'AI can build amazing things, but if what it built is beyond your understanding, you may need senior level engineering support. We find the root cause, stabilize what you have, and show you how to guide your AI tools to a more stable and maintainable solution.'
  },
  launch: {
    title: 'It works on my computer',
    text: 'Hosting, domains, databases, logins, app stores, security, firewalls, what? We walk you through what you need to get real users on it, and skip what you don\'t.'
  },
  safe: {
    title: 'Before you trust it with real data',
    text: 'We review your app for exposed secrets, weak access controls, risky data handling, OWASP Top 10 vulnerabilities, and surprise costs, then explain what to fix first. We\'ve made our way through Penetration Tests and security audits with the world\'s largest banks, and we can help you avoid the same mistakes.'
  },
  start: {
    title: 'From idea to first version',
    text: 'We help you narrow the idea, choose suitable tools, find the Minimum Viable Product (MVP), and deliver value quickly.'
  }
};

const chips = document.querySelectorAll('.chip');
chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    const topic = topics[chip.dataset.topic];
    document.getElementById('answer-title').textContent = topic.title;
    document.getElementById('answer-text').textContent = topic.text;
  });
});

// Timeline scroll buttons
const track = document.querySelector('.track');
const scrollButtons = document.querySelectorAll('[data-scroll]');
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateScrollButtons() {
  const max = track.scrollWidth - track.clientWidth;
  scrollButtons.forEach((button) => {
    const back = button.dataset.scroll === '-1';
    button.disabled = back ? track.scrollLeft <= 1 : track.scrollLeft >= max - 1;
  });
}

scrollButtons.forEach((button) => {
  button.addEventListener('click', () => {
    track.scrollBy({
      left: Number(button.dataset.scroll) * track.clientWidth * 0.7,
      behavior: calm.matches ? 'auto' : 'smooth'
    });
  });
});

track.addEventListener('scroll', updateScrollButtons, { passive: true });
window.addEventListener('resize', updateScrollButtons);
updateScrollButtons();

// Translucent header once the page is scrolled
const header = document.querySelector('.site-header');

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 10);
}

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
