<script setup lang="ts">
import { GridSystem, Input, ToggleTip, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-4)" width="22rem">
    <Flex align-items="center" gap="var(--space-4)">
      <Paragraph size="sm">Workspace slug</Paragraph>
      <ToggleTip
        size="xs"
        content="Lowercase letters, numbers and hyphens. Used in the public URL."
        :config="{ direction: 'right', texts: { trigger: 'About workspace slug' }, locale: 'en' }"
      />
    </Flex>
    <Input placeholder="my-workspace" aria-label="Workspace slug" />
  </Flex>
</template>
