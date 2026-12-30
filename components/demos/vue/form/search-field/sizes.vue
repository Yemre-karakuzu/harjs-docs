<script setup lang="ts">
import { GridSystem, SearchField } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <div style="width: 100%; max-width: 360px">
    <Flex flex-direction="column" align-items="stretch" gap="var(--space-16)" width="100%">
      <SearchField size="sm" placeholder="Search resources..." />
      <SearchField size="md" placeholder="Search resources..." />
      <SearchField size="lg" placeholder="Search resources..." />
    </Flex>
  </div>
</template>
