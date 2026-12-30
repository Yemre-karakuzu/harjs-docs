<script setup lang="ts">
import { h } from "vue";
import { Button, GridSystem, Icon, Input, Tooltip } from "@harjs/vue-ui";

const { Flex } = GridSystem;

const icon = { element: h(Icon, { icon: "Info" }) };
</script>

<template>
  <Flex align-items="center" gap="var(--space-8)">
    <Input placeholder="Workspace slug" />
    <Tooltip text="Lowercase letters, numbers, and hyphens. Used in the public URL.">
      <Button variant="outlined" color="gray" shape="square" aria-label="About workspace slug" :icon="icon" />
    </Tooltip>
  </Flex>
</template>
