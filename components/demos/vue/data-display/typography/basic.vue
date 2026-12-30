<script setup lang="ts">
import { GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Title, Paragraph } = Typography;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Title size="lg">Product updates</Title>
    <Paragraph>Search headings and body copy, then share the page with your team.</Paragraph>
  </Flex>
</template>
