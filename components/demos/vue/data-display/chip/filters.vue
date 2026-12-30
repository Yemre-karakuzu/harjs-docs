<script setup lang="ts">
import { ref } from "vue";
import { Chip, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const options = ["Design", "API", "Docs", "QA", "Infra"];
const active = ref(["Design", "API"]);

const toggle = (option: string) => {
  active.value = active.value.includes(option)
    ? active.value.filter((item) => item !== option)
    : [...active.value, option];
};
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <button
      v-for="option in options"
      :key="option"
      type="button"
      :aria-pressed="active.includes(option)"
      style="background: none; border: 0; padding: 0; cursor: pointer"
      @click="toggle(option)"
    >
      <Chip
        :text="option"
        color="blue"
        :variant="active.includes(option) ? 'filled' : 'outlined'"
        :border="{ radius: 'full' }"
      />
    </button>
  </Flex>
</template>
