<script setup>
import { profile, stats } from '../data/portfolio'
import SocialIcon from './SocialIcon.vue'
</script>

<template>
  <section id="home" class="hero">
    <div class="container hero__grid">
      <div class="hero__content" v-reveal>
        <p class="hero__badge"><span class="dot"></span> Open to opportunities</p>
        <h1>
          Hi, I'm {{ profile.shortName }}.<br />
          <span class="text-primary">{{ profile.role }}.</span>
        </h1>
        <p class="hero__lead">{{ profile.tagline }}</p>

        <div class="hero__actions">
          <a href="#projects" class="btn btn--primary">View my work</a>
          <a href="#contact" class="btn btn--ghost">Get in touch</a>
        </div>

        <div class="hero__socials">
          <a
            v-for="s in profile.socials"
            :key="s.label"
            :href="s.url"
            target="_blank"
            rel="noopener"
            :aria-label="s.label"
          >
            <SocialIcon :name="s.icon" />
          </a>
        </div>
      </div>

      <div class="hero__visual" v-reveal="150">
        <div class="hero__photo">
          <img :src="profile.photo" :alt="`Portrait of ${profile.name}`" width="800" height="1000" />
        </div>
        <div class="hero__card">
          <SocialIcon name="school" />
          <div>
            <strong>{{ profile.degree }}</strong>
            <span>{{ profile.school }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <dl class="hero__stats" v-reveal="250">
        <div v-for="s in stats" :key="s.label">
          <dt>{{ s.label }}</dt>
          <dd>{{ s.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 140px 0 72px;
  background:
    radial-gradient(1100px 500px at 85% -10%, var(--primary-soft), transparent 60%),
    var(--bg);
}
.hero__grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 4rem;
  align-items: center;
}
.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.8rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-muted);
  margin-bottom: 1.5rem;
}
.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2);
}
h1 {
  font-size: clamp(2.4rem, 5vw, 3.75rem);
  line-height: 1.08;
  letter-spacing: -0.03em;
  font-weight: 800;
}
.hero__lead {
  margin-top: 1.25rem;
  max-width: 34rem;
  font-size: 1.125rem;
  color: var(--text-muted);
}
.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
}
.hero__socials {
  display: flex;
  gap: 0.5rem;
  margin-top: 2rem;
}
.hero__socials a {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-muted);
  transition: color var(--dur) var(--ease), border-color var(--dur) var(--ease), transform var(--dur) var(--ease);
}
.hero__socials a:hover {
  color: var(--primary);
  border-color: var(--primary);
  transform: translateY(-2px);
}
.hero__socials svg {
  width: 20px;
  height: 20px;
}
.hero__visual {
  position: relative;
  justify-self: center;
  width: 100%;
  max-width: 380px;
}
.hero__photo {
  aspect-ratio: 4 / 5;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  background: #1a1a1a;
}
.hero__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
}
.hero__card {
  position: absolute;
  left: -2rem;
  bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1.1rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  box-shadow: var(--shadow-md);
}
.hero__card svg {
  flex: none;
  width: 36px;
  height: 36px;
  padding: 7px;
  border-radius: 9px;
  background: var(--primary-soft);
  color: var(--primary);
}
.hero__card strong {
  display: block;
  font-size: 0.875rem;
}
.hero__card span {
  font-size: 0.8rem;
  color: var(--text-muted);
}
.hero__stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 4.5rem;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);
  overflow: hidden;
}
.hero__stats > div {
  display: flex;
  flex-direction: column-reverse;
  padding: 1.5rem 1.75rem;
}
.hero__stats > div + div {
  border-left: 1px solid var(--border);
}
.hero__stats dd {
  font-family: var(--font-heading);
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.hero__stats dt {
  font-size: 0.875rem;
  color: var(--text-muted);
}

@media (max-width: 860px) {
  .hero {
    padding-top: 110px;
  }
  .hero__grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  .hero__visual {
    order: -1;
    max-width: 300px;
  }
  .hero__card {
    left: 50%;
    bottom: -1.25rem;
    transform: translateX(-50%);
    white-space: nowrap;
  }
  .hero__stats {
    grid-template-columns: 1fr;
    margin-top: 3rem;
  }
  .hero__stats > div + div {
    border-left: 0;
    border-top: 1px solid var(--border);
  }
}
</style>
