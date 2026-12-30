<script setup lang="ts">
import { GridSystem, Paper, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const elevations = [0, 1, 2, 3, 4, 6, 8, 12, 16, 24] as const;
</script>

<template>
  <Flex flex-wrap="wrap" gap="var(--space-16)" width="100%">
    <div v-for="elevation in elevations" :key="elevation" style="flex: 1 1 10.5rem; min-width: 0">
      <Paper :title="`Elevation ${elevation}`" :elevation="elevation">
        <Paragraph>Shadow level {{ elevation }}.</Paragraph>
      </Paper>
    </div>
  </Flex>
</template>
