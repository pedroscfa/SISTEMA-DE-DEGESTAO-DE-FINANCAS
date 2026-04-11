const { mount } = require('../node_modules/@vue/test-utils/dist/vue-test-utils.cjs.js');
const { createRouter, createMemoryHistory } = require('vue-router');
const App = require('../src/App.vue').default;

// Create router for tests
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    { path: '/', name: 'Home', component: { template: '<div>Home</div>' } },
    { path: '/expenses', name: 'Expenses', component: { template: '<div>Expenses</div>' } },
    { path: '/analysis', name: 'Analysis', component: { template: '<div>Analysis</div>' } },
    { path: '/goals', name: 'Goals', component: { template: '<div>Goals</div>' } }
  ]
});

describe('App.vue', () => {
  let wrapper;

  beforeEach(() => {
    wrapper = mount(App, {
      attachTo: document.body,
      global: {
        plugins: [router]
      }
    });
  });

  afterEach(() => {
    if (wrapper) wrapper.unmount();
    document.body.innerHTML = '';
  });

  test('renders the sidebar navigation labels', () => {
    expect(wrapper.text()).toContain('Overview');
    expect(wrapper.text()).toContain('Expenses');
    expect(wrapper.text()).toContain('Analysis');
    expect(wrapper.text()).toContain('Goals');
  });

  test('renders router links with the expected paths', () => {
    expect(wrapper.findComponent('#nav-overview').props('to')).toBe('/');
    expect(wrapper.findComponent('#nav-expenses').props('to')).toBe('/expenses');
    expect(wrapper.findComponent('#nav-analysis').props('to')).toBe('/analysis');
    expect(wrapper.findComponent('#nav-goals').props('to')).toBe('/goals');
  });
});