<template>
  <section class="center">
    <div class="img" relative mb-30>
      <div b="~ solid 2">
        <img src="@/assets/ITGoals.png" alt="ITGoals homepage" />
      </div>
      <div class="two" absolute></div>
      <div class="three" absolute></div>
      <div class="four" absolute></div>
    </div>

    <div font-base flex="~ col" gap-3 pt-5 class="main">
      <h2>
        <a
          href="https://itgoals.com/"
          n-link-text
          font-700
          target="_blank"
          rel="noopener noreferrer"
          >@ITGoals</a
        >
        <span op60 text-sm font-500 ml-2>Jan 2022 – May 2022</span>
      </h2>
      <p>
        Software outsourcing partner in Riyadh. I shipped e-commerce, booking,
        and real-estate experiences with shared UI kits and charting.
      </p>
      <div font-base space-y-2>
        <h3 text-white font-700>My Responsibilities</h3>
        <ul list-circle space-y-3>
          <li>
            Developed web applications including e-commerce, booking systems,
            and real estate platforms.
          </li>
          <li>
            Built reusable UI components such as data tables, form wizards, and
            shared utilities to accelerate delivery.
          </li>
          <li>
            Implemented data visualization using Highcharts, AmCharts, and
            Chart.js.
          </li>
          <li>Conducted code reviews and supported junior developers.</li>
          <li>
            Worked closely with design teams to deliver consistent,
            user-friendly interfaces.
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
