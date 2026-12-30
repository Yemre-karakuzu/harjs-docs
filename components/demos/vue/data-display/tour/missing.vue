<script setup lang="ts">
import { ref } from "vue";
import { Button, Chip, GridSystem, Paper, Tour, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const STEPS = [
  {
    target: "#tour-vue-missing-found",
    title: "Known target",
    description: "This step resolves. Next points at a selector that is not in the DOM.",
  },
  {
    target: "#tour-vue-missing-absent",
    title: "Missing target",
    description: "The selector does not match. The overlay stays up and the panel is centered.",
  },
  {
    target: "#tour-vue-missing-again",
    title: "Back on track",
    description: "A missing target must not crash the tour. Finish still closes it.",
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
    <Button color="primary" style="align-self: flex-start" @click="handleStart">Start with a missing step</Button>
    <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
      <span id="tour-vue-missing-found"><Chip text="Present" color="blue" variant="surface" size="sm" /></span>
      <span id="tour-vue-missing-again"><Chip text="Also present" color="teal" variant="surface" size="sm" /></span>
    </Flex>
    <Paper>
      <Paragraph>
        The selector
        <code>#tour-vue-missing-absent</code>
        of step 2 is never rendered. The panel falls back to the viewport center.
      </Paragraph>
    </Paper>
    <Tour v-model="step" v-model:open="open" :steps="STEPS" :config="{ locale: 'en' }" />
  </Flex>
</template>
