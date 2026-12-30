<script setup lang="ts">
import { Divider, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const variants = ["fade", "solid", "dashed"] as const;
</script>

<template>
  <Flex flex-direction="column" width="100%">
    <Divider v-for="variant in variants" :key="variant" :variant="variant">{{ variant }}</Divider>
  </Flex>
</template>
