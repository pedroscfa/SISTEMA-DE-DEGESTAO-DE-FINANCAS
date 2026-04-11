<template>
  <div>
    <h1>Aeon Ledger – Atelier Wealth</h1>
    <p>Gestão financeira privada.</p>
    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/expenses">Despesas</router-link>
      <router-link to="/analysis">Análise</router-link>
      <router-link to="/goals">Metas</router-link>
    </nav>
  </div>
</template>

<script>
export default {
  name: 'Home',
  setup() {
    console.log('[Home.vue] setup()')
    return {}
  },
  created() {
    console.log('[Home.vue] created()')
  },
  mounted() {
    console.log('[Home.vue] mounted()')
  }
}
</script>

<style scoped>
/* Styles for Home */
</style>