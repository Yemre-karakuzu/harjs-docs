<script setup lang="ts">
import { ref } from "vue";
import { GridSystem, Rating, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const TEXTS = ["Not rated", "Poor", "Fair", "Good", "Very good", "Excellent"];

const value = ref(3);
const hovered = ref<number | null>(null);
</script>

<template>
  <Flex align-items="center" gap="var(--space-12)">
    <Rating
      v-model="value"
      :config="{ texts: { value: (rating) => TEXTS[rating] }, locale: 'en' }"
      @hover-change="hovered = $event"
    />
    <Paragraph>{{ TEXTS[hovered ?? value] }}</Paragraph>
  </Flex>
</template>
