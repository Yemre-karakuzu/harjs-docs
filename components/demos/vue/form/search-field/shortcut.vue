<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { SearchField } from "@harjs/vue-ui";

const field = ref<{ focus: () => void } | null>(null);

// ⌘K / Ctrl+K kısayolu gerçekten çalışsın diye alanı odaklar.
const handleKeyDown = (event: KeyboardEvent) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    field.value?.focus();
  }
};

onMounted(() => window.addEventListener("keydown", handleKeyDown));
onBeforeUnmount(() => window.removeEventListener("keydown", handleKeyDown));
</script>

<template>
  <SearchField ref="field" placeholder="Search resources..." :shortcut="['⌘', 'K']" />
</template>
