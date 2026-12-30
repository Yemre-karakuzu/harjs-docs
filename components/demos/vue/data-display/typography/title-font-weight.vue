<script setup lang="ts">
import { GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Title } = Typography;

const weights = ["400", "500", "600", "700", "800"] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-8)" width="100%">
    <Title v-for="weight in weights" :key="weight" size="lg" :font-weight="weight">Weight {{ weight }}</Title>
  </Flex>
</template>
