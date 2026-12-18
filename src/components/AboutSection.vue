<script setup>
import { profile } from '../data/portfolio'
import SocialIcon from './SocialIcon.vue'

const facts = [
  { icon: 'school', label: 'Education', value: `${profile.degree}, ${profile.school}` },
  { icon: 'pin', label: 'Based in', value: profile.location },
]
</script>

<template>
  <section id="about" class="section section--alt">
    <div class="container about">
      <div v-reveal>
        <p class="eyebrow">01 // About</p>
        <h2 class="section-title">Developer focused on useful, well-built software</h2>
      </div>
      <div class="about__body" v-reveal="100">
        <p v-for="(para, i) in profile.about" :key="i">{{ para }}</p>
        <ul class="about__facts">
          <li v-for="f in facts" :key="f.label" class="hud-frame">
            <SocialIcon :name="f.icon" />
            <div>
              <span>{{ f.label }}</span>
              <strong>{{ f.value }}</strong>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 4rem;
}
.about__body p {
  color: var(--text-muted);
  font-size: 1.05rem;
}
.about__body p + p {
  margin-top: 1rem;
}
.about__facts {
  list-style: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 2rem;
}
.about__facts li {
  display: flex;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
}
.about__facts svg {
  flex: none;
  width: 20px;
  height: 20px;
  margin-top: 2px;
  color: var(--primary);
}
.about__facts span {
  display: block;
  font-size: 0.8rem;
  color: var(--text-muted);
}
.about__facts strong {
  font-size: 0.925rem;
  font-weight: 600;
}
@media (max-width: 860px) {
  .about {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  .about__facts {
    grid-template-columns: 1fr;
  }
}
</style>
