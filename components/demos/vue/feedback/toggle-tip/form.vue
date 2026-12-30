<script setup lang="ts">
import { ref } from "vue";
import { GridSystem, Switch, ToggleTip } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const isPublic = ref(true);
</script>

<template>
  <Flex align-items="center" gap="var(--space-4)">
    <Switch v-model="isPublic" label="Public workspace" />
    <ToggleTip
      size="xs"
      content="Anyone with the link can view a public workspace."
      :config="{ direction: 'right', texts: { trigger: 'About public workspaces' }, locale: 'en' }"
    />
  </Flex>
</template>
