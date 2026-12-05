<script setup lang="ts">
import Ayvo from "@/companies/Ayvo.vue";
import MegaSoft from "@/companies/MegaSoft.vue";
import ITGoals from "@/companies/ITGoals.vue";
import Sable from "@/companies/Sable.vue";
import DownLeftArrow from "@/components/DownLeftArrow.vue";
import DownRightArrow from "@/components/DownRightArrow.vue";
import Hectar from "@/companies/Hectar.vue";
import Dream from "@/companies/Dream.vue";
import Grapvine from "@/companies/Grapvine.vue";
import Wakeb from "@/companies/Wakeb.vue";
</script>

<template>
  <section class="sec slide-enter">
    <div>
      <Ayvo />
      <DownLeftArrow />
      <Wakeb />
      <DownLeftArrow />
      <Grapvine />
      <DownLeftArrow />
    </div>
    <div>
      <Hectar />
      <DownLeftArrow />
      <Dream />
      <DownRightArrow />
      <MegaSoft />
      <DownLeftArrow />
      <Sable />
      <DownRightArrow />
    </div>
    <ITGoals />
  </section>
</template>

<style scoped lang="scss">
.sec {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
html.dark {
  .continer {
    border: 2px solid rgba(255, 255, 255, 0.801);
  }
}
html {
  .continer {
    border: 2px solid rgba(20, 17, 17, 0.801);
  }
}
@media only screen and (max-width: 715px) {
  .sec {
    justify-content: flex-start;
    align-items: flex-start;
  }
}
</style>
