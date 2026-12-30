<script setup lang="ts">
import { Chip, GridSystem, Paper, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Paragraph } = Typography;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Paper title="Overview">
      <Flex flex-direction="column" gap="var(--space-12)">
        <Paragraph>
          Paper is a content sheet with an optional header. Use it to group related copy without Card accents.
        </Paragraph>
        <Flex flex-wrap="wrap" align-items="center" gap="var(--space-8)">
          <Chip text="Surface" color="gray" variant="surface" size="sm" />
          <Chip text="Optional header" color="blue" variant="outlined" size="sm" />
        </Flex>
      </Flex>
    </Paper>
    <Paper>A sheet without a header. Keep supporting notes or a short summary here.</Paper>
  </Flex>
</template>
