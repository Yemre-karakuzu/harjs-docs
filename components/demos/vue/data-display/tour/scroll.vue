<script setup lang="ts">
import { ref } from "vue";
import { Button, Chip, GridSystem, Paper, Tour, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const STEPS = [
  {
    target: "#tour-vue-scroll-top",
    title: "Above the fold",
    description: "Next targets a control that starts below the visible area.",
    placement: "bottom" as const,
  },
  {
    target: "#tour-vue-scroll-bottom",
    title: "Scrolled into view",
    description: "If the target is outside the viewport, Tour scrolls it into place before highlighting.",
    placement: "top" as const,
  },
];

const open = ref(false);
const step = ref(0);

const handleStart = () => {
  step.value = 0;
  open.value = true;
};
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Button color="primary" style="align-self: flex-start" @click="handleStart">Start scroll tour</Button>
    <span id="tour-vue-scroll-top"><Chip text="Top action" color="purple" variant="surface" size="sm" /></span>
    <div
      style="
        max-height: 160px;
        overflow: auto;
        border: solid var(--stroke-1) light-dark(var(--gray-200), var(--gray-800));
        border-radius: var(--radius-8);
      "
    >
      <div style="height: 280px" />
      <div style="display: flex; justify-content: center; padding: var(--space-16)">
        <span id="tour-vue-scroll-bottom"><Chip text="Below the fold" color="pink" variant="filled" size="sm" /></span>
      </div>
    </div>
    <Paper>
      <Paragraph>
        The second target sits in a nested overflow sheet. Tour scrolls that container, then the page if needed, before
        measuring the spotlight.
      </Paragraph>
    </Paper>
    <Tour v-model="step" v-model:open="open" :steps="STEPS" :config="{ locale: 'en' }" />
  </Flex>
</template>
