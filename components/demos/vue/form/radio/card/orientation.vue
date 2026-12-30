<script setup lang="ts">
import { GridSystem, Radio } from "@harjs/vue-ui";

const { Flex } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="min(100%, 420px)">
    <Radio.Card
      title="Vertical"
      description="Title and description stack in a column."
      orientation="vertical"
      :default-value="true"
    />
    <Radio.Card title="Horizontal" description="Title and description sit in a row." orientation="horizontal" />
  </Flex>
</template>
