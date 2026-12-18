<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'
import { certificates } from '../data/portfolio'
import SocialIcon from './SocialIcon.vue'

const selected = ref(null)

const onKey = (e) => {
  if (e.key === 'Escape') selected.value = null
}

watch(selected, (val) => {
  document.body.style.overflow = val ? 'hidden' : ''
  if (val) window.addEventListener('keydown', onKey)
  else window.removeEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <section id="certificates" class="section">
    <div class="container">
      <div class="section-head" v-reveal>
        <p class="eyebrow">04 // Certifications</p>
        <h2 class="section-title">Credentials</h2>
        <p class="section-sub">Certified by the Technical Education and Skills Development Authority (TESDA).</p>
      </div>

      <div class="certs">
        <button
          v-for="(c, i) in certificates"
          :key="c.title"
          class="cert hud-frame"
          :class="{ 'cert--featured': c.featured }"
          v-reveal="(i % 3) * 60"
          @click="selected = c"
        >
          <div class="cert__thumb">
            <img :src="c.image" :alt="c.title" loading="lazy" />
          </div>
          <div class="cert__info">
            <span v-if="c.featured" class="cert__badge">National Certificate</span>
            <strong>{{ c.title }}</strong>
            <span>{{ c.issuer }} · {{ c.date }}</span>
          </div>
        </button>
      </div>
    </div>

    <Teleport to="body">
      <Transition name="fade">
        <div v-if="selected" class="lightbox" role="dialog" aria-modal="true" :aria-label="selected.title" @click.self="selected = null">
          <button class="lightbox__close" aria-label="Close" @click="selected = null">
            <SocialIcon name="close" />
          </button>
          <figure>
            <img :src="selected.image" :alt="selected.title" />
            <figcaption>{{ selected.title }} — {{ selected.issuer }}, {{ selected.date }}</figcaption>
          </figure>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
.certs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
}
.cert {
  display: flex;
  flex-direction: column;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  text-align: left;
  font: inherit;
  color: inherit;
  cursor: zoom-in;
  transition: box-shadow var(--dur) var(--ease), transform var(--dur) var(--ease), border-color var(--dur) var(--ease);
}
.cert:hover {
  box-shadow: var(--glow-box);
  transform: translateY(-3px);
  border-color: var(--line);
}
.cert__thumb {
  aspect-ratio: 16 / 11;
  padding: 1rem;
  background: var(--bg-alt);
  border-bottom: 1px solid var(--border);
}
.cert__thumb {
  position: relative;
  overflow: hidden;
}
.cert__thumb img {
  position: absolute;
  inset: 1rem;
  width: calc(100% - 2rem);
  height: calc(100% - 2rem);
  object-fit: contain;
  filter: drop-shadow(0 2px 6px rgba(15, 23, 42, 0.12));
}
.cert__info {
  padding: 1rem 1.2rem 1.2rem;
}
.cert__info strong {
  display: block;
  font-size: 0.975rem;
  line-height: 1.35;
}
.cert__info > span:last-child {
  display: block;
  margin-top: 0.3rem;
  font-size: 0.825rem;
  color: var(--text-muted);
}
.cert__badge {
  display: inline-block;
  margin-bottom: 0.5rem;
  padding: 0.15rem 0.5rem;
  border-radius: var(--radius);
  border: 1px solid currentColor;
  background: var(--badge-bg);
  color: var(--badge-fg);
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 2rem;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(4px);
}
.lightbox figure {
  max-width: min(960px, 100%);
  max-height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.lightbox img {
  max-height: calc(100vh - 8rem);
  border-radius: var(--radius);
  background: #fff;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
}
.lightbox figcaption {
  margin-top: 1rem;
  color: #e2e8f0;
  font-size: 0.9rem;
  text-align: center;
}
.lightbox__close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  cursor: pointer;
}
.lightbox__close svg {
  width: 22px;
  height: 22px;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--dur) var(--ease);
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 960px) {
  .certs {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .certs {
    grid-template-columns: 1fr;
  }
}
</style>
