const { mount } = require('../node_modules/@vue/test-utils/dist/vue-test-utils.cjs.js');
const Expenses = require('../src/views/Expenses.vue').default;

describe('Expenses.vue', () => {
  let wrapper;

  beforeEach(() => {
    global.requestAnimationFrame = (cb) => cb();
    wrapper = mount(Expenses, { attachTo: document.body });
  });

  afterEach(() => {
    if (wrapper) wrapper.unmount();
    delete global.requestAnimationFrame;
    document.body.innerHTML = '';
    jest.useRealTimers();
  });

  test('clicking a chip activates it and updates aria-pressed', async () => {
    const chips = wrapper.findAll('.cat-chip');
    await chips[1].trigger('click');

    expect(chips[1].classes()).toContain('is-active');
    expect(chips[1].attributes('aria-pressed')).toBe('true');
    expect(chips[0].classes()).not.toContain('is-active');
    expect(chips[0].attributes('aria-pressed')).toBeUndefined();
  });

  test('quick add form submit disables button and resets after timeout', async () => {
    jest.useFakeTimers();
    const button = wrapper.find('#btn-confirmar-lancamento');
    await wrapper.find('#form-quick-add').trigger('submit');

    expect(button.text()).toBe('✓ Lançado!');
    expect(button.element.disabled).toBe(true);

    jest.advanceTimersByTime(1800);
    await wrapper.vm.$nextTick();

    expect(button.text()).toBe('Confirmar Lançamento');
    expect(button.element.disabled).toBe(false);
    expect(wrapper.findAll('.cat-chip.is-active')).toHaveLength(0);
  });

  test('filter row toggles aria-pressed and is-active on click', async () => {
    const row = wrapper.find('.filter-row');
    await row.trigger('click');

    expect(row.attributes('aria-pressed')).toBe('true');
    expect(row.classes()).toContain('is-active');

    await row.trigger('keydown', { key: 'Enter' });
    expect(row.attributes('aria-pressed')).toBe('false');
  });

  test('period tabs switch active class when clicked', async () => {
    const tabs = wrapper.findAll('.period-tab');
    await tabs[0].trigger('click');

    expect(tabs[0].classes()).toContain('is-active');
    expect(tabs[1].classes()).not.toContain('is-active');
  });
});
