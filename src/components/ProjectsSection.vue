<script setup>
import { projects } from '../data/portfolio'
import SocialIcon from './SocialIcon.vue'
</script>

<template>
  <section id="projects" class="section section--alt">
    <div class="container">
      <div class="section-head" v-reveal>
        <p class="eyebrow">03 // Projects</p>
        <h2 class="section-title">Selected work</h2>
        <p class="section-sub">Recent full-stack systems alongside academic and team projects in inventory, e-commerce, scheduling and education.</p>
      </div>

      <div class="projects">
        <article v-for="(p, i) in projects" :key="p.title" class="project hud-frame" v-reveal="(i % 3) * 80">
          <div class="project__media" :class="{ 'project__media--cover': !p.image }">
            <img v-if="p.image" :src="p.image" :alt="`Screenshot of ${p.title}`" loading="lazy" />
            <div v-else class="cover" aria-hidden="true">
              <div class="cover__icons">
                <span v-for="icon in p.stack" :key="icon"><img :src="icon" alt="" /></span>
              </div>
              <span class="cover__title">{{ p.title }}</span>
            </div>
            <span v-if="p.recent" class="project__badge">New · {{ p.year }}</span>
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
  border-radius: var(--radius);
  background: var(--surface);
  transition: box-shadow var(--dur) var(--ease), transform var(--dur) var(--ease), border-color var(--dur) var(--ease);
}
.project:hover {
  border-color: var(--line);
  box-shadow: var(--glow-box);
  transform: translateY(-4px);
}
.project__media {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--bg-alt);
  border-bottom: 1px solid var(--border);
  position: relative;
}
.project__media > img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  transition: transform 300ms var(--ease);
}
.project:hover .project__media > img,
.project:hover .cover__icons {
  transform: scale(1.04);
}
.project__media--cover {
  background:
    linear-gradient(rgba(0, 229, 255, 0.08) 1px, transparent 1px) 0 0 / 24px 24px,
    linear-gradient(90deg, rgba(0, 229, 255, 0.08) 1px, transparent 1px) 0 0 / 24px 24px,
    radial-gradient(420px 220px at 100% 0%, rgba(0, 229, 255, 0.25), transparent 60%),
    #070b12;
}
.cover {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  text-align: center;
}
.cover__icons {
  display: flex;
  gap: 0.6rem;
  transition: transform 300ms var(--ease);
}
.cover__icons span {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: var(--radius);
  background: #fff;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.18);
}
.cover__icons img {
  width: 26px;
  height: 26px;
}
.cover__title {
  color: #fff;
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: -0.01em;
}
.project__badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  background: rgba(5, 8, 14, 0.85);
  color: #00e5ff;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  box-shadow: 0 0 10px rgba(0, 229, 255, 0.35);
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
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--primary-soft);
  color: var(--primary);
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.project h3 {
  font-size: 1.2rem;
}
.project p {
  margin-top: 0.4rem;
  font-size: 0.85rem;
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
  transition: transform var(--dur) var(--ease);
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
