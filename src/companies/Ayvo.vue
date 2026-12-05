<script setup lang="ts">
const responsibilities = [
  "Building Ayvo, an AI-powered omnichannel hub for team chat, customer support, and social channels (Facebook, Instagram, WhatsApp, Messenger).",
  "Owning end-to-end delivery as the sole engineer: React/Next.js/Vue web, React Native mobile, and NestJS/tRPC backends.",
  "Building AI workflows with n8n and LLMs for auto-replies, message classification, spam filtering, and conversation routing.",
  "Developing RAG assistants and tool-using AI agents with the Vercel AI SDK and pgvector, staying model-agnostic across LLM providers.",
  "Leading Mojtama, a multi-tenant property-management platform: resident app, admin dashboard, public site, and Bun + Hono/tRPC API.",
  "Shipping Mojtama features end to end across properties, residents, visitors, payments, documents, service requests, and community chat.",
  "Securing resident data with Better Auth, multi-tenant access control, AWS S3/SES, Twilio, Firebase, and Redis workers.",
];
</script>

<template>
  <section class="continer">
    <div class="brand-panel" aria-hidden="true">
      <div class="brand-glow" />
      <div class="brand-content">
        <p class="brand-kicker">Current role</p>
        <h2 class="brand-name">AYVO</h2>
        <p class="brand-tag">
          AI omnichannel · RAG agents · Full-stack delivery
        </p>
        <a
          class="brand-link"
          href="https://ayvo.ai/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore Ayvo →
        </a>
      </div>
    </div>
    <div flex="~ col" gap-2 pt-5 class="content">
      <h3 dark:text-white font-600>
        <a
          href="https://ayvo.ai/"
          dark:n-link-text
          target="_blank"
          rel="noopener noreferrer"
        >
          @Ayvo
        </a>
        <span class="role-meta" op60 text-sm font-500 ml-2>
          Full-Stack · Jul 2026 – Present
        </span>
      </h3>
      <p font-base>
        At Ayvo, I build an AI-powered omnichannel communication platform and
        Mojtama, a multi-tenant community product—owning web, mobile, and
        backend delivery.
      </p>
      <div>
        <h4 third-head mb-4>My Responsibilities</h4>
        <ul font-base list-circle space-y-2>
          <li v-for="item in responsibilities" :key="item">{{ item }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.continer {
  display: flex;
  justify-content: space-between;
  width: 84%;
  border-radius: 8px;
  overflow: hidden;
  gap: 2rem;
  margin: 0 auto;
}

.brand-panel {
  position: relative;
  min-width: min(42%, 420px);
  min-height: 280px;
  border-radius: 8px;
  overflow: hidden;
  border: 2px solid rgba(0, 0, 0, 0.85);
  background:
    radial-gradient(circle at 18% 18%, rgba(251, 191, 36, 0.28), transparent 46%),
    radial-gradient(circle at 86% 78%, rgba(99, 102, 241, 0.28), transparent 42%),
    linear-gradient(145deg, #12080a 0%, #1c1410 48%, #0c0a12 100%);
  color: #f8efe4;
  display: flex;
  align-items: flex-end;
}

html:not(.dark) .brand-panel {
  border-color: rgba(20, 17, 17, 0.8);
}

.brand-glow {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 28px 28px;
  opacity: 0.7;
  pointer-events: none;
}

.brand-content {
  position: relative;
  z-index: 1;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.brand-kicker {
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 0.72rem;
  opacity: 0.7;
  font-weight: 600;
}

.brand-name {
  font-size: 2.4rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  line-height: 1;
}

.brand-tag {
  font-size: 0.95rem;
  opacity: 0.85;
  max-width: 18rem;
  line-height: 1.45;
}

.brand-link {
  margin-top: 0.6rem;
  width: fit-content;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 0.2rem;
  color: #f4d58d;
}

.role-meta {
  display: inline-block;
}

@media only screen and (max-width: 1407px) {
  .content {
    font-size: 1em;
  }
}
@media only screen and (max-width: 1235px) {
  .content {
    font-size: 0.9em;
  }
}
@media only screen and (max-width: 1166px) {
  .content {
    font-size: 0.85em;
  }
}
@media only screen and (max-width: 1001px) {
  .content {
    font-size: 0.8em;
  }
}
@media only screen and (max-width: 941px) {
  .content {
    font-size: 0.75em;
  }
}
@media only screen and (max-width: 794px) {
  .content {
    font-size: 0.7em;
  }
}
@media only screen and (max-width: 715px) {
  .continer {
    flex-direction: column;
    gap: 0;
    width: 80%;

    & .content {
      padding: 6px;
    }
  }

  .brand-panel {
    min-width: 100%;
    min-height: 220px;
  }

  .role-meta {
    display: block;
    margin-left: 0 !important;
    margin-top: 0.35rem;
  }
}
</style>
