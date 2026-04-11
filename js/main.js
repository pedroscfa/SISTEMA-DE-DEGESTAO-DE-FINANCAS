/**
 * Aeon Ledger – Atelier Wealth
 * Main script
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
   Form – submit feedback
   -------------------------------------------------------------------------- */
const btnRegistrar = document.getElementById('btn-registrar');

btnRegistrar.addEventListener('click', () => {
  const ORIGINAL_TEXT  = 'Registrar Recebimento';
  const SUCCESS_TEXT   = '✓ Recebimento Registrado!';
  const RESET_DELAY_MS = 2200;

  btnRegistrar.textContent = SUCCESS_TEXT;
  btnRegistrar.style.background = 'linear-gradient(135deg, #217a6e, #3ddc97)';

  setTimeout(() => {
    btnRegistrar.textContent = ORIGINAL_TEXT;
    btnRegistrar.style.background = '';
  }, RESET_DELAY_MS);
});
