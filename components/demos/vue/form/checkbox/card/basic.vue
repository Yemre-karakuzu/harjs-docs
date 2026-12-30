<script setup lang="ts">
import { ref } from "vue";
import { Checkbox, GridSystem } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const checked = ref(false);
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="min(100%, 360px)">
    <Checkbox.Card v-model="checked" title="Pro plan" description="Unlimited projects and priority support." />
  </Flex>
</template>
