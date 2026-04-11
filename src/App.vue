<template>
  <div id="app">
    <!-- Sidebar -->
    <aside class="sidebar" aria-label="Navegação principal">
      <div class="sidebar-brand">
        <div class="brand-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="3" width="9" height="9" rx="2" opacity=".9" />
            <rect x="13" y="3" width="9" height="9" rx="2" opacity=".6" />
            <rect x="2" y="14" width="9" height="7" rx="2" opacity=".6" />
            <rect x="13" y="14" width="9" height="7" rx="2" opacity=".9" />
          </svg>
        </div>
        <div class="brand-text">
          <p class="brand-text__title">Atelier Wealth</p>
          <p class="brand-text__subtitle">Private Banking</p>
        </div>
      </div>

      <nav class="sidebar-nav">
        <router-link class="nav-item" to="/" id="nav-overview" active-class="is-active" exact-active-class="is-active">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
          <span>Overview</span>
        </router-link>

        <router-link class="nav-item" to="/expenses" id="nav-expenses" active-class="is-active" exact-active-class="is-active">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="5" width="20" height="15" rx="2" />
            <path d="M2 10h20" />
            <path d="M6 15h4" />
          </svg>
          <span>Expenses</span>
        </router-link>

        <router-link class="nav-item" to="/analysis" id="nav-analysis" active-class="is-active" exact-active-class="is-active">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          <span>Analysis</span>
        </router-link>

        <router-link class="nav-item" to="/goals" id="nav-goals" active-class="is-active" exact-active-class="is-active">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
          </svg>
          <span>Goals</span>
        </router-link>
      </nav>

      <!-- Other sidebar elements -->
    </aside>

    <!-- Main content -->
    <main class="main">
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App',
  mounted() {
    console.log('App.vue mounted')
  }
}
</script>

<style>
/* Global styles are imported in main.js */
</style>