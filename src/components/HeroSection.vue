<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { profile, stats } from '../data/portfolio'
import SocialIcon from './SocialIcon.vue'

// Terminal-style ticker (decorative; the same facts are in the text above it)
const lines = ['full-stack developer', 'laravel · vue · quasar · node', 'pos · sis · inventory systems']
const typed = ref(lines[0])
let timer

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let line = 0
  let pos = lines[0].length
  let deleting = true
  const tick = () => {
    const text = lines[line]
    if (deleting) {
      pos--
      if (pos <= 0) {
        deleting = false
        line = (line + 1) % lines.length
      }
    } else {
      pos++
    }
    typed.value = lines[line].slice(0, Math.max(pos, 0))
    let delay = deleting ? 28 : 55
    if (!deleting && pos >= lines[line].length) {
      deleting = true
      delay = 2200
    }
    if (text !== lines[line]) delay = 300
    timer = setTimeout(tick, delay)
  }
  timer = setTimeout(tick, 2200)
})

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section id="home" class="hero">
    <div class="container hero__grid">
      <div class="hero__content" v-reveal>
        <p class="hero__badge"><span class="dot"></span> Status: open to opportunities</p>
        <h1>
          Hi, I'm {{ profile.shortName }}.<br />
          <span class="text-primary">{{ profile.role }}.</span>
        </h1>
        <p class="hero__ticker" aria-hidden="true">
          <span class="hero__prompt">&gt;</span> {{ typed }}<span class="hero__caret"></span>
        </p>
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
            :target="s.url.startsWith('http') ? '_blank' : null"
            rel="noopener"
            :aria-label="s.label"
          >
            <SocialIcon :name="s.icon" />
          </a>
        </div>
      </div>

      <div class="hero__visual" v-reveal="150">
        <div class="hero__frame hud-frame">
          <span class="hero__label hero__label--tl" aria-hidden="true">ID // JVP</span>
          <span class="hero__label hero__label--br" aria-hidden="true">BSIT</span>
          <div class="hero__photo">
            <img :src="profile.photo" :alt="`Portrait of ${profile.name}`" width="800" height="1000" />
          </div>
        </div>
        <div class="hero__card hud-frame">
          <SocialIcon name="school" />
          <div>
            <strong>{{ profile.degree }}</strong>
            <span>{{ profile.school }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <dl class="hero__stats hud-frame" v-reveal="250">
        <div v-for="(s, i) in stats" :key="s.label">
          <dt><span aria-hidden="true">0{{ i + 1 }} — </span>{{ s.label }}</dt>
          <dd>{{ s.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: 140px 0 80px;
  background:
    radial-gradient(900px 480px at 80% 10%, var(--primary-soft), transparent 65%),
    radial-gradient(600px 400px at 0% 100%, rgba(59, 130, 246, 0.08), transparent 70%);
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
  gap: 0.6rem;
  padding: 0.35rem 0.8rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 1.6rem;
}
.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 10px rgba(34, 197, 94, 0.8);
  animation: blink 1.6s steps(1) infinite;
}
h1 {
  font-size: clamp(2.5rem, 5.4vw, 4.1rem);
  line-height: 1.05;
  text-transform: uppercase;
}
.hero__ticker {
  margin-top: 1.1rem;
  min-height: 1.7em;
  font-size: 0.95rem;
  color: var(--primary);
  text-shadow: var(--glow-text);
}
.hero__prompt {
  opacity: 0.7;
}
.hero__caret {
  display: inline-block;
  width: 0.6em;
  height: 1.05em;
  margin-left: 2px;
  vertical-align: -0.15em;
  background: currentColor;
  animation: blink 1s steps(1) infinite;
}
.hero__lead {
  margin-top: 1rem;
  max-width: 34rem;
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
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-muted);
  transition:
    color var(--dur) var(--ease),
    border-color var(--dur) var(--ease),
    box-shadow var(--dur) var(--ease);
}
.hero__socials a:hover {
  color: var(--primary);
  border-color: var(--line);
  box-shadow: var(--glow);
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
.hero__frame {
  padding: 12px;
  border: 1px solid var(--border);
  background: var(--surface);
  box-shadow: var(--glow-box);
}
.hero__label {
  position: absolute;
  z-index: 3;
  font-size: 0.65rem;
  letter-spacing: 0.16em;
  color: var(--primary);
  background: var(--bg);
  padding: 0 0.4rem;
}
.hero__label--tl {
  top: -0.55rem;
  left: 1.5rem;
}
.hero__label--br {
  bottom: -0.55rem;
  right: 1.5rem;
}
.hero__photo {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: #111;
}
.hero__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
}
/* scanning beam */
.hero__photo::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: -30%;
  height: 30%;
  background: linear-gradient(to bottom, transparent, rgba(0, 229, 255, 0.18) 85%, rgba(0, 229, 255, 0.6));
  mix-blend-mode: screen;
  animation: scan 4.5s linear infinite;
  pointer-events: none;
}
@keyframes scan {
  to {
    top: 100%;
  }
}

.hero__card {
  position: absolute;
  z-index: 4;
  left: -2rem;
  bottom: 2.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1.1rem;
  background: var(--surface);
  backdrop-filter: blur(10px);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-md);
}
.hero__card svg {
  flex: none;
  width: 36px;
  height: 36px;
  padding: 7px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  color: var(--primary);
}
.hero__card strong {
  display: block;
  font-size: 0.8rem;
}
.hero__card span {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.hero__stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 4.5rem;
  border: 1px solid var(--border);
  background: var(--surface);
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
  font-size: 2.1rem;
  color: var(--primary);
  text-shadow: var(--glow-text);
}
.hero__stats dt {
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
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
  .hero__label--br {
    display: none;
  }
  .hero__card {
    left: 50%;
    bottom: -1.5rem;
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
