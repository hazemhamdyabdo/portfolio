<script setup lang="ts">
const responsibilities = [
  "Designed and developed complex frontend systems using Vue.js and TypeScript for enterprise AI and data products.",
  "Built advanced data visualization interfaces with interactive maps and charts for large datasets.",
  "Implemented real-time data streaming and socket-based features for live operational views.",
  "Architected scalable UI structures for business platforms used across multiple teams.",
  "Shipped a reusable map component package consumed by several Wakeb products.",
  "Mentored mid-level developers, ran code reviews, and reinforced frontend best practices.",
  "Partnered with backend and design to deliver cohesive, high-quality user experiences.",
];
</script>

<template>
  <section class="center">
    <div class="img" relative mb-30>
      <div b="~ solid 2">
        <img src="@/assets/Wakeb.png" alt="Wakeb homepage" />
      </div>
      <div class="two" absolute></div>
      <div class="three" absolute></div>
      <div class="four" absolute></div>
    </div>

    <div font-base flex="~ col" gap-3 pt-5 class="main">
      <h2 dark:text-white font-600>
        <a
          href="https://wakeb.tech/"
          dark:n-link-text
          target="_blank"
          rel="noopener noreferrer"
        >
          @Wakeb_Data
        </a>
        <span class="role-meta" op60 text-sm font-500 ml-2>
          Senior Frontend · Jul 2024 – Aug 2026
        </span>
      </h2>
      <p font-base>
        At Wakeb, I build frontend systems for AI-driven data products—interactive
        dashboards, annotation tooling, and map-heavy visualizations on Vue.js and
        TypeScript.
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
