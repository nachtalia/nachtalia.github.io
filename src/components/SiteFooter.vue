<script setup>
import { profile } from '../data/portfolio'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <p>© {{ year }} {{ profile.name }}. All rights reserved.</p>
      <a href="#home">Back to top ↑</a>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--border);
  padding: 1.75rem 0;
  font-size: 0.875rem;
  color: var(--text-muted);
}
.footer__inner {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}
.footer a {
  color: var(--text-muted);
}
.footer a:hover {
  color: var(--primary);
}
</style>
