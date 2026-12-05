<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, useId, ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isDark } from "@/composables/toggle.ts";

gsap.registerPlugin(ScrollTrigger);

const props = defineProps<{
  direction: "left" | "right";
}>();

const root = ref<HTMLElement | null>(null);
const uid = useId();
const strokeColor = computed(() =>
  isDark.value ? "rgb(255,255,255)" : "rgb(17,17,17)",
);
let ctx: gsap.Context | null = null;

onMounted(() => {
  const el = root.value;
  if (!el) return;

  ctx = gsap.context(() => {
    const paths = Array.from(el.querySelectorAll<SVGPathElement>("path"));
    paths.forEach((path, index) => {
      const length = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        delay: index * 0.02,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          end: "bottom 45%",
          scrub: 0.75,
        },
      });
    });
  }, el);
});

onBeforeUnmount(() => {
  ctx?.revert();
  ctx = null;
});
</script>

<template>
  <div
    ref="root"
    class="flow-arrow"
    :class="props.direction === 'right' ? 'is-right' : 'is-left'"
    aria-hidden="true"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 193"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <clipPath :id="`${uid}-clip`">
          <rect width="200" height="193" x="0" y="0" />
        </clipPath>
      </defs>
      <g :clip-path="`url(#${uid}-clip)`">
        <g transform="matrix(1,0,0,1,100,96.5)">
          <path
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
            :stroke="strokeColor"
            stroke-opacity="0.35"
            stroke-width="1.25"
            d="M98.816,-96.5 C98.816,-96.5 98.816,-15.5 98.816,-15.5 C98.816,-7.216 92.101,-0.5 83.816,-0.5 C83.816,-0.5 2.816,-0.5 2.816,-0.5"
          />
          <path
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
            :stroke="strokeColor"
            stroke-width="1.25"
            d="M3,-0.5 C3,-0.5 -73,-0.5 -73,-0.5 C-81.284,-0.5 -88,6.216 -88,14.5 C-88,14.5 -88,95.5 -88,95.5"
          />
          <path
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
            :stroke="strokeColor"
            stroke-width="1.25"
            d="M-99,85.5 C-99,85.5 -88,95.5 -88,95.5 C-88,95.5 -77,85.5 -77,85.5"
          />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.flow-arrow {
  max-width: 1280px;
  width: 100%;
  padding: 0 30px;
  margin: 2.5rem auto 3.5rem;
  pointer-events: none;
}

.flow-arrow svg {
  width: 100%;
  height: 10rem;
  display: block;
}

.flow-arrow.is-right svg {
  transform: scaleX(-1);
}

@media (max-width: 715px) {
  .flow-arrow {
    margin: 0 auto;
  }

  .flow-arrow svg {
    height: 4.5rem;
  }
}
</style>
