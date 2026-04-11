/**
 * Aeon Ledger – Atelier Wealth
 * Expenses page script
 */

/* --------------------------------------------------------------------------
   Category chips – single-select toggle  (mobile Adição Rápida)
   -------------------------------------------------------------------------- */
document.querySelectorAll('.cat-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.cat-chip').forEach((c) => {
      c.classList.remove('is-active');
      c.removeAttribute('aria-pressed');
    });
    chip.classList.add('is-active');
    chip.setAttribute('aria-pressed', 'true');
  });
});

/* --------------------------------------------------------------------------
   Quick-add form – submit feedback  (mobile)
   -------------------------------------------------------------------------- */
const formQuickAdd = document.getElementById('form-quick-add');

if (formQuickAdd) {
  formQuickAdd.addEventListener('submit', (event) => {
    event.preventDefault();
    const btn = document.getElementById('btn-confirmar-lancamento');
    if (!btn) return;

    const ORIGINAL_TEXT  = 'Confirmar Lançamento';
    const SUCCESS_TEXT   = '✓ Lançado!';
    const RESET_DELAY_MS = 1800;

    btn.textContent = SUCCESS_TEXT;
    btn.disabled    = true;

    setTimeout(() => {
      btn.textContent = ORIGINAL_TEXT;
      btn.disabled    = false;
      formQuickAdd.reset();
      // Reset chips to default
      document.querySelectorAll('.cat-chip').forEach((c) => c.classList.remove('is-active'));
    }, RESET_DELAY_MS);
  });
}

/* --------------------------------------------------------------------------
   Filter rows – toggle active  (mobile Busca Editorial)
   -------------------------------------------------------------------------- */
document.querySelectorAll('.filter-row').forEach((row) => {
  const toggle = () => {
    const isActive = row.getAttribute('aria-pressed') === 'true';
    row.setAttribute('aria-pressed', String(!isActive));
    row.classList.toggle('is-active', !isActive);

    const check = row.querySelector('.filter-row__check');
    if (check) {
      if (!isActive) {
        check.classList.remove('filter-row__check--empty');
        check.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
      } else {
        check.classList.add('filter-row__check--empty');
        check.innerHTML = '';
      }
    }
  };

  row.addEventListener('click', toggle);
  row.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
  });
});

/**
 * Aeon Ledger – Atelier Wealth
 * Expenses page script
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
   Period tabs – chart filter toggle
   -------------------------------------------------------------------------- */
document.querySelectorAll('.period-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.period-tab').forEach((t) => t.classList.remove('is-active'));
    tab.classList.add('is-active');
  });
});

/* --------------------------------------------------------------------------
   Pagination – page selection
   -------------------------------------------------------------------------- */
document.querySelectorAll('.page-btn[data-page]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.page-btn[data-page]').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    const page  = btn.dataset.page;
    const info  = document.getElementById('pagination-info');
    const total = 48;
    const perPage = 8;
    const from  = (page - 1) * perPage + 1;
    const to    = Math.min(page * perPage, total);

    if (info) {
      info.textContent = `Exibindo ${from}–${to} de ${total} transações`;
    }
  });
});

/* --------------------------------------------------------------------------
   "Nova Despesa" button – placeholder feedback
   -------------------------------------------------------------------------- */
const btnNovaDespesa = document.getElementById('btn-nova-despesa');

if (btnNovaDespesa) {
  btnNovaDespesa.addEventListener('click', () => {
    const ORIGINAL_TEXT  = btnNovaDespesa.textContent.trim();
    const SUCCESS_TEXT   = '✓ Em breve...';
    const RESET_DELAY_MS = 1800;

    btnNovaDespesa.textContent = SUCCESS_TEXT;
    btnNovaDespesa.disabled = true;

    setTimeout(() => {
      btnNovaDespesa.textContent = ORIGINAL_TEXT;
      btnNovaDespesa.disabled = false;
    }, RESET_DELAY_MS);
  });
}
