<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { profile } from '../data/portfolio'
import { useTheme } from '../composables/useTheme'
import SocialIcon from './SocialIcon.vue'

const { theme, toggle: toggleTheme } = useTheme()

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

const active = ref('')
const scrolled = ref(false)
const open = ref(false)
let observer

const onScroll = () => {
  scrolled.value = window.scrollY > 10
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) active.value = e.target.id
      })
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s))
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  observer?.disconnect()
})
</script>

<template>
  <header class="nav" :class="{ 'nav--scrolled': scrolled || open }">
    <div class="container nav__inner">
      <a href="#home" class="nav__brand" @click="open = false">
        <span class="nav__mark">JV</span>
        <span>{{ profile.shortName }}</span>
      </a>

      <div class="nav__actions">
        <button
          class="nav__theme"
          :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          :title="theme === 'dark' ? 'Light mode' : 'Dark mode'"
          @click="toggleTheme"
        >
          <SocialIcon :name="theme === 'dark' ? 'sun' : 'moon'" />
        </button>
        <button
        class="nav__toggle"
        :aria-expanded="open"
        aria-controls="nav-menu"
        aria-label="Toggle navigation"
        @click="open = !open"
      >
        <span :class="{ open }"></span>
        </button>
      </div>

      <nav id="nav-menu" class="nav__links" :class="{ 'nav__links--open': open }">
        <a
          v-for="link in links"
          :key="link.id"
          :href="`#${link.id}`"
          :class="{ active: active === link.id }"
          @click="open = false"
        >
          {{ link.label }}
        </a>
        <a href="#contact" class="btn btn--ghost btn--sm nav__cta" @click="open = false">Hire me</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  transition: background var(--dur) var(--ease), box-shadow var(--dur) var(--ease), border-color var(--dur) var(--ease);
  border-bottom: 1px solid transparent;
}
.nav--scrolled {
  background: var(--nav-bg);
  backdrop-filter: saturate(180%) blur(12px);
  border-bottom-color: var(--border);
}
/* glowing HUD rule under the bar */
.nav--scrolled::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--primary) 50%, transparent);
  opacity: 0.6;
  box-shadow: var(--glow);
}
.nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 68px;
}
.nav__brand {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-heading);
  font-size: 1.05rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text);
}
.nav__mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: var(--radius);
  background: var(--mark-bg);
  color: var(--on-primary);
  font-family: var(--font-heading);
  font-size: 0.85rem;
  letter-spacing: 0.02em;
  box-shadow: var(--glow);
}
.nav__actions {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  order: 3;
  margin-left: 0.5rem;
}
.nav__links {
  order: 2;
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}
.nav__links a:not(.btn) {
  padding: 0.5rem 0.85rem;
  border-radius: var(--radius);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-muted);
  transition: color var(--dur) var(--ease), background var(--dur) var(--ease);
}
.nav__links a:not(.btn):hover {
  color: var(--text);
}
.nav__links a.active {
  color: var(--primary);
  background: var(--primary-soft);
  text-shadow: var(--glow-text);
  box-shadow: inset 0 -1px 0 var(--primary);
}
.nav__cta {
  margin-left: 0.75rem;
}
.nav__theme {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text-muted);
  transition: color var(--dur) var(--ease), border-color var(--dur) var(--ease);
}
.nav__theme:hover {
  color: var(--primary);
  border-color: var(--primary);
}
.nav__theme svg {
  width: 20px;
  height: 20px;
}
.nav__toggle {
  display: none;
  width: 44px;
  height: 44px;
  border: 0;
  background: none;
  cursor: pointer;
  position: relative;
}
.nav__toggle span,
.nav__toggle span::before,
.nav__toggle span::after {
  position: absolute;
  left: 12px;
  width: 20px;
  height: 2px;
  background: var(--text);
  border-radius: 2px;
  transition: transform var(--dur) var(--ease), background var(--dur) var(--ease);
  content: '';
}
.nav__toggle span {
  top: 21px;
}
.nav__toggle span::before {
  left: 0;
  top: -6px;
}
.nav__toggle span::after {
  left: 0;
  top: 6px;
}
.nav__toggle span.open {
  background: transparent;
}
.nav__toggle span.open::before {
  transform: translateY(6px) rotate(45deg);
}
.nav__toggle span.open::after {
  transform: translateY(-6px) rotate(-45deg);
}

@media (max-width: 860px) {
  .nav__toggle {
    display: block;
  }
  .nav__links {
    position: absolute;
    top: 68px;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    padding: 0.75rem 1.25rem 1.25rem;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    box-shadow: var(--shadow-md);
    display: none;
  }
  .nav__links--open {
    display: flex;
  }
  .nav__links a:not(.btn) {
    padding: 0.75rem;
  }
  .nav__cta {
    margin: 0.5rem 0 0;
    justify-content: center;
  }
}
</style>
