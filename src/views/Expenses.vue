<template>
  <div>
    <h1>Expenses</h1>
    <p>Gerenciamento de despesas.</p>

    <div class="chips">
      <button type="button" class="cat-chip is-active" aria-pressed="true">Alimentação</button>
      <button type="button" class="cat-chip">Transporte</button>
      <button type="button" class="cat-chip">Lazer</button>
    </div>

    <div class="filters">
      <div class="filter-row" aria-pressed="false" tabindex="0">
        <span class="filter-row__check filter-row__check--empty"></span>
        <span>Categoria A</span>
      </div>
      <div class="filter-row" aria-pressed="false" tabindex="0">
        <span class="filter-row__check filter-row__check--empty"></span>
        <span>Categoria B</span>
      </div>
    </div>

    <div class="tabs">
      <button class="period-tab" type="button">Semana</button>
      <button class="period-tab is-active" type="button">Mês</button>
      <button class="period-tab" type="button">Ano</button>
    </div>

    <form @submit="submitQuickAdd" id="form-quick-add">
      <button type="submit" id="btn-confirmar-lancamento">Confirmar Lançamento</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'Expenses',
  mounted() {
    console.log('Expenses.vue mounted')
    this.initChips();
    this.initFilterRows();
    this.initPeriodTabs();
  },
  methods: {
    submitQuickAdd(event) {
      event.preventDefault();
      const btn = document.getElementById('btn-confirmar-lancamento');
      if (!btn) return;

      const ORIGINAL_TEXT = 'Confirmar Lançamento';
      const SUCCESS_TEXT = '✓ Lançado!';
      const RESET_DELAY_MS = 1800;

      btn.textContent = SUCCESS_TEXT;
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = ORIGINAL_TEXT;
        btn.disabled = false;
        event.target.reset();
        // Reset chips
        document.querySelectorAll('.cat-chip').forEach((c) => c.classList.remove('is-active'));
      }, RESET_DELAY_MS);
    },
    initChips() {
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
    },
    initFilterRows() {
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
    },
    initPeriodTabs() {
      document.querySelectorAll('.period-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          document.querySelectorAll('.period-tab').forEach((t) => t.classList.remove('is-active'));
          tab.classList.add('is-active');
        });
      });
    }
  }
}
</script>

<style scoped>
/* Styles */
</style>