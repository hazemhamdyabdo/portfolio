<template>
  <section class="center">
    <div class="img" relative mb-30>
      <div b="~ solid 2">
        <img src="@/assets/MegaSoft.png" alt="MegaSoft IT Consulting homepage" />
      </div>
      <div class="two" absolute></div>
      <div class="three" absolute></div>
      <div class="four" absolute></div>
    </div>

    <div font-base flex="~ col" gap-3 pt-5 class="main">
      <h2 dark:text-white font-600>
        <a
          href="https://www.megasoft.com.eg/"
          dark:n-link-text
          target="_blank"
          rel="noopener noreferrer"
        >
          @MegaSoft
        </a>
        <span op60 text-sm font-500 ml-2>May 2022 – Mar 2024</span>
      </h2>
      <p font-base>
        MegaSoft IT Consulting &amp; Training. I shipped Vue/Nuxt/TypeScript
        products and led Vue 2→3 and Webpack→Vite migrations.
      </p>
      <div>
        <h4 third-head>My Responsibilities</h4>
        <ul font-base list-circle space-y-2>
          <li>
            Collaborated with a team of developers to integrate RESTful APIs
            into web applications.
          </li>
          <li>
            Utilized JavaScript, Vue.js, Tailwind CSS, and Nuxt.js to develop
            cutting-edge web applications.
          </li>
          <li>
            Implemented a responsive, mobile-first approach and strategy across
            platforms.
          </li>
          <li>
            Assessed UX and UI designs for technical feasibility and polished
            user experience.
          </li>
          <li>
            Delivered polished SPA, SSR, and static pages.
          </li>
          <li>
            Led frontend migrations: Vue 2 → Vue 3, and Webpack → Vite for
            faster builds and better developer experience.
          </li>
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
}
</style>
