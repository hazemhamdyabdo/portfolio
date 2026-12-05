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
  <section class="center">
    <div class="img" relative mb-30>
      <div b="~ solid 2">
        <img src="@/assets/Ayvo.png" alt="Ayvo.ai homepage" />
      </div>
      <div class="two" absolute></div>
      <div class="three" absolute></div>
      <div class="four" absolute></div>
    </div>

    <div font-base flex="~ col" gap-3 pt-5 class="main">
      <h2 dark:text-white font-600>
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
      </h2>
      <p font-base>
        At Ayvo, I build an AI-powered omnichannel communication platform and
        Mojtama, a multi-tenant community product—owning web, mobile, and
        backend delivery.
      </p>
      <div>
        <h4 third-head>My Responsibilities</h4>
        <ul font-base list-circle space-y-2>
          <li v-for="item in responsibilities" :key="item">{{ item }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.center {
  display: flex;
  justify-content: space-between;
  width: 84%;
  gap: 2rem;
  margin: 0 auto;
  padding-bottom: 1.5rem;
}
.img {
  width: min(620px, 42%);
  flex-shrink: 0;

  > div:first-child {
    overflow: hidden;
    height: 320px;
  }

  & img {
    width: 100%;
    height: 320px;
    max-width: none;
    object-fit: cover;
    object-position: top center;
    display: block;
  }
  .two,
  .three,
  .four {
    top: 0rem;
    width: 100%;
    height: 320px;
  }

  .two {
    right: 0.8rem;
    top: 0.8rem;
    z-index: -1;
    background-color: black;
    border: 2px solid rgba(255, 255, 255, 0.918);
  }
  .three {
    right: 1.5rem;
    top: 1.5rem;
    z-index: -2;
    background-color: black;
    border: 2px solid rgba(255, 255, 255, 0.718);
  }
  .four {
    right: 2rem;
    top: 2rem;
    z-index: -3;
    background-color: black;
    border: 2px solid rgba(255, 255, 255, 0.518);
  }
}

.role-meta {
  display: inline-block;
}

@media (max-width: 1300px) {
  .main {
    font-size: 0.85rem;
  }
  .img {
    width: min(480px, 44%);
  }
}
@media (max-width: 1100px) {
  .img {
    width: min(380px, 46%);
  }
}
@media (max-width: 1000px) {
  .center {
    padding-left: 8rem;
  }
  .img {
    width: 360px;
  }
}
@media only screen and (max-width: 715px) {
  .center {
    flex-direction: column;
    width: 80%;
    gap: 0;
    padding: 0;
    .main {
      width: 100%;
      padding: 0;
      margin-top: 1rem;
    }
    .img {
      width: 100%;
      .two,
      .three,
      .four {
        display: none;
      }
    }
  }

  .role-meta {
    display: block;
    margin-left: 0 !important;
    margin-top: 0.35rem;
  }
}
</style>
