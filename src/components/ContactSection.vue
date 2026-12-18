<script setup>
import { profile } from '../data/portfolio'
import SocialIcon from './SocialIcon.vue'
</script>

<template>
  <section id="contact" class="section section--alt">
    <div class="container">
      <div class="contact hud-frame" v-reveal>
        <div>
          <p class="eyebrow eyebrow--light">05 // Contact</p>
          <h2>Let's build something together.</h2>
          <p class="contact__sub">
            I'm open to junior developer roles, internships and freelance projects. Email is the fastest way to
            reach me, or find me on any of the channels below.
          </p>
        </div>
        <div class="contact__links">
          <a v-for="s in profile.socials" :key="s.label" :href="s.url" :target="s.url.startsWith('http') ? '_blank' : null" rel="noopener" class="contact__link">
            <SocialIcon :name="s.icon" />
            <span>
              <strong>{{ s.label }}</strong>
              <small>{{ s.url.replace(/^(https?:\/\/(www\.)?|mailto:)/, '') }}</small>
            </span>
            <SocialIcon name="arrow" class="contact__arrow" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 3rem;
  align-items: center;
  padding: 3.5rem;
  border-radius: var(--radius);
  background:
    linear-gradient(rgba(0, 229, 255, 0.06) 1px, transparent 1px) 0 0 / 32px 32px,
    linear-gradient(90deg, rgba(0, 229, 255, 0.06) 1px, transparent 1px) 0 0 / 32px 32px,
    radial-gradient(600px 300px at 100% 0%, rgba(0, 229, 255, 0.18), transparent 60%),
    var(--contact-bg);
  border: 1px solid rgba(0, 229, 255, 0.3);
  box-shadow: 0 0 40px rgba(0, 229, 255, 0.08);
  color: #fff;
}
.contact h2 {
  font-size: clamp(1.8rem, 3.5vw, 2.5rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
}
.contact__sub {
  margin-top: 1rem;
  color: rgba(255, 255, 255, 0.78);
  max-width: 32rem;
}
.contact__links {
  display: grid;
  gap: 0.75rem;
}
.contact__link {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #fff;
  transition: background var(--dur) var(--ease), transform var(--dur) var(--ease);
}
.contact__link:hover {
  background: rgba(255, 255, 255, 0.16);
  transform: translateX(4px);
}
.contact__link > svg:first-child {
  width: 24px;
  height: 24px;
  flex: none;
}
.contact__link span {
  flex: 1;
  min-width: 0;
}
.contact__link strong {
  display: block;
}
.contact__link small {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: rgba(255, 255, 255, 0.65);
}
.contact__arrow {
  width: 18px;
  height: 18px;
  flex: none;
  opacity: 0.7;
}
@media (max-width: 860px) {
  .contact {
    grid-template-columns: 1fr;
    padding: 2.25rem 1.5rem;
    gap: 2rem;
  }
}
</style>
