const root = document.documentElement;
const glass = document.querySelector('.glass');
const theme = document.querySelector('.theme');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

let changingTheme = false;

function applyTheme() {
  const evening = root.classList.toggle('evening');
  theme.setAttribute('aria-pressed', String(evening));
  theme.querySelector('.theme-icon').textContent = evening ? '☀' : '☾';
  theme.lastChild.nodeValue = evening ? ' Daylight' : ' Evening';
}

theme.addEventListener('click', async () => {
  if (changingTheme) return;
  if (!document.startViewTransition || motion.matches) {
    applyTheme();
    return;
  }

  changingTheme = true;
  try {
    await document.startViewTransition(applyTheme).finished;
  } finally {
    changingTheme = false;
  }
});

glass.addEventListener('pointermove', (event) => {
  if (motion.matches) return;
  const box = glass.getBoundingClientRect();
  glass.style.setProperty('--x', ((event.clientX - box.left) / box.width) * 100 + '%');
  glass.style.setProperty('--y', ((event.clientY - box.top) / box.height) * 100 + '%');
});
glass.addEventListener('pointerleave', () => {
  glass.style.removeProperty('--x');
  glass.style.removeProperty('--y');
});

const signup = document.querySelector('.layout form');
signup.addEventListener('submit', (event) => {
  event.preventDefault();
  signup.reset();
  signup.querySelector('[role="status"]').textContent = 'Demo complete. Your email was not sent.';
});

const detail = document.querySelector('dialog');
const topics = {
  About: 'Armstrong Concept is a creative studio for websites, visual identities and video.',
  Process: 'We start with the brief, develop a direction, and refine it with your feedback.',
  'Web design': 'Responsive landing pages, portfolios and digital experiences.',
  'Brand identity': 'Logo design, visual systems and graphics for print and digital.',
  'Motion and video': 'Animated brand assets and short-form video ads.',
};

document.querySelectorAll('[data-topic]').forEach((button) => {
  button.addEventListener('click', () => {
    const topic = button.dataset.topic;
    detail.querySelector('h2').textContent = topic;
    detail.querySelector('.detail-copy').textContent = topics[topic];
    detail.showModal();
  });
});
