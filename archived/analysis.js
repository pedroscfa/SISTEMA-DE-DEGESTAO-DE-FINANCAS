/**
 * Aeon Ledger – Atelier Wealth
 * Analysis page script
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
   Period selector – placeholder toggle
   -------------------------------------------------------------------------- */
const PERIODS = ['Mensal', 'Trimestral', 'Semestral', 'Anual'];
let currentPeriodIndex = 0;
const periodSelectorBtn = document.getElementById('btn-period');

if (periodSelectorBtn) {
  periodSelectorBtn.addEventListener('click', () => {
    currentPeriodIndex = (currentPeriodIndex + 1) % PERIODS.length;
    const label = periodSelectorBtn.querySelector('.period-selector__label');
    if (label) label.textContent = `Período: ${PERIODS[currentPeriodIndex]}`;
  });
}

/* --------------------------------------------------------------------------
   Category filter chips
   -------------------------------------------------------------------------- */
document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach((c) => c.classList.remove('is-active'));
    chip.classList.add('is-active');
  });
});

/* --------------------------------------------------------------------------
   Export button – placeholder feedback
   -------------------------------------------------------------------------- */
const btnExport = document.getElementById('btn-export');

if (btnExport) {
  btnExport.addEventListener('click', () => {
    const ORIGINAL_TEXT  = 'Exportar Relatório';
    const LOADING_TEXT   = 'Gerando PDF...';
    const SUCCESS_TEXT   = '✓ Exportado!';
    const RESET_DELAY_MS = 2000;

    btnExport.textContent = LOADING_TEXT;
    btnExport.disabled    = true;

    setTimeout(() => {
      btnExport.textContent = SUCCESS_TEXT;
    }, 900);

    setTimeout(() => {
      btnExport.textContent = ORIGINAL_TEXT;
      btnExport.disabled    = false;
    }, RESET_DELAY_MS + 900);
  });
}

/* --------------------------------------------------------------------------
   Circular progress – animate on load
   -------------------------------------------------------------------------- */
const progressFill = document.querySelector('.circular-progress__fill');
const CIRCUMFERENCE = 283; /* 2 * π * r  where r = 45 */

if (progressFill) {
  /* Start from empty, animate to 85% */
  progressFill.style.strokeDashoffset = CIRCUMFERENCE.toString();

  requestAnimationFrame(() => {
    progressFill.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)';
    const TARGET_PCT = 0.85;
    progressFill.style.strokeDashoffset = (CIRCUMFERENCE * (1 - TARGET_PCT)).toString();
  });
}

/* --------------------------------------------------------------------------
   Rule bars – animate widths on load via IntersectionObserver
   -------------------------------------------------------------------------- */
const ruleFills = document.querySelectorAll('.rule-item__fill');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const fill   = entry.target;
      const target = fill.dataset.width ?? '0%';
      fill.style.width = target;
      observer.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

ruleFills.forEach((fill) => {
  fill.style.width = '0%';
  observer.observe(fill);
});
