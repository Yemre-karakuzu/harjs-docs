<script setup lang="ts">
import { Card, Chip, GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;

const colors = ["blue", "green", "orange", "red", "purple", "teal"] as const;
</script>

<template>
  <Flex flex-wrap="wrap" gap="var(--space-16)" width="100%">
    <div v-for="color in colors" :key="color" style="flex: 1 1 14rem; min-width: 0">
      <Card :title="color" :color="color" variant="surface">
        <Flex flex-direction="column" gap="var(--space-12)">
          <Paragraph>Accent the border and fill without recoloring the body copy.</Paragraph>
          <Chip text="Accent" :color="color" variant="surface" size="sm" />
        </Flex>
      </Card>
    </div>
  </Flex>
</template>
