<script setup lang="ts">
import { GridSystem, Skeleton } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <div aria-busy="true" style="width: 100%; max-width: 360px">
    <Flex align-items="center" gap="var(--space-12)" width="100%">
      <Skeleton shape="circle" :width="40" />
      <Flex flex-direction="column" align-items="stretch" gap="var(--space-8)" :flex="1">
        <Skeleton shape="line" width="60%" />
        <Skeleton shape="line" width="100%" />
      </Flex>
    </Flex>
  </div>
</template>
