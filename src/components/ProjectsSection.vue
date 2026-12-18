<script setup>
import { projects } from '../data/portfolio'
import SocialIcon from './SocialIcon.vue'
</script>

<template>
  <section id="projects" class="section section--alt">
    <div class="container">
      <div class="section-head" v-reveal>
        <p class="eyebrow">Projects</p>
        <h2 class="section-title">Selected work</h2>
        <p class="section-sub">Academic and team projects covering inventory, e-commerce, scheduling and evaluation.</p>
      </div>

      <div class="projects">
        <article v-for="(p, i) in projects" :key="p.title" class="project" v-reveal="(i % 3) * 80">
          <div class="project__media">
            <img :src="p.image" :alt="`Screenshot of ${p.title}`" loading="lazy" />
          </div>
          <div class="project__body">
            <ul class="project__tags">
              <li v-for="t in p.tags" :key="t">{{ t }}</li>
            </ul>
            <h3>{{ p.title }}</h3>
            <p>{{ p.description }}</p>
            <a v-if="p.link" :href="p.link" target="_blank" rel="noopener" class="project__link">
              {{ p.linkLabel }} <SocialIcon name="arrow" />
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
.project {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: #fff;
  overflow: hidden;
  transition: box-shadow 0.25s, transform 0.25s;
}
.project:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}
.project__media {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--bg-alt);
  border-bottom: 1px solid var(--border);
}
.project__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  transition: transform 0.4s;
}
.project:hover .project__media img {
  transform: scale(1.04);
}
.project__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.25rem 1.4rem 1.4rem;
}
.project__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  list-style: none;
  margin-bottom: 0.75rem;
}
.project__tags li {
  padding: 0.2rem 0.55rem;
  border-radius: 6px;
  background: var(--primary-soft);
  color: var(--primary);
  font-size: 0.75rem;
  font-weight: 600;
}
.project h3 {
  font-size: 1.1rem;
  letter-spacing: -0.01em;
}
.project p {
  margin-top: 0.4rem;
  font-size: 0.925rem;
  color: var(--text-muted);
  flex: 1;
}
.project__link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  margin-top: 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--primary);
}
.project__link svg {
  width: 16px;
  height: 16px;
  transition: transform 0.2s;
}
.project__link:hover svg {
  transform: translate(2px, -2px);
}
@media (max-width: 960px) {
  .projects {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .projects {
    grid-template-columns: 1fr;
  }
}
</style>
