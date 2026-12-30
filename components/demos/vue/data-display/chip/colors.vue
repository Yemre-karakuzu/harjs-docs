<script setup lang="ts">
import { Chip, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const colors = ["gray", "white", "red", "orange", "yellow", "green", "teal", "blue", "cyan", "purple", "pink"] as const;

const variants = ["filled", "surface", "outlined"] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <div v-for="color in colors" :key="color" class="preview-color-row">
      <span class="preview-color-label">{{ color }}</span>
      <Flex flex-wrap="wrap" align-items="center" gap="var(--space-12)">
        <Chip v-for="variant in variants" :key="variant" :text="variant" :color="color" :variant="variant" />
      </Flex>
    </div>
  </Flex>
</template>
