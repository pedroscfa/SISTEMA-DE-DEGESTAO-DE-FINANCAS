/**
 * Aeon Ledger – Atelier Wealth
 * Goals page script
 */

/* --------------------------------------------------------------------------
   Navigation – active state management
   -------------------------------------------------------------------------- */
document.querySelectorAll('.nav-item').forEach((item) => {
  item.addEventListener('click', (event) => {
    event.preventDefault();
    document.querySelectorAll('.nav-item').forEach((n) => n.classList.remove('is-active'));
    item.classList.add('is-active');
  });
});

/* --------------------------------------------------------------------------
   Circular ring progress – animate on load
   -------------------------------------------------------------------------- */
const CIRCUMFERENCE = 283; /* 2π × r where r = 45 */

function animateRing(selector, percentage) {
  const fill = document.querySelector(selector);
  if (!fill) return;

  fill.style.strokeDashoffset = CIRCUMFERENCE.toString();

  requestAnimationFrame(() => {
    fill.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)';
    fill.style.strokeDashoffset = (CIRCUMFERENCE * (1 - percentage)).toString();
  });
}

animateRing('.ring-progress__fill', 0.75); /* 75% – Viagem Itália */

/* --------------------------------------------------------------------------
   Goal asset bar – animate on load via IntersectionObserver
   -------------------------------------------------------------------------- */
const barFills = document.querySelectorAll('[data-width]');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.width;
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

barFills.forEach((fill) => {
  fill.style.width = '0%';
  barObserver.observe(fill);
});

/* --------------------------------------------------------------------------
   "Quick Deposit" button – submit feedback
   -------------------------------------------------------------------------- */
const btnQuickDeposit = document.getElementById('btn-quick-deposit');

if (btnQuickDeposit) {
  btnQuickDeposit.addEventListener('click', () => {
    const ORIGINAL_TEXT  = 'Quick Deposit';
    const SUCCESS_TEXT   = '✓ Depósito realizado!';
    const RESET_DELAY_MS = 2200;

    btnQuickDeposit.textContent = SUCCESS_TEXT;
    btnQuickDeposit.style.background = 'linear-gradient(135deg, #217a6e, #3ddc97)';
    btnQuickDeposit.disabled = true;

    setTimeout(() => {
      btnQuickDeposit.textContent = ORIGINAL_TEXT;
      btnQuickDeposit.style.background = '';
      btnQuickDeposit.disabled = false;
    }, RESET_DELAY_MS);
  });
}

/* --------------------------------------------------------------------------
   "+ New Objective" button – placeholder feedback
   -------------------------------------------------------------------------- */
const btnNewObjective = document.getElementById('btn-new-objective');

if (btnNewObjective) {
  btnNewObjective.addEventListener('click', () => {
    const ORIGINAL_HTML  = btnNewObjective.innerHTML;
    const LOADING_TEXT   = 'Em breve...';
    const RESET_DELAY_MS = 1800;

    btnNewObjective.textContent = LOADING_TEXT;
    btnNewObjective.disabled = true;

    setTimeout(() => {
      btnNewObjective.innerHTML = ORIGINAL_HTML;
      btnNewObjective.disabled  = false;
    }, RESET_DELAY_MS);
  });
}

/* --------------------------------------------------------------------------
   Quick-add category items – hover accessibility (keyboard)
   -------------------------------------------------------------------------- */
document.querySelectorAll('.quick-add-item').forEach((item) => {
  item.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      item.click();
    }
  });
});
