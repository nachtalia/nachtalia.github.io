<script setup>
import { skills, otherSkills } from '../data/portfolio'
</script>

<template>
  <section id="skills" class="section">
    <div class="container">
      <div class="section-head" v-reveal>
        <p class="eyebrow">02 // Skills</p>
        <h2 class="section-title">Tools I work with</h2>
        <p class="section-sub">A full-stack toolkit centred on the PHP and JavaScript ecosystems.</p>
      </div>

      <div class="skills">
        <div v-for="(s, i) in skills" :key="s.name" class="skill hud-frame" v-reveal="i * 60">
          <img :src="s.icon" :alt="''" width="28" height="28" />
          <div>
            <strong>{{ s.name }}</strong>
            <span>{{ s.area }}</span>
          </div>
        </div>
      </div>

      <div class="others" v-reveal>
        <span class="others__label">Also familiar with</span>
        <ul>
          <li v-for="o in otherSkills" :key="o">{{ o }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
.skill {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem 1.5rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  transition: border-color var(--dur) var(--ease), box-shadow var(--dur) var(--ease), transform var(--dur) var(--ease);
}
.skill:hover {
  border-color: var(--line);
  box-shadow: var(--glow-box);
  transform: translateY(-2px);
}
.skill img {
  width: 44px;
  height: 44px;
  padding: 9px;
  border-radius: var(--radius);
  background: var(--icon-tile);
}
.skill strong {
  display: block;
}
.skill span {
  font-size: 0.85rem;
  color: var(--text-muted);
}
.others {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
}
.others__label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-muted);
}
.others ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
}
.others li {
  padding: 0.35rem 0.8rem;
  border-radius: var(--radius);
  background: var(--bg-alt);
  font-size: 0.85rem;
  font-weight: 500;
}
@media (max-width: 860px) {
  .skills {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 520px) {
  .skills {
    grid-template-columns: 1fr;
  }
}
</style>
