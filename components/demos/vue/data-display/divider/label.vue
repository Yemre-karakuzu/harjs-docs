<script setup lang="ts">
import { Divider, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const aligns = ["start", "center", "end"] as const;
</script>

<template>
  <Flex flex-direction="column" width="100%">
    <Divider v-for="align in aligns" :key="align" :align="align">{{ align }}</Divider>
  </Flex>
</template>
