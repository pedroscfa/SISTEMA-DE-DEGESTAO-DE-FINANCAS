const { mount } = require('../node_modules/@vue/test-utils/dist/vue-test-utils.cjs.js');
const Goals = require('../src/views/Goals.vue').default;

describe('Goals.vue', () => {
  let wrapper;
  let originalObserver;

  beforeEach(() => {
    jest.useFakeTimers();
    originalObserver = global.IntersectionObserver;
    global.requestAnimationFrame = (cb) => cb();

    const observe = jest.fn();
    const unobserve = jest.fn();
    global.IntersectionObserver = jest.fn(() => ({
      observe,
      unobserve,
      disconnect: jest.fn()
    }));

    wrapper = mount(Goals, { attachTo: document.body });
  });

  afterEach(() => {
    if (wrapper) wrapper.unmount();
    global.IntersectionObserver = originalObserver;
    delete global.requestAnimationFrame;
    document.body.innerHTML = '';
    jest.useRealTimers();
  });

  test('quick deposit button updates text and resets', async () => {
    const button = wrapper.find('#btn-quick-deposit');
    await button.trigger('click');

    expect(button.text()).toBe('✓ Depósito realizado!');
    expect(button.element.disabled).toBe(true);

    jest.advanceTimersByTime(2200);
    await wrapper.vm.$nextTick();

    expect(button.text()).toBe('Quick Deposit');
    expect(button.element.disabled).toBe(false);
  });

  test('new objective button updates text and resets', async () => {
    const button = wrapper.find('#btn-new-objective');
    await button.trigger('click');

    expect(button.text()).toBe('Em breve...');
    expect(button.element.disabled).toBe(true);

    jest.advanceTimersByTime(1800);
    await wrapper.vm.$nextTick();

    expect(button.text()).toBe('+ New Objective');
    expect(button.element.disabled).toBe(false);
  });

  test('IntersectionObserver is created and observes goal bar fills', () => {
    expect(global.IntersectionObserver).toHaveBeenCalled();
    const bars = wrapper.findAll('[data-width]');
    expect(bars).toHaveLength(2);
  });
});
