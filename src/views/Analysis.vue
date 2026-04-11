<template>
  <div>
    <h1>Analysis</h1>
    <p>Análise patrimonial e fluxo de caixa.</p>
    <button @click="exportReport" id="btn-export">Exportar Relatório</button>
    <div class="circular-progress">
      <div class="circular-progress__fill" ref="progressFill"></div>
    </div>
    <div class="rule-item">
      <div class="rule-item__fill" data-width="70%"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Analysis',
  data() {
    return {
      periods: ['Mensal', 'Trimestral', 'Semestral', 'Anual'],
      currentPeriodIndex: 0
    }
  },
  mounted() {
    console.log('Analysis.vue mounted')
    this.animateProgress();
    this.observeRuleBars();
  },
  methods: {
    exportReport() {
      const btn = document.getElementById('btn-export');
      const ORIGINAL_TEXT = 'Exportar Relatório';
      const LOADING_TEXT = 'Gerando PDF...';
      const SUCCESS_TEXT = '✓ Exportado!';
      const RESET_DELAY_MS = 2000;

      btn.textContent = LOADING_TEXT;
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = SUCCESS_TEXT;
      }, 900);

      setTimeout(() => {
        btn.textContent = ORIGINAL_TEXT;
        btn.disabled = false;
      }, RESET_DELAY_MS + 900);
    },
    animateProgress() {
      const progressFill = this.$refs.progressFill;
      const CIRCUMFERENCE = 283;

      if (progressFill) {
        progressFill.style.strokeDashoffset = CIRCUMFERENCE.toString();

        this.$nextTick(() => {
          progressFill.style.transition = 'stroke-dashoffset 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)';
          const TARGET_PCT = 0.85;
          progressFill.style.strokeDashoffset = (CIRCUMFERENCE * (1 - TARGET_PCT)).toString();
        });
      }
    },
    observeRuleBars() {
      const ruleFills = document.querySelectorAll('.rule-item__fill');

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const fill = entry.target;
            const target = fill.dataset.width ?? '0%';
            fill.style.width = target;
            observer.unobserve(fill);
          }
        });
      }, { threshold: 0.3 });

      ruleFills.forEach(fill => observer.observe(fill));
    }
  }
}
</script>

<style scoped>
/* Move styles from css/analysis.css here if needed */
</style>