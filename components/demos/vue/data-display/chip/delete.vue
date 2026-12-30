<script setup lang="ts">
import { ref } from "vue";
import { Chip, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const tags = ref(["Design", "API", "Docs"]);

const remove = (tag: string) => {
  tags.value = tags.value.filter((item) => item !== tag);
};
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
    <Chip v-for="tag in tags" :key="tag" :text="tag" color="blue" :config="{ locale: 'en' }" @delete="remove(tag)" />
  </Flex>
</template>
