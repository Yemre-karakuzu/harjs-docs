<script setup lang="ts">
import { GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Title } = Typography;

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-8)" width="100%">
    <Title v-for="size in sizes" :key="size" :size="size">Heading {{ size }}</Title>
  </Flex>
</template>
