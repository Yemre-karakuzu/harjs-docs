<script setup lang="ts">
import { GridSystem } from "@harjs/vue-ui";

const { Flex, Grid } = GridSystem;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-20)" width="100%">
    <Grid :columns="3" gap="var(--space-12)" width="100%">
      <span class="docs-grid-cell">One</span>
      <span class="docs-grid-cell">Two</span>
      <span class="docs-grid-cell">Three</span>
    </Grid>
    <Grid columns="1fr 2fr 1fr" gap="var(--space-12)" width="100%">
      <span class="docs-grid-cell">1fr</span>
      <span class="docs-grid-cell">2fr</span>
      <span class="docs-grid-cell">1fr</span>
    </Grid>
  </Flex>
</template>
