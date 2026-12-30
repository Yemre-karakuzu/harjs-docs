<script setup lang="ts">
import { ref } from "vue";
import { Button, GridSystem, Rating } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const value = ref(3);
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-16)">
    <Rating v-model="value" :config="{ locale: 'en' }" />
    <Button size="sm" variant="outlined" color="gray" @click="value = 5">Set to 5</Button>
    <Button size="sm" variant="borderless" color="gray" @click="value = 0">Reset</Button>
  </Flex>
</template>
