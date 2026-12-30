<script setup lang="ts">
import { Rating } from "@harjs/vue-ui";

const MOODS = [
  { emoji: "😡", text: "Very bad" },
  { emoji: "😠", text: "Bad" },
  { emoji: "😐", text: "Okay" },
  { emoji: "😊", text: "Good" },
  { emoji: "😍", text: "Great" },
];
</script>

<template>
  <Rating
    size="lg"
    :default-value="3"
    :config="{
      icon: (item) => MOODS[item - 1].emoji,
      highlight: 'single',
      texts: { value: (rating) => MOODS[rating - 1].text },
      locale: 'en',
    }"
  />
</template>
