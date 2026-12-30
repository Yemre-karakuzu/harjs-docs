<script setup lang="ts">
import { Button, GridSystem, ToggleTip } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const DIRECTIONS = [
  { value: "top", text: "Top" },
  { value: "right", text: "Right" },
  { value: "bottom", text: "Bottom" },
  { value: "left", text: "Left" },
] as const;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <ToggleTip
      v-for="{ value, text } in DIRECTIONS"
      :key="value"
      :content="`Preferred side: ${value}`"
      :config="{ direction: value, arrow: true, locale: 'en' }"
    >
      <Button variant="outlined" color="gray">{{ text }}</Button>
    </ToggleTip>
  </Flex>
</template>
