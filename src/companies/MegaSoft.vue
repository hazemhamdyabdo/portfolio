<template>
  <section class="center">
    <div class="img" relative mb-30>
      <div b="~ solid 2">
        <img src="@/assets/payiano.png" alt="Payiano client work at MegaSoft" />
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
        products for clients—including Payiano—and led Vue 2→3 and Webpack→Vite
        migrations.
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
            Delivered polished SPA, SSR, and static pages, including client work
            for Payiano.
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
  & img {
    max-width: 620px;
    height: 320px;
  }
  .two,
  .three,
  .four {
    top: 0rem;
    width: 532px;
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
@media (max-width: 1400px) {
  .img {
    width: 1150px;
    & img {
      max-width: 500px;
    }
    .two,
    .three,
    .four {
      width: 500px;
    }
  }
}
@media (max-width: 1300px) {
  .main {
    font-size: 0.85rem;
    width: 80%;
  }
  .img {
    width: 680px;
    & img {
      max-width: 480px;
    }
    .two,
    .three,
    .four {
      width: 480px;
    }
  }
}
@media (max-width: 1200px) {
  .img {
    width: 520px;
    & img {
      max-width: 380px;
    }
    .two,
    .three,
    .four {
      width: 380px;
    }
  }
}
@media (max-width: 1100px) {
  .main {
    width: 60%;
  }
  .img {
    width: 380px;
    & img {
      max-width: 375px;
    }
    .two,
    .three,
    .four {
      width: 370px;
    }
  }
}
@media (max-width: 1000px) {
  .center {
    padding-left: 8rem;
  }
  .img {
    width: 360px;
    & img {
      width: 100%;
    }
    .two,
    .three,
    .four {
      width: 340px;
    }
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
      margin-top: -5rem;
    }
    .img {
      width: auto;
      & img {
        max-width: 100%;
      }
      .two,
      .three,
      .four {
        display: none;
      }
    }
  }
}

@media only screen and (max-width: 480px) {
  .center {
    .img {
      width: auto;
      height: auto;
      .two,
      .three,
      .four {
        display: none;
      }
    }
  }
}
</style>
