const { mount } = require('../node_modules/@vue/test-utils/dist/vue-test-utils.cjs.js');
const Analysis = require('../src/views/Analysis.vue').default;

describe('Analysis.vue', () => {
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

    wrapper = mount(Analysis, { attachTo: document.body });
  });

  afterEach(() => {
    if (wrapper) wrapper.unmount();
    global.IntersectionObserver = originalObserver;
    delete global.requestAnimationFrame;
    document.body.innerHTML = '';
    jest.useRealTimers();
  });

  test('export button updates text, disables, and resets', async () => {
    jest.useFakeTimers();
    const button = wrapper.find('#btn-export');

    await button.trigger('click');
    expect(button.text()).toBe('Gerando PDF...');
    expect(button.element.disabled).toBe(true);

    jest.advanceTimersByTime(900);
    expect(button.text()).toBe('✓ Exportado!');

    jest.advanceTimersByTime(2000);
    await wrapper.vm.$nextTick();
    expect(button.text()).toBe('Exportar Relatório');
    expect(button.element.disabled).toBe(false);
  });

  test('progress fill receives a transition style after mount', async () => {
    await wrapper.vm.$nextTick();
    const fill = wrapper.find('.circular-progress__fill');
    expect(fill.exists()).toBe(true);
    expect(fill.element.style.transition).toContain('stroke-dashoffset');
  });
});

