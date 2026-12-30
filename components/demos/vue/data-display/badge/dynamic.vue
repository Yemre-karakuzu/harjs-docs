<script setup lang="ts">
import { ref } from "vue";
import { Badge, Button, GridSystem, Switch } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const count = ref(5);
const show = ref(true);

const host = {
  display: "block",
  width: "40px",
  height: "40px",
  borderRadius: "var(--radius-8)",
  background: "light-dark(var(--gray-200), var(--gray-800))",
};
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)">
    <Flex align-items="center" gap="var(--space-16)">
      <Badge :count="show ? count : 0"><span :style="host" /></Badge>
      <Badge :dot="show"><span :style="host" /></Badge>
    </Flex>
    <Flex align-items="center" gap="var(--space-12)">
      <Button size="sm" color="primary" aria-label="Increase" @click="count++">+</Button>
      <Button
        size="sm"
        variant="outlined"
        color="primary"
        aria-label="Decrease"
        @click="count = Math.max(0, count - 1)"
      >
        −
      </Button>
      <Switch v-model="show" aria-label="Show badges" />
    </Flex>
  </Flex>
</template>
