<script setup lang="ts">
import { Divider, GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;
</script>

<template>
  <Flex align-items="stretch" height="7rem" width="100%">
    <Flex flex-direction="column" justify-content="center" :flex-grow="1" gap="var(--space-4)">
      <span style="font-weight: 600; color: light-dark(var(--gray-800), var(--gray-200))">Inbox</span>
      <Paragraph size="sm" color="gray-500">12 open</Paragraph>
    </Flex>
    <Divider orientation="vertical" />
    <Flex flex-direction="column" justify-content="center" :flex-grow="1" gap="var(--space-4)">
      <span style="font-weight: 600; color: light-dark(var(--gray-800), var(--gray-200))">Sent</span>
      <Paragraph size="sm" color="gray-500">4 today</Paragraph>
    </Flex>
    <Divider orientation="vertical">or</Divider>
    <Flex flex-direction="column" justify-content="center" :flex-grow="1" gap="var(--space-4)">
      <span style="font-weight: 600; color: light-dark(var(--gray-800), var(--gray-200))">Archive</span>
      <Paragraph size="sm" color="gray-500">128 kept</Paragraph>
    </Flex>
  </Flex>
</template>
