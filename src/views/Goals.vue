<template>
  <div>
    <h1>Goals</h1>
    <p>Metas financeiras.</p>
    <button @click="quickDeposit" id="btn-quick-deposit">Quick Deposit</button>
    <button @click="newObjective" id="btn-new-objective">+ New Objective</button>
    <div class="ring-progress">
      <div class="ring-progress__fill" ref="ringFill"></div>
    </div>
    <div class="goal-bars">
      <div class="goal-bar__fill" data-width="60%"></div>
      <div class="goal-bar__fill" data-width="80%"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Goals',
  mounted() {
    console.log('Goals.vue mounted')
    this.animateRing();
    this.observeBars();
  },
  methods: {
    quickDeposit() {
      const btn = document.getElementById('btn-quick-deposit');
      const ORIGINAL_TEXT = 'Quick Deposit';
      const SUCCESS_TEXT = '✓ Depósito realizado!';
      const RESET_DELAY_MS = 2200;

      btn.textContent = SUCCESS_TEXT;
      btn.style.background = 'linear-gradient(135deg, #217a6e, #3ddc97)';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = ORIGINAL_TEXT;
        btn.style.background = '';
        btn.disabled = false;
      }, RESET_DELAY_MS);
    },
    newObjective() {
      const btn = document.getElementById('btn-new-objective');
      const ORIGINAL_HTML = btn.innerHTML;
      const LOADING_TEXT = 'Em breve...';
      const RESET_DELAY_MS = 1800;

      btn.textContent = LOADING_TEXT;
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = ORIGINAL_HTML;
        btn.disabled = false;
      }, RESET_DELAY_MS);
    },
    animateRing() {
      const CIRCUMFERENCE = 283;
      const fill = this.$refs.ringFill;
      if (!fill) return;

      fill.style.strokeDashoffset = CIRCUMFERENCE.toString();

      this.$nextTick(() => {
        fill.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)';
        fill.style.strokeDashoffset = (CIRCUMFERENCE * (1 - 0.75)).toString();
      });
    },
    observeBars() {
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
    }
  }
}
</script>

<style scoped>
/* Styles */
</style>