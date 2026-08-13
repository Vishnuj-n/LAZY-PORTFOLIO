<script setup>
import { ref } from 'vue';
import profileData from '../data/profile.json';

const props = defineProps({
  profile: {
    type: Object,
    default: () => profileData,
  },
});

const copied = ref(false);

const copyEmail = async () => {
  if (!props.profile?.email) return;
  try {
    await navigator.clipboard.writeText(props.profile.email);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2200);
  } catch (err) {
    const textInput = document.createElement('textarea');
    textInput.value = props.profile.email;
    document.body.appendChild(textInput);
    textInput.select();
    document.execCommand('copy');
    document.body.removeChild(textInput);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2200);
  }
};
</script>

<template>
  <section id="contact" class="px-6 md:px-8 py-16 md:py-20 max-w-5xl mx-auto" aria-labelledby="contact-title">
    <div
      style="background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 40px 36px;"
    >
      <!-- Section Tag Header -->
      <div class="flex items-center justify-between flex-wrap gap-3 mb-6">
        <div class="flex items-center gap-3">
          <span style="font-family: var(--font-mono); font-size: 11px; color: var(--muted-foreground); letter-spacing: 0.12em;">
            06
          </span>
          <div style="width: 24px; height: 1px; background: var(--muted-foreground); opacity: 0.4;" />
          <span style="font-family: var(--font-mono); font-size: 11px; color: var(--muted-foreground); letter-spacing: 0.12em; text-transform: uppercase;">
            Get In Touch
          </span>
        </div>

        <!-- Dynamic Location Badge -->
        <div
          v-if="profile.location"
          style="font-family: var(--font-mono); font-size: 12px; color: var(--muted-foreground); background: rgba(255,255,255,0.03); border: 1px solid var(--border); padding: 4px 12px; border-radius: var(--radius); display: inline-flex; align-items: center; gap: 6px;"
        >
          <span style="width: 6px; height: 6px; border-radius: 50%; background: var(--primary); display: inline-block;"></span>
          <span>Based in {{ profile.location }}</span>
        </div>
      </div>

      <!-- Headline & Availability -->
      <h2
        id="contact-title"
        style="font-family: var(--font-display); font-size: clamp(28px, 4vw, 42px); font-weight: 600; letter-spacing: -0.02em; color: var(--foreground); margin-bottom: 14px;"
      >
        Let's build software that matters.
      </h2>
      <p
        v-if="profile.availability || profile.summary"
        style="font-family: var(--font-sans); font-size: 15px; line-height: 1.7; color: var(--secondary-foreground); max-width: 640px; margin-bottom: 32px;"
      >
        {{ profile.availability || profile.summary }}
      </p>

      <!-- Dynamic Email Card -->
      <div
        v-if="profile.email"
        style="background: rgba(0, 0, 0, 0.35); border: 1px solid var(--border); border-radius: var(--radius); padding: 22px 24px; margin-bottom: 28px;"
        class="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <div style="font-family: var(--font-mono); font-size: 11px; color: var(--muted-foreground); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 6px;">
            Direct Email Address
          </div>
          <a
            :href="`mailto:${profile.email}`"
            style="font-family: var(--font-mono); font-size: 17px; color: var(--primary); font-weight: 500; text-decoration: none; word-break: break-all;"
            class="hover:underline"
          >
            {{ profile.email }}
          </a>
        </div>

        <div class="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            @click="copyEmail"
            style="font-family: var(--font-sans); font-size: 13px; font-weight: 500; padding: 8px 16px; background: transparent; color: var(--foreground); border: 1px solid var(--border); border-radius: var(--radius); cursor: pointer; transition: all 0.15s; display: inline-flex; align-items: center; gap: 6px;"
            class="hover:border-[rgba(240,237,232,0.3)]"
          >
            <svg v-if="!copied" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span>{{ copied ? 'Copied!' : 'Copy Email' }}</span>
          </button>

          <a
            :href="`mailto:${profile.email}`"
            style="font-family: var(--font-sans); font-size: 13px; font-weight: 500; padding: 8px 18px; background: var(--primary); color: var(--primary-foreground); border-radius: var(--radius); text-decoration: none; display: inline-flex; align-items: center; gap: 6px; transition: opacity 0.15s;"
            class="hover:opacity-90"
          >
            <span>Send Email</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M2.5 4.5h19A2.5 2.5 0 0 1 24 7v10a2.5 2.5 0 0 1-2.5 2.5h-19A2.5 2.5 0 0 1 0 17V7a2.5 2.5 0 0 1 2.5-2.5Zm0 2L12 13l9.5-6.5h-19ZM22 8.4l-9.4 6.4a1 1 0 0 1-1.2 0L2 8.4V17c0 .3.2.5.5.5h19c.3 0 .5-.2.5-.5V8.4Z"/>
            </svg>
          </a>
        </div>
      </div>

      <!-- Secondary Links Row -->
      <div>
        <div style="font-family: var(--font-mono); font-size: 11px; color: var(--muted-foreground); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px;">
          Profiles & Documents
        </div>

        <div class="flex items-center gap-3 flex-wrap">
          <a
            v-if="profile.linkedin"
            :href="profile.linkedin"
            target="_blank"
            rel="noreferrer"
            style="font-family: var(--font-sans); font-size: 13px; font-weight: 500; padding: 9px 18px; background: transparent; color: var(--foreground); border: 1px solid var(--border); border-radius: var(--radius); text-decoration: none; display: inline-flex; align-items: center; gap: 6px; transition: border-color 0.15s;"
            class="hover:border-[rgba(240,237,232,0.3)]"
          >
            LinkedIn ↗
          </a>
          <a
            v-if="profile.github"
            :href="profile.github"
            target="_blank"
            rel="noreferrer"
            style="font-family: var(--font-sans); font-size: 13px; font-weight: 500; padding: 9px 18px; background: transparent; color: var(--foreground); border: 1px solid var(--border); border-radius: var(--radius); text-decoration: none; display: inline-flex; align-items: center; gap: 6px; transition: border-color 0.15s;"
            class="hover:border-[rgba(240,237,232,0.3)]"
          >
            GitHub ↗
          </a>
          <a
            :href="profile.resume || '/resume.pdf'"
            target="_blank"
            rel="noreferrer"
            :download="profile.name ? profile.name.replace(/\s+/g, '_') + '_Resume.pdf' : 'Resume.pdf'"
            style="font-family: var(--font-sans); font-size: 13px; font-weight: 500; padding: 9px 18px; background: transparent; color: var(--foreground); border: 1px solid var(--border); border-radius: var(--radius); text-decoration: none; display: inline-flex; align-items: center; gap: 6px; transition: border-color 0.15s;"
            class="hover:border-[rgba(240,237,232,0.3)]"
          >
            Download Résumé ↓
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
