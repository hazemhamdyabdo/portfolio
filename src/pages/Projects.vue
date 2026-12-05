<script setup lang="ts">
import Ayvo from "@/companies/Ayvo.vue";
import MegaSoft from "@/companies/MegaSoft.vue";
import ITGoals from "@/companies/ITGoals.vue";
import Sable from "@/companies/Sable.vue";
import FlowArrow from "@/components/FlowArrow.vue";
import Hectar from "@/companies/Hectar.vue";
import Dream from "@/companies/Dream.vue";
import Grapvine from "@/companies/Grapvine.vue";
import Wakeb from "@/companies/Wakeb.vue";
</script>

<template>
  <section class="sec slide-enter">
    <Ayvo />
    <FlowArrow direction="right" />
    <Wakeb />
    <FlowArrow direction="left" />
    <Grapvine />
    <FlowArrow direction="right" />
    <Hectar />
    <FlowArrow direction="left" />
    <Dream />
    <FlowArrow direction="right" />
    <MegaSoft />
    <FlowArrow direction="left" />
    <Sable />
    <FlowArrow direction="right" />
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
